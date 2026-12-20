(function (global) {
  'use strict';

  if (typeof importScripts === 'function' && !global.FontChangerShared) {
    try {
      importScripts('shared.js');
    } catch (_e) {
      // Fallback constants below cover isolated test loaders without importScripts.
    }
  }

  var shared = global.FontChangerShared || null;
  if (!shared && typeof require === 'function') {
    try {
      shared = require('./shared.js');
    } catch (_e) {
      shared = null;
    }
  }

  var BADGE_OFF_TEXT = (shared && shared.BADGE_OFF_TEXT) || 'OFF';
  var BADGE_OFF_BG = (shared && shared.BADGE_OFF_BG) || '#a9471d';
  var BADGE_OFF_FG = (shared && shared.BADGE_OFF_FG) || '#ffffff';
  var SYNC_BADGE_ACTION = (shared && shared.MSG_ACTIONS && shared.MSG_ACTIONS.SYNC_TAB_BADGE) || 'syncTabBadge';
  var GET_TAB_INCOGNITO_STATE_ACTION =
    (shared && shared.MSG_ACTIONS && shared.MSG_ACTIONS.GET_TAB_INCOGNITO_STATE) || 'getTabIncognitoState';
  var SYNC_TAB_INCOGNITO_STATE_ACTION =
    (shared && shared.MSG_ACTIONS && shared.MSG_ACTIONS.SYNC_TAB_INCOGNITO_STATE) || 'syncTabIncognitoState';
  var WHATS_NEW_PENDING_KEY = (shared && shared.WHATS_NEW_PENDING_KEY) || 'whatsNewPendingVersion';
  var WHATS_NEW_SEEN_KEY = (shared && shared.WHATS_NEW_SEEN_KEY) || 'whatsNewSeenVersion';
  var SESSION_TAB_PREFIX = 'incognitoTab:';

  function updateTabOffBadge(actionApi, tabId, isSiteDisabled) {
    if (!actionApi || typeof actionApi.setBadgeText !== 'function' || typeof tabId !== 'number') {
      return;
    }
    var text = isSiteDisabled ? BADGE_OFF_TEXT : '';
    try {
      var p = actionApi.setBadgeText({ tabId: tabId, text: text });
      if (p && typeof p.catch === 'function') p.catch(function () {});
      if (isSiteDisabled) {
        if (typeof actionApi.setBadgeBackgroundColor === 'function') {
          var bgP = actionApi.setBadgeBackgroundColor({ tabId: tabId, color: BADGE_OFF_BG });
          if (bgP && typeof bgP.catch === 'function') bgP.catch(function () {});
        }
        if (typeof actionApi.setBadgeTextColor === 'function') {
          var fgP = actionApi.setBadgeTextColor({ tabId: tabId, color: BADGE_OFF_FG });
          if (fgP && typeof fgP.catch === 'function') fgP.catch(function () {});
        }
      }
    } catch (_e) {
      // Ignore badge update errors for closed or restricted tabs.
    }
  }

  function sanitizeIncognitoRule(rule) {
    if (!rule || typeof rule !== 'object') return null;
    if (shared && typeof shared.createSiteFontRule === 'function') {
      var normalized = shared.createSiteFontRule(rule);
      if (typeof shared.isSiteFontRuleEmpty === 'function' && shared.isSiteFontRuleEmpty(normalized)) {
        return null;
      }
      return normalized;
    }
    return null;
  }

  function sessionKeyForTab(tabId) {
    return SESSION_TAB_PREFIX + String(tabId);
  }

  function initBackground(chromeApi) {
    if (!chromeApi || !chromeApi.runtime || !chromeApi.runtime.onMessage) {
      return null;
    }

    // Strictly volatile memory store backed by chrome.storage.session when available
    // so incognito tab overrides survive ~30s MV3 SW idle sleep without touching disk.
    var incognitoTabState = new Map();
    var sessionStorage =
      chromeApi.storage && chromeApi.storage.session &&
      typeof chromeApi.storage.session.get === 'function' &&
      typeof chromeApi.storage.session.set === 'function'
        ? chromeApi.storage.session
        : null;

    function cloneEntry(entry) {
      if (!entry || typeof entry !== 'object') return null;
      var siteFonts = Object.create(null);
      if (entry.siteFonts && typeof entry.siteFonts === 'object') {
        Object.keys(entry.siteFonts).forEach(function (host) {
          var r = sanitizeIncognitoRule(entry.siteFonts[host]);
          if (r) siteFonts[host] = r;
        });
      }
      return {
        disabled: typeof entry.disabled === 'boolean' ? entry.disabled : null,
        siteFonts: siteFonts,
      };
    }

    function persistSessionEntry(tabId, entry) {
      if (!sessionStorage) return;
      var key = sessionKeyForTab(tabId);
      try {
        var payload = {};
        payload[key] = {
          disabled: entry.disabled,
          siteFonts: Object.assign({}, entry.siteFonts),
        };
        var p = sessionStorage.set(payload, function () {
          if (chromeApi.runtime) void chromeApi.runtime.lastError;
        });
        if (p && typeof p.catch === 'function') p.catch(function () {});
      } catch (_e) {
        // Ignore transient session storage failures.
      }
    }

    function removeSessionEntry(tabId) {
      if (!sessionStorage || typeof sessionStorage.remove !== 'function') return;
      try {
        var p = sessionStorage.remove(sessionKeyForTab(tabId), function () {
          if (chromeApi.runtime) void chromeApi.runtime.lastError;
        });
        if (p && typeof p.catch === 'function') p.catch(function () {});
      } catch (_e) {}
    }

    function readEntryAsync(tabId, callback) {
      if (incognitoTabState.has(tabId)) {
        callback(incognitoTabState.get(tabId) || null);
        return;
      }
      if (!sessionStorage) {
        callback(null);
        return;
      }
      var key = sessionKeyForTab(tabId);
      try {
        var settled = false;
        function finish(items) {
          if (settled) return;
          settled = true;
          var raw = items && items[key];
          var cloned = cloneEntry(raw);
          if (cloned) {
            incognitoTabState.set(tabId, cloned);
          }
          callback(cloned);
        }
        var maybePromise = sessionStorage.get(key, function (items) {
          if (chromeApi.runtime && chromeApi.runtime.lastError) {
            finish(null);
            return;
          }
          finish(items);
        });
        if (maybePromise && typeof maybePromise.then === 'function') {
          maybePromise.then(finish, function () { finish(null); });
        }
      } catch (_e) {
        callback(null);
      }
    }

    function getOrCreateIncognitoEntry(tabId) {
      var entry = incognitoTabState.get(tabId);
      if (!entry) {
        entry = { disabled: null, siteFonts: Object.create(null) };
        incognitoTabState.set(tabId, entry);
      }
      return entry;
    }

    function onMessage(request, sender, sendResponse) {
      if (!request || typeof request.action !== 'string') {
        return undefined;
      }

      var hasSenderTab = Boolean(sender && sender.tab);
      var senderTabId = hasSenderTab && typeof sender.tab.id === 'number' ? sender.tab.id : null;
      var senderFrameId = sender && typeof sender.frameId === 'number' ? sender.frameId : null;
      var isSenderIncognito = Boolean(hasSenderTab && sender.tab.incognito);
      var targetTabId = typeof request.tabId === 'number' ? request.tabId : senderTabId;

      if (request.action === SYNC_BADGE_ACTION) {
        // Only top-frame content scripts (frameId === 0 or omitted in minimal test stubs) may update the tab badge.
        if (senderTabId !== null && (senderFrameId === null || senderFrameId === 0)) {
          updateTabOffBadge(chromeApi.action, senderTabId, Boolean(request.isSiteDisabled));
          if (typeof sendResponse === 'function') sendResponse({ ok: true });
        } else if (typeof sendResponse === 'function') {
          sendResponse({ ok: false, error: 'forbidden' });
        }
        return undefined;
      }

      if (request.action === GET_TAB_INCOGNITO_STATE_ACTION) {
        // Only extension pages (!sender.tab) or the matching incognito tab itself may read incognito state.
        var canRead =
          !hasSenderTab ||
          (isSenderIncognito && senderTabId !== null && targetTabId === senderTabId);
        if (!canRead || targetTabId === null) {
          if (typeof sendResponse === 'function') {
            sendResponse({ ok: false, state: null, error: canRead ? 'missing_tab_id' : 'forbidden' });
          }
          return undefined;
        }
        if (incognitoTabState.has(targetTabId) || !sessionStorage) {
          if (typeof sendResponse === 'function') {
            sendResponse({ ok: true, state: incognitoTabState.get(targetTabId) || null });
          }
          return undefined;
        }
        readEntryAsync(targetTabId, function (entry) {
          if (typeof sendResponse === 'function') {
            sendResponse({ ok: true, state: entry });
          }
        });
        return true;
      }

      if (request.action === SYNC_TAB_INCOGNITO_STATE_ACTION) {
        // Only trusted extension pages (popup/options, where sender.tab is undefined) may mutate incognito overrides.
        if (hasSenderTab || targetTabId === null) {
          if (typeof sendResponse === 'function') {
            sendResponse({ ok: false, error: hasSenderTab ? 'forbidden' : 'missing_tab_id' });
          }
          return undefined;
        }
        function applyMutation() {
          var entry = getOrCreateIncognitoEntry(targetTabId);
          if (request.hasDisabled) {
            entry.disabled = typeof request.isDisabled === 'boolean' ? request.isDisabled : null;
          }
          if (request.hasSiteFont && typeof request.host === 'string' && request.host) {
            if (request.clearToInherit) {
              delete entry.siteFonts[request.host];
            } else {
              var cleanRule = sanitizeIncognitoRule(request.rule);
              if (cleanRule) {
                entry.siteFonts[request.host] = cleanRule;
              } else {
                delete entry.siteFonts[request.host];
              }
            }
          }
          persistSessionEntry(targetTabId, entry);
          if (typeof sendResponse === 'function') sendResponse({ ok: true });
        }
        if (!incognitoTabState.has(targetTabId) && sessionStorage) {
          readEntryAsync(targetTabId, function () { applyMutation(); });
          return true;
        }
        applyMutation();
        return undefined;
      }

      return undefined;
    }

    function onTabRemoved(tabId) {
      incognitoTabState.delete(tabId);
      removeSessionEntry(tabId);
    }

    function onInstalled(details) {
      if (!details || (details.reason !== 'update' && details.reason !== 'install')) return;
      var currentVersion = '';
      if (typeof chromeApi.runtime.getManifest === 'function') {
        try {
          var manifest = chromeApi.runtime.getManifest();
          currentVersion = manifest && manifest.version ? String(manifest.version) : '';
        } catch (_e) {}
      }
      if (!currentVersion) return;
      if (!chromeApi.storage || !chromeApi.storage.local || typeof chromeApi.storage.local.set !== 'function') {
        return;
      }
      if (details.reason === 'install') {
        try {
          var installPayload = {};
          installPayload[WHATS_NEW_SEEN_KEY] = currentVersion;
          var pi = chromeApi.storage.local.set(installPayload, function () {
            if (chromeApi.runtime) void chromeApi.runtime.lastError;
          });
          if (pi && typeof pi.catch === 'function') pi.catch(function () {});
        } catch (_e) {}
        return;
      }
      if (details.previousVersion && String(details.previousVersion) === currentVersion) {
        return;
      }
      try {
        var payload = {};
        payload[WHATS_NEW_PENDING_KEY] = currentVersion;
        var p = chromeApi.storage.local.set(payload, function () {
          if (chromeApi.runtime) void chromeApi.runtime.lastError;
        });
        if (p && typeof p.catch === 'function') p.catch(function () {});
      } catch (_e) {}
    }

    chromeApi.runtime.onMessage.addListener(onMessage);
    if (chromeApi.runtime.onInstalled && typeof chromeApi.runtime.onInstalled.addListener === 'function') {
      chromeApi.runtime.onInstalled.addListener(onInstalled);
    }
    if (chromeApi.tabs && chromeApi.tabs.onRemoved &&
        typeof chromeApi.tabs.onRemoved.addListener === 'function') {
      chromeApi.tabs.onRemoved.addListener(onTabRemoved);
    }

    return {
      updateTabOffBadge: function (tabId, isSiteDisabled) {
        updateTabOffBadge(chromeApi.action, tabId, isSiteDisabled);
      },
      getIncognitoTabState: function (tabId) {
        return incognitoTabState.get(tabId) || null;
      },
      destroy: function () {
        if (chromeApi.runtime && chromeApi.runtime.onMessage &&
            typeof chromeApi.runtime.onMessage.removeListener === 'function') {
          chromeApi.runtime.onMessage.removeListener(onMessage);
        }
        if (chromeApi.runtime && chromeApi.runtime.onInstalled &&
            typeof chromeApi.runtime.onInstalled.removeListener === 'function') {
          chromeApi.runtime.onInstalled.removeListener(onInstalled);
        }
        if (chromeApi.tabs && chromeApi.tabs.onRemoved &&
            typeof chromeApi.tabs.onRemoved.removeListener === 'function') {
          chromeApi.tabs.onRemoved.removeListener(onTabRemoved);
        }
        incognitoTabState.clear();
      },
    };
  }

  global.FontChangerBackground = Object.freeze({
    BADGE_OFF_TEXT: BADGE_OFF_TEXT,
    BADGE_OFF_BG: BADGE_OFF_BG,
    BADGE_OFF_FG: BADGE_OFF_FG,
    updateTabOffBadge: updateTabOffBadge,
    initBackground: initBackground,
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.FontChangerBackground;
  }

  if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id &&
      typeof window === 'undefined') {
    initBackground(chrome);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
