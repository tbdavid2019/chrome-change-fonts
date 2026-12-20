'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const bgMod = require('../extension/background.js');

test('background service worker sets and clears OFF badge on SYNC_TAB_BADGE messages', () => {
  const badgeCalls = [];
  const listeners = [];
  const fakeChrome = {
    runtime: {
      onMessage: {
        addListener(fn) {
          listeners.push(fn);
        },
        removeListener(fn) {
          const idx = listeners.indexOf(fn);
          if (idx !== -1) listeners.splice(idx, 1);
        },
      },
    },
    action: {
      setBadgeText(details) {
        badgeCalls.push({ kind: 'text', ...details });
        return Promise.resolve();
      },
      setBadgeBackgroundColor(details) {
        badgeCalls.push({ kind: 'bg', ...details });
        return Promise.resolve();
      },
      setBadgeTextColor(details) {
        badgeCalls.push({ kind: 'fg', ...details });
        return Promise.resolve();
      },
    },
  };

  const ctrl = bgMod.initBackground(fakeChrome);
  assert.equal(listeners.length, 1);

  let resp = null;
  const ret1 = listeners[0](
    { action: 'syncTabBadge', isSiteDisabled: true },
    { tab: { id: 12 } },
    (r) => { resp = r; }
  );
  assert.equal(ret1, undefined);
  assert.deepEqual(resp, { ok: true });
  assert.deepEqual(badgeCalls[0], { kind: 'text', tabId: 12, text: 'OFF' });
  assert.deepEqual(badgeCalls[1], { kind: 'bg', tabId: 12, color: '#a9471d' });
  assert.deepEqual(badgeCalls[2], { kind: 'fg', tabId: 12, color: '#ffffff' });

  listeners[0]({ action: 'syncTabBadge', isSiteDisabled: false }, { tab: { id: 12 } }, () => {});
  assert.deepEqual(badgeCalls.at(-1), { kind: 'text', tabId: 12, text: '' });

  // Unrelated messages are ignored.
  const prevLen = badgeCalls.length;
  listeners[0]({ action: 'getPageState' }, { tab: { id: 12 } }, () => {});
  assert.equal(badgeCalls.length, prevLen);

  ctrl.destroy();
  assert.equal(listeners.length, 0);
});

test('background service worker stores volatile incognito tab overrides and cleans them on tabs.onRemoved', () => {
  const msgListeners = [];
  const removedListeners = [];
  const fakeChrome = {
    runtime: {
      onMessage: {
        addListener(fn) { msgListeners.push(fn); },
        removeListener(fn) {
          const i = msgListeners.indexOf(fn);
          if (i !== -1) msgListeners.splice(i, 1);
        },
      },
    },
    tabs: {
      onRemoved: {
        addListener(fn) { removedListeners.push(fn); },
        removeListener(fn) {
          const i = removedListeners.indexOf(fn);
          if (i !== -1) removedListeners.splice(i, 1);
        },
      },
    },
    action: {
      setBadgeText() { return Promise.resolve(); },
    },
  };

  const ctrl = bgMod.initBackground(fakeChrome);
  assert.equal(removedListeners.length, 1);

  msgListeners[0](
    {
      action: 'syncTabIncognitoState',
      tabId: 77,
      hasDisabled: true,
      isDisabled: true,
      hasSiteFont: true,
      host: 'example.com',
      rule: { fontMode: 'basic', selectedFont: 'Georgia' },
    },
    {},
    () => {}
  );

  let fetched = null;
  // Non-incognito content script must be denied reading incognito tab state.
  let deniedResp = null;
  msgListeners[0]({ action: 'getTabIncognitoState', tabId: 77 }, { tab: { id: 12, incognito: false } }, (r) => { deniedResp = r; });
  assert.equal(deniedResp.ok, false);
  assert.equal(deniedResp.state, null);

  // Matching incognito tab is allowed to read its own volatile state.
  msgListeners[0]({ action: 'getTabIncognitoState' }, { tab: { id: 77, incognito: true } }, (r) => { fetched = r; });
  assert.equal(fetched.state.disabled, true);
  assert.equal(fetched.state.siteFonts['example.com'].selectedFont, 'Georgia');

  // Subframes must not spoof the tab OFF badge.
  let subframeResp = null;
  msgListeners[0]({ action: 'syncTabBadge', isSiteDisabled: true }, { tab: { id: 77 }, frameId: 2 }, (r) => { subframeResp = r; });
  assert.equal(subframeResp.ok, false);

  removedListeners[0](77);
  assert.equal(ctrl.getIncognitoTabState(77), null);
  ctrl.destroy();
});

test('background service worker persists incognito tab overrides in chrome.storage.session across SW restarts and rejects content-script mutations', async () => {
  const sessionStore = {};
  const msgListeners = [];
  const removedListeners = [];
  const makeFakeChrome = () => ({
    runtime: {
      onMessage: {
        addListener(fn) { msgListeners.push(fn); },
        removeListener(fn) {
          const i = msgListeners.indexOf(fn);
          if (i !== -1) msgListeners.splice(i, 1);
        },
      },
    },
    storage: {
      session: {
        get(key, cb) {
          cb({ [key]: sessionStore[key] });
        },
        set(items, cb) {
          Object.assign(sessionStore, items);
          if (cb) cb();
        },
        remove(key, cb) {
          delete sessionStore[key];
          if (cb) cb();
        },
      },
    },
    tabs: {
      onRemoved: {
        addListener(fn) { removedListeners.push(fn); },
        removeListener(fn) {
          const i = removedListeners.indexOf(fn);
          if (i !== -1) removedListeners.splice(i, 1);
        },
      },
    },
    action: { setBadgeText() { return Promise.resolve(); } },
  });

  const ctrl1 = bgMod.initBackground(makeFakeChrome());
  // Content script (sender.tab present) cannot mutate incognito overrides.
  let forgedResp = null;
  msgListeners[0](
    { action: 'syncTabIncognitoState', tabId: 88, hasDisabled: true, isDisabled: true },
    { tab: { id: 88, incognito: true } },
    (r) => { forgedResp = r; }
  );
  assert.equal(forgedResp.ok, false);

  // Extension page (no sender.tab) writes and persists to chrome.storage.session.
  msgListeners[0](
    {
      action: 'syncTabIncognitoState',
      tabId: 88,
      hasDisabled: true,
      isDisabled: true,
      hasSiteFont: true,
      host: 'example.com',
      rule: { fontMode: 'basic', selectedFont: 'Noto Sans TC', selectedFontId: 'gf:noto-sans-tc', extraEvil: 123 },
    },
    {},
    () => {}
  );
  assert.ok(sessionStore['incognitoTab:88']);
  assert.equal(sessionStore['incognitoTab:88'].siteFonts['example.com'].extraEvil, undefined);

  // Simulate MV3 SW sleep/restart (destroy clears in-memory Map, session store survives).
  ctrl1.destroy();
  const ctrl2 = bgMod.initBackground(makeFakeChrome());
  let restored = null;
  msgListeners[0]({ action: 'getTabIncognitoState' }, { tab: { id: 88, incognito: true } }, (r) => { restored = r; });
  assert.equal(restored.ok, true);
  assert.equal(restored.state.disabled, true);
  assert.equal(restored.state.siteFonts['example.com'].selectedFontId, 'gf:noto-sans-tc');

  removedListeners[0](88);
  assert.equal(sessionStore['incognitoTab:88'], undefined);
  ctrl2.destroy();
});

test('background service worker records whatsNewPendingVersion on extension update only', () => {
  const installedListeners = [];
  const localStore = {};
  const fakeChrome = {
    runtime: {
      getManifest() {
        return { version: '2.2.1' };
      },
      onMessage: { addListener() {}, removeListener() {} },
      onInstalled: {
        addListener(fn) { installedListeners.push(fn); },
        removeListener(fn) {
          const i = installedListeners.indexOf(fn);
          if (i !== -1) installedListeners.splice(i, 1);
        },
      },
    },
    storage: {
      local: {
        set(items, cb) {
          Object.assign(localStore, items);
          if (cb) cb();
        },
      },
    },
  };

  const ctrl = bgMod.initBackground(fakeChrome);
  assert.equal(installedListeners.length, 1);

  installedListeners[0]({ reason: 'install' });
  assert.equal(localStore.whatsNewPendingVersion, undefined);
  assert.equal(localStore.whatsNewSeenVersion, '2.2.1');

  installedListeners[0]({ reason: 'update', previousVersion: '2.2.1' });
  assert.equal(localStore.whatsNewPendingVersion, undefined);

  installedListeners[0]({ reason: 'update', previousVersion: '2.1.2' });
  assert.equal(localStore.whatsNewPendingVersion, '2.2.1');

  ctrl.destroy();
  assert.equal(installedListeners.length, 0);
});
