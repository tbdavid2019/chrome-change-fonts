(function (global) {
  'use strict';

  var SHARED = global.FontChangerShared || (typeof require === 'function' ? require('./shared.js') : null);

  var LOCALES = {
    'zh-Hant': {
      title: '網站規則 - 改字體 333',
      heading: '網站規則',
      whatsNewLink: '更新說明',
      feedback: '意見反應',
      langToggle: 'EN',
      langToggleAria: '切換介面語言到英文',
      excludedHeading: '已排除的網站（套用 OFF）',
      clearAllExcluded: '全部移除',
      clearAllConfirm: '再按一次確認清空',
      addExcludedPlaceholder: '網域或網址，如 example.com',
      addExcludedAria: '輸入要排除的網域或網址',
      addExcludedBtn: '加入排除',
      excludedSearchPlaceholder: '搜尋已排除網站',
      excludedSearchAria: '搜尋已排除網站',
      excludedEmpty: '目前沒有已排除的網站（或無符合搜尋結果）。',
      removeBtn: '移除',
      removeAria: '移除排除網站 {host}',
      siteFontHeading: '特定網站專用字體',
      siteFontSearchPlaceholder: '搜尋網站字體規則',
      siteFontSearchAria: '搜尋網站字體規則',
      siteFontHostLabel: '網站網域或網址',
      siteFontHostPlaceholder: '例如 github.com',
      siteFontModeLabel: '模式',
      modeBasic: '單一字體',
      modeAdvanced: 'CJK / 英數分開',
      siteBasicFontLabel: '字體',
      siteCjkFontLabel: 'CJK（中日韓）',
      siteLatinFontLabel: '非 CJK（英數與標點）',
      siteCloudWeightLabel: '雲端字重',
      cloudWeightCloudOnly: '跟隨網頁（僅雲端字體可用）',
      cloudWeightAuto: '跟隨網頁預設',
      cloudWeight300: '300 細體 (Light)',
      cloudWeight400: '400 標準 (Regular)',
      cloudWeight500: '500 中等 (Medium)',
      cloudWeight600: '600 半粗 (SemiBold)',
      cloudWeight700: '700 粗體 (Bold)',
      cloudWeightUnsupportedSuffix: '（不支援）',
      weightBadge: '字重 {weight}',
      defaultFontOption: '系統預設字體',
      systemFontsGroup: '本機字體',
      cloudFontsGroup: '雲端字體 (Google Fonts・按需載入)',
      cloudCjkFontsGroup: '雲端 CJK 字體 (Google Fonts・按需載入)',
      cloudLatinFontsGroup: '雲端英數字體 (Google Fonts・按需載入)',
      unavailableFontLabel: '{font}（本機未安裝）',
      saveSiteFontBtn: '儲存網站字體',
      cancelEditBtn: '取消編輯',
      editBtn: '編輯',
      editAria: '編輯 {host} 的字體規則',
      deleteBtn: '刪除',
      deleteAria: '刪除 {host} 的字體規則',
      siteFontEmpty: '目前沒有特定網站專用字體規則（或無符合搜尋結果）。',
      statusReady: '已載入同步規則。',
      statusSaved: '已儲存：{host}',
      statusRemoved: '已移除：{host}',
      statusClearedAll: '已清除所有排除網站。',
      errInvalidHost: '請輸入有效的 http(s) 網址或網域名稱。',
      errEmptyFont: '請至少選擇一個字體。',
      errQuota: '雲端同步項目數量已達上限，請先刪除部分規則。',
      errStorage: '同步儲存操作失敗，請稍後再試。',
      quotaLabel: '同步鍵用量：{used} / {limit}',
    },
    en: {
      title: 'Site Rules - Website Font Changer 333',
      heading: 'Site Rules',
      whatsNewLink: "What's new",
      feedback: 'Feedback',
      langToggle: '中',
      langToggleAria: 'Switch interface language to Traditional Chinese',
      excludedHeading: 'Excluded Sites (OFF Badge)',
      clearAllExcluded: 'Clear all',
      clearAllConfirm: 'Click again to clear all',
      addExcludedPlaceholder: 'Domain or URL, e.g. example.com',
      addExcludedAria: 'Enter domain or URL to exclude',
      addExcludedBtn: 'Exclude site',
      excludedSearchPlaceholder: 'Search excluded sites',
      excludedSearchAria: 'Search excluded sites',
      excludedEmpty: 'No excluded sites yet (or no matching search results).',
      removeBtn: 'Remove',
      removeAria: 'Remove excluded site {host}',
      siteFontHeading: 'Per-Site Custom Fonts',
      siteFontSearchPlaceholder: 'Search per-site font rules',
      siteFontSearchAria: 'Search per-site font rules',
      siteFontHostLabel: 'Site domain or URL',
      siteFontHostPlaceholder: 'e.g. github.com',
      siteFontModeLabel: 'Mode',
      modeBasic: 'Single font',
      modeAdvanced: 'CJK / Latin split',
      siteBasicFontLabel: 'Font',
      siteCjkFontLabel: 'CJK (Chinese / Japanese / Korean)',
      siteLatinFontLabel: 'Non-CJK (Latin / numbers / punctuation)',
      siteCloudWeightLabel: 'Cloud weight',
      cloudWeightCloudOnly: 'Auto (Cloud fonts only)',
      cloudWeightAuto: 'Auto (Page default)',
      cloudWeight300: '300 · Light',
      cloudWeight400: '400 · Regular',
      cloudWeight500: '500 · Medium',
      cloudWeight600: '600 · SemiBold',
      cloudWeight700: '700 · Bold',
      cloudWeightUnsupportedSuffix: ' (Unavailable)',
      weightBadge: 'Weight {weight}',
      defaultFontOption: 'System default font',
      systemFontsGroup: 'System Fonts',
      cloudFontsGroup: 'Cloud Fonts (Google Fonts · On-Demand)',
      cloudCjkFontsGroup: 'Cloud CJK Fonts (Google Fonts · On-Demand)',
      cloudLatinFontsGroup: 'Cloud Latin Fonts (Google Fonts · On-Demand)',
      unavailableFontLabel: '{font} (Not installed on this device)',
      saveSiteFontBtn: 'Save site font',
      cancelEditBtn: 'Cancel',
      editBtn: 'Edit',
      editAria: 'Edit font rule for {host}',
      deleteBtn: 'Delete',
      deleteAria: 'Delete font rule for {host}',
      siteFontEmpty: 'No per-site custom font rules yet (or no matching search results).',
      statusReady: 'Synced rules loaded.',
      statusSaved: 'Saved: {host}',
      statusRemoved: 'Removed: {host}',
      statusClearedAll: 'Cleared all excluded sites.',
      errInvalidHost: 'Please enter a valid http(s) URL or domain name.',
      errEmptyFont: 'Please choose at least one font.',
      errQuota: 'Sync item quota reached. Remove some rules before adding more.',
      errStorage: 'Storage operation failed. Please try again.',
      quotaLabel: 'Sync items used: {used} / {limit}',
    },
  };

  function getBrowserLocale(navObj, chromeObj) {
    if (SHARED && typeof SHARED.getBrowserLocale === 'function') {
      return SHARED.getBrowserLocale(navObj, chromeObj);
    }
    return 'en';
  }

  function isQuotaError(message) {
    return typeof message === 'string' && /quota|MAX_ITEMS|QUOTA_BYTES/i.test(message);
  }

  function parseHostInput(shared, rawValue) {
    var trimmed = String(rawValue || '').trim();
    if (!trimmed) return null;
    if (/^https?:\/\//i.test(trimmed)) {
      return shared.normalizeSiteKey(trimmed);
    }
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:(?:\/\/|[^\d]|$)/.test(trimmed)) {
      return null;
    }
    var candidate = 'https://' + trimmed;
    var host = shared.normalizeSiteKey(candidate);
    if (!host) return null;
    var hostnameOnly = host.charAt(0) === '['
      ? host.slice(0, host.indexOf(']') + 1)
      : host.split(':')[0];
    if (hostnameOnly !== 'localhost' && hostnameOnly.indexOf('.') === -1 && hostnameOnly.charAt(0) !== '[') {
      return null;
    }
    return host;
  }

  function initOptions(deps) {
    var d = deps || {};
    var doc = d.document || global.document;
    var win = d.window || global.window || global;
    var chromeApi = d.chrome || global.chrome;
    var shared = d.shared || SHARED;

    var ui = {
      title: doc.querySelector('title'),
      heading: doc.getElementById('optionsHeading'),
      whatsNewLink: doc.getElementById('optionsWhatsNewLink'),
      feedbackLink: doc.getElementById('optionsFeedbackLink'),
      langToggle: doc.getElementById('optionsLangToggle'),
      statusMsg: doc.getElementById('optionsStatusMsg'),
      quotaText: doc.getElementById('optionsQuotaText'),
      excludedHeading: doc.getElementById('excludedHeading'),
      excludedCountBadge: doc.getElementById('excludedCountBadge'),
      clearAllExcludedBtn: doc.getElementById('clearAllExcludedBtn'),
      addExcludedForm: doc.getElementById('addExcludedForm'),
      addExcludedInput: doc.getElementById('addExcludedInput'),
      addExcludedBtn: doc.getElementById('addExcludedBtn'),
      excludedSearchInput: doc.getElementById('excludedSearchInput'),
      excludedEmpty: doc.getElementById('excludedEmpty'),
      excludedList: doc.getElementById('excludedList'),
      siteFontHeading: doc.getElementById('siteFontHeading'),
      siteFontCountBadge: doc.getElementById('siteFontCountBadge'),
      siteFontSearchInput: doc.getElementById('siteFontSearchInput'),
      siteFontForm: doc.getElementById('siteFontForm'),
      siteFontHostLabel: doc.getElementById('siteFontHostLabel'),
      siteFontHostInput: doc.getElementById('siteFontHostInput'),
      siteFontModeLabel: doc.getElementById('siteFontModeLabel'),
      siteFontModeSelect: doc.getElementById('siteFontModeSelect'),
      siteBasicFontField: doc.getElementById('siteBasicFontField'),
      siteBasicFontLabel: doc.getElementById('siteBasicFontLabel'),
      siteBasicFontSelect: doc.getElementById('siteBasicFontSelect'),
      siteCjkFontField: doc.getElementById('siteCjkFontField'),
      siteCjkFontLabel: doc.getElementById('siteCjkFontLabel'),
      siteCjkFontSelect: doc.getElementById('siteCjkFontSelect'),
      siteLatinFontField: doc.getElementById('siteLatinFontField'),
      siteLatinFontLabel: doc.getElementById('siteLatinFontLabel'),
      siteLatinFontSelect: doc.getElementById('siteLatinFontSelect'),
      siteCloudWeightLabel: doc.getElementById('siteCloudWeightLabel'),
      siteCloudWeightSelect: doc.getElementById('siteCloudWeightSelect'),
      cancelEditSiteFontBtn: doc.getElementById('cancelEditSiteFontBtn'),
      saveSiteFontBtn: doc.getElementById('saveSiteFontBtn'),
      siteFontEmpty: doc.getElementById('siteFontEmpty'),
      siteFontList: doc.getElementById('siteFontList'),
    };

    var state = {
      locale: getBrowserLocale(win && win.navigator, chromeApi),
      systemFonts: [],
      excludedHosts: [],
      siteFontEntries: [],
      totalSyncKeys: 0,
      editingHost: null,
      draftCloudWeight: shared.CLOUD_FONT_WEIGHT_AUTO,
      clearConfirmArmed: false,
      statusText: '',
      statusKind: '',
    };
    var clearConfirmTimer = null;

    function getMsgs() {
      return LOCALES[state.locale] || LOCALES.en;
    }

    function getFormActiveCloudFont() {
      var isAdvanced = ui.siteFontModeSelect && ui.siteFontModeSelect.value === shared.FONT_MODE_ADVANCED;
      if (isAdvanced) {
        var latPair = getSelectedFontPair(ui.siteLatinFontSelect);
        var cjkPair = getSelectedFontPair(ui.siteCjkFontSelect);
        return shared.resolveCloudGoogleFont(latPair.name, latPair.fontId) ||
          shared.resolveCloudGoogleFont(cjkPair.name, cjkPair.fontId);
      }
      var pair = getSelectedFontPair(ui.siteBasicFontSelect);
      return shared.resolveCloudGoogleFont(pair.name, pair.fontId);
    }

    function syncSiteCloudWeightSelect(preferredWeight) {
      if (!ui.siteCloudWeightSelect) return;
      var msgs = getMsgs();
      var weight = preferredWeight !== undefined ? preferredWeight : state.draftCloudWeight;
      var cloudFont = getFormActiveCloudFont();
      shared.populateCloudWeightSelect({
        doc: doc,
        selectEl: ui.siteCloudWeightSelect,
        cloudFont: cloudFont,
        selectedWeight: weight,
        labels: {
          cloudOnly: msgs.cloudWeightCloudOnly,
          auto: msgs.cloudWeightAuto,
          '300': msgs.cloudWeight300,
          '400': msgs.cloudWeight400,
          '500': msgs.cloudWeight500,
          '600': msgs.cloudWeight600,
          '700': msgs.cloudWeight700,
          unsupportedSuffix: msgs.cloudWeightUnsupportedSuffix,
        },
      });
    }

    function setStatus(text, kind) {
      state.statusText = text;
      state.statusKind = kind || '';
      if (ui.statusMsg) {
        ui.statusMsg.textContent = text;
        if (typeof ui.statusMsg.setAttribute === 'function') {
          ui.statusMsg.setAttribute('role', kind === 'error' ? 'alert' : 'status');
        }
        if (ui.statusMsg.classList) {
          ui.statusMsg.classList.remove('is-ok', 'is-error');
          if (kind === 'ok') ui.statusMsg.classList.add('is-ok');
          if (kind === 'error') ui.statusMsg.classList.add('is-error');
        }
      }
    }

    function populateSelectWithFonts(selectEl, storedName, storedFontId, includeCloudFonts, cloudFilter, cloudGroupLabel) {
      if (!selectEl) return;
      var msgs = getMsgs();
      shared.populateFontSelect({
        doc: doc,
        selectEl: selectEl,
        systemFonts: state.systemFonts,
        locale: state.locale,
        defaultLabel: msgs.defaultFontOption,
        systemGroupLabel: msgs.systemFontsGroup,
        cloudGroupLabel: cloudGroupLabel || msgs.cloudFontsGroup,
        unavailableLabel: msgs.unavailableFontLabel,
        storedName: storedName,
        storedFontId: storedFontId,
        includeCloudFonts: Boolean(includeCloudFonts),
        cloudFilter: cloudFilter || 'all',
      });
    }

    function updateSiteFontFormVisibility() {
      var isAdvanced = ui.siteFontModeSelect && ui.siteFontModeSelect.value === shared.FONT_MODE_ADVANCED;
      if (ui.siteBasicFontField) ui.siteBasicFontField.hidden = isAdvanced;
      if (ui.siteCjkFontField) ui.siteCjkFontField.hidden = !isAdvanced;
      if (ui.siteLatinFontField) ui.siteLatinFontField.hidden = !isAdvanced;
      if (ui.cancelEditSiteFontBtn) ui.cancelEditSiteFontBtn.hidden = !state.editingHost;
    }

    function applyLocaleLabels() {
      var msgs = getMsgs();
      if (doc.documentElement) doc.documentElement.lang = state.locale;
      if (ui.title) ui.title.textContent = msgs.title;
      if (ui.heading) ui.heading.textContent = msgs.heading;
      if (ui.whatsNewLink) {
        ui.whatsNewLink.textContent = msgs.whatsNewLink;
        if (typeof ui.whatsNewLink.setAttribute === 'function' &&
            chromeApi && chromeApi.runtime && typeof chromeApi.runtime.getURL === 'function') {
          ui.whatsNewLink.setAttribute('href', chromeApi.runtime.getURL(shared.WHATS_NEW_PAGE || 'whats-new.html'));
        }
      }
      if (ui.feedbackLink) {
        ui.feedbackLink.textContent = msgs.feedback;
        if (typeof ui.feedbackLink.setAttribute === 'function') {
          ui.feedbackLink.setAttribute('href', shared.FEEDBACK_URL);
        }
      }
      if (ui.langToggle) {
        ui.langToggle.textContent = msgs.langToggle;
        if (typeof ui.langToggle.setAttribute === 'function') {
          ui.langToggle.setAttribute('aria-label', msgs.langToggleAria);
        }
      }
      if (ui.excludedHeading) ui.excludedHeading.textContent = msgs.excludedHeading;
      if (ui.clearAllExcludedBtn) {
        ui.clearAllExcludedBtn.textContent = state.clearConfirmArmed ? msgs.clearAllConfirm : msgs.clearAllExcluded;
      }
      if (ui.addExcludedInput) {
        ui.addExcludedInput.placeholder = msgs.addExcludedPlaceholder;
        if (typeof ui.addExcludedInput.setAttribute === 'function') {
          ui.addExcludedInput.setAttribute('aria-label', msgs.addExcludedAria);
        }
      }
      if (ui.addExcludedBtn) ui.addExcludedBtn.textContent = msgs.addExcludedBtn;
      if (ui.excludedSearchInput) {
        ui.excludedSearchInput.placeholder = msgs.excludedSearchPlaceholder;
        if (typeof ui.excludedSearchInput.setAttribute === 'function') {
          ui.excludedSearchInput.setAttribute('aria-label', msgs.excludedSearchAria);
        }
      }
      if (ui.excludedEmpty) ui.excludedEmpty.textContent = msgs.excludedEmpty;
      if (ui.siteFontHeading) ui.siteFontHeading.textContent = msgs.siteFontHeading;
      if (ui.siteFontSearchInput) {
        ui.siteFontSearchInput.placeholder = msgs.siteFontSearchPlaceholder;
        if (typeof ui.siteFontSearchInput.setAttribute === 'function') {
          ui.siteFontSearchInput.setAttribute('aria-label', msgs.siteFontSearchAria);
        }
      }
      if (ui.siteFontHostLabel) ui.siteFontHostLabel.textContent = msgs.siteFontHostLabel;
      if (ui.siteFontHostInput) ui.siteFontHostInput.placeholder = msgs.siteFontHostPlaceholder;
      if (ui.siteFontModeLabel) ui.siteFontModeLabel.textContent = msgs.siteFontModeLabel;
      if (ui.siteFontModeSelect && ui.siteFontModeSelect.options && ui.siteFontModeSelect.options.length >= 2) {
        ui.siteFontModeSelect.options[0].textContent = msgs.modeBasic;
        ui.siteFontModeSelect.options[1].textContent = msgs.modeAdvanced;
      }
      if (ui.siteBasicFontLabel) ui.siteBasicFontLabel.textContent = msgs.siteBasicFontLabel;
      if (ui.siteCjkFontLabel) ui.siteCjkFontLabel.textContent = msgs.siteCjkFontLabel;
      if (ui.siteLatinFontLabel) ui.siteLatinFontLabel.textContent = msgs.siteLatinFontLabel;
      if (ui.siteCloudWeightLabel) ui.siteCloudWeightLabel.textContent = msgs.siteCloudWeightLabel;
      syncSiteCloudWeightSelect();
      if (ui.saveSiteFontBtn) ui.saveSiteFontBtn.textContent = msgs.saveSiteFontBtn;
      if (ui.cancelEditSiteFontBtn) ui.cancelEditSiteFontBtn.textContent = msgs.cancelEditBtn;
      if (ui.siteFontEmpty) ui.siteFontEmpty.textContent = msgs.siteFontEmpty;
      if (ui.quotaText) {
        ui.quotaText.textContent = msgs.quotaLabel
          .replace('{used}', String(state.totalSyncKeys))
          .replace('{limit}', String(shared.MAX_SYNC_ITEMS - shared.CORE_SYNC_RESERVE));
      }
    }

    function describeRule(rule) {
      var msgs = getMsgs();
      var activeCloud = shared.resolveActiveCloudFontFromConfig(rule);
      var effectiveWeight = shared.resolveEffectiveCloudFontWeight(activeCloud, rule.cloudFontWeight);
      var weightSuffix = effectiveWeight !== shared.CLOUD_FONT_WEIGHT_AUTO
        ? ' · ' + msgs.weightBadge.replace('{weight}', effectiveWeight)
        : '';
      if (rule.fontMode === shared.FONT_MODE_ADVANCED) {
        var cfg = rule.advancedFontConfig;
        var cjk = cfg.cjkFont || cfg.cjkFontId || msgs.defaultFontOption;
        var lat = cfg.latinFont || cfg.latinFontId || msgs.defaultFontOption;
        return msgs.modeAdvanced + ' — CJK: ' + cjk + ' | Non-CJK: ' + lat + weightSuffix;
      }
      return msgs.modeBasic + ' — ' + (rule.selectedFont || msgs.defaultFontOption) + weightSuffix;
    }

    function renderExcludedList() {
      var msgs = getMsgs();
      var q = ui.excludedSearchInput ? String(ui.excludedSearchInput.value || '').trim().toLowerCase() : '';
      var filtered = state.excludedHosts.filter(function (host) {
        return !q || host.toLowerCase().indexOf(q) !== -1;
      });

      if (ui.excludedCountBadge) ui.excludedCountBadge.textContent = String(state.excludedHosts.length);
      if (ui.clearAllExcludedBtn) ui.clearAllExcludedBtn.hidden = state.excludedHosts.length === 0;
      if (ui.excludedEmpty) ui.excludedEmpty.hidden = filtered.length > 0;
      if (!ui.excludedList) return;

      ui.excludedList.textContent = '';
      for (var i = 0; i < filtered.length; i++) {
        (function (host) {
          var li = doc.createElement('li');
          li.className = 'site-item';

          var meta = doc.createElement('div');
          meta.className = 'site-meta';
          var hostEl = doc.createElement('span');
          hostEl.className = 'site-host';
          hostEl.textContent = host;
          meta.appendChild(hostEl);

          var actions = doc.createElement('div');
          actions.className = 'site-item-actions';
          var removeBtn = doc.createElement('button');
          removeBtn.type = 'button';
          removeBtn.className = 'btn btn-danger btn-sm';
          removeBtn.textContent = msgs.removeBtn;
          if (typeof removeBtn.setAttribute === 'function') {
            removeBtn.setAttribute('aria-label', msgs.removeAria.replace('{host}', host));
          }
          removeBtn.addEventListener('click', function () {
            removeExcludedHost(host);
          });
          actions.appendChild(removeBtn);

          li.appendChild(meta);
          li.appendChild(actions);
          ui.excludedList.appendChild(li);
        })(filtered[i]);
      }
    }

    function renderSiteFontList() {
      var msgs = getMsgs();
      var q = ui.siteFontSearchInput ? String(ui.siteFontSearchInput.value || '').trim().toLowerCase() : '';
      var filtered = state.siteFontEntries.filter(function (entry) {
        return !q || entry.host.toLowerCase().indexOf(q) !== -1;
      });

      if (ui.siteFontCountBadge) ui.siteFontCountBadge.textContent = String(state.siteFontEntries.length);
      if (ui.siteFontEmpty) ui.siteFontEmpty.hidden = filtered.length > 0;
      if (!ui.siteFontList) return;

      ui.siteFontList.textContent = '';
      for (var i = 0; i < filtered.length; i++) {
        (function (entry) {
          var li = doc.createElement('li');
          li.className = state.editingHost === entry.host ? 'site-item is-editing' : 'site-item';

          var meta = doc.createElement('div');
          meta.className = 'site-meta';
          var hostEl = doc.createElement('span');
          hostEl.className = 'site-host';
          hostEl.textContent = entry.host;
          var detailEl = doc.createElement('span');
          detailEl.className = 'site-detail';
          detailEl.textContent = describeRule(entry.rule);
          meta.appendChild(hostEl);
          meta.appendChild(detailEl);

          var actions = doc.createElement('div');
          actions.className = 'site-item-actions';
          var editBtn = doc.createElement('button');
          editBtn.type = 'button';
          editBtn.className = 'btn btn-sm';
          editBtn.textContent = msgs.editBtn;
          if (typeof editBtn.setAttribute === 'function') {
            editBtn.setAttribute('aria-label', msgs.editAria.replace('{host}', entry.host));
          }
          editBtn.addEventListener('click', function () {
            loadRuleIntoForm(entry.host, entry.rule);
          });

          var delBtn = doc.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'btn btn-danger btn-sm';
          delBtn.textContent = msgs.deleteBtn;
          if (typeof delBtn.setAttribute === 'function') {
            delBtn.setAttribute('aria-label', msgs.deleteAria.replace('{host}', entry.host));
          }
          delBtn.addEventListener('click', function () {
            removeSiteFontHost(entry.host);
          });

          actions.appendChild(editBtn);
          actions.appendChild(delBtn);

          li.appendChild(meta);
          li.appendChild(actions);
          ui.siteFontList.appendChild(li);
        })(filtered[i]);
      }
    }

    function renderAll() {
      applyLocaleLabels();
      updateSiteFontFormVisibility();
      renderExcludedList();
      renderSiteFontList();
    }

    function loadRuleIntoForm(host, rule) {
      var msgs = getMsgs();
      state.editingHost = host;
      state.draftCloudWeight = shared.normalizeCloudFontWeight(rule.cloudFontWeight);
      if (ui.siteFontHostInput) ui.siteFontHostInput.value = host;
      if (ui.siteFontModeSelect) ui.siteFontModeSelect.value = rule.fontMode;
      // Pass rule.selectedFontId verbatim so legacy cloud font rules (empty fontId) stay cloud fonts.
      populateSelectWithFonts(ui.siteBasicFontSelect, rule.selectedFont, rule.selectedFontId, true, 'all', msgs.cloudFontsGroup);
      populateSelectWithFonts(
        ui.siteCjkFontSelect,
        rule.advancedFontConfig.cjkFont || rule.advancedFontConfig.cjkFontId,
        rule.advancedFontConfig.cjkFontId,
        true,
        'cjk',
        msgs.cloudCjkFontsGroup
      );
      populateSelectWithFonts(
        ui.siteLatinFontSelect,
        rule.advancedFontConfig.latinFont || rule.advancedFontConfig.latinFontId,
        rule.advancedFontConfig.latinFontId,
        true,
        'latin',
        msgs.cloudLatinFontsGroup
      );
      syncSiteCloudWeightSelect(state.draftCloudWeight);
      updateSiteFontFormVisibility();
      renderSiteFontList();
      if (ui.siteFontForm && typeof ui.siteFontForm.scrollIntoView === 'function') {
        ui.siteFontForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      if (ui.siteFontHostInput && typeof ui.siteFontHostInput.focus === 'function') {
        ui.siteFontHostInput.focus();
      }
    }

    function resetSiteFontForm() {
      var msgs = getMsgs();
      state.editingHost = null;
      state.draftCloudWeight = shared.CLOUD_FONT_WEIGHT_AUTO;
      if (ui.siteFontHostInput) ui.siteFontHostInput.value = '';
      if (ui.siteFontModeSelect) ui.siteFontModeSelect.value = shared.FONT_MODE_BASIC;
      populateSelectWithFonts(ui.siteBasicFontSelect, '', '', true, 'all', msgs.cloudFontsGroup);
      populateSelectWithFonts(ui.siteCjkFontSelect, '', '', true, 'cjk', msgs.cloudCjkFontsGroup);
      populateSelectWithFonts(ui.siteLatinFontSelect, '', '', true, 'latin', msgs.cloudLatinFontsGroup);
      syncSiteCloudWeightSelect(state.draftCloudWeight);
      updateSiteFontFormVisibility();
      renderSiteFontList();
    }

    function applySyncSnapshot(items) {
      var data = items || {};
      if (data[shared.STORAGE_KEYS.UI_LANGUAGE] === 'zh-Hant' ||
          data[shared.STORAGE_KEYS.UI_LANGUAGE] === 'en') {
        state.locale = data[shared.STORAGE_KEYS.UI_LANGUAGE];
      }
      var keys = Object.keys(data);
      state.totalSyncKeys = keys.length;

      var excluded = [];
      var siteFonts = [];
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (k.indexOf(shared.SITE_DISABLED_PREFIX) === 0 && data[k]) {
          excluded.push(k.slice(shared.SITE_DISABLED_PREFIX.length));
        } else if (k.indexOf(shared.SITE_FONT_PREFIX) === 0 && data[k] && !shared.isSiteFontRuleEmpty(data[k])) {
          siteFonts.push({
            host: k.slice(shared.SITE_FONT_PREFIX.length),
            rule: shared.createSiteFontRule(data[k]),
          });
        }
      }
      excluded.sort();
      siteFonts.sort(function (a, b) {
        return a.host.localeCompare(b.host);
      });
      state.excludedHosts = excluded;
      state.siteFontEntries = siteFonts;
    }

    function reloadSyncData(statusText, statusKind) {
      return new Promise(function (resolve) {
        chromeApi.storage.sync.get(null, function (items) {
          if (chromeApi.runtime && chromeApi.runtime.lastError) {
            setStatus(getMsgs().errStorage, 'error');
            resolve();
            return;
          }
          applySyncSnapshot(items);
          renderAll();
          if (statusText) {
            setStatus(statusText, statusKind);
          } else if (!state.statusText) {
            setStatus(getMsgs().statusReady, '');
          }
          resolve();
        });
      });
    }

    function removeExcludedHost(host) {
      var msgs = getMsgs();
      chromeApi.storage.sync.remove(shared.siteDisabledKey(host), function () {
        if (chromeApi.runtime && chromeApi.runtime.lastError) {
          setStatus(msgs.errStorage, 'error');
          return;
        }
        reloadSyncData(msgs.statusRemoved.replace('{host}', host), 'ok');
      });
    }

    function disarmClearConfirm() {
      state.clearConfirmArmed = false;
      if (clearConfirmTimer !== null && typeof clearTimeout === 'function') {
        clearTimeout(clearConfirmTimer);
        clearConfirmTimer = null;
      }
      if (ui.clearAllExcludedBtn) {
        ui.clearAllExcludedBtn.textContent = getMsgs().clearAllExcluded;
      }
    }

    function clearAllExcludedHosts() {
      var msgs = getMsgs();
      if (!state.excludedHosts.length) return;
      if (!state.clearConfirmArmed) {
        state.clearConfirmArmed = true;
        if (ui.clearAllExcludedBtn) {
          ui.clearAllExcludedBtn.textContent = msgs.clearAllConfirm;
        }
        if (typeof setTimeout === 'function') {
          if (clearConfirmTimer !== null && typeof clearTimeout === 'function') {
            clearTimeout(clearConfirmTimer);
          }
          clearConfirmTimer = setTimeout(disarmClearConfirm, 4000);
        }
        return;
      }
      disarmClearConfirm();
      var keys = state.excludedHosts.map(function (h) {
        return shared.siteDisabledKey(h);
      });
      chromeApi.storage.sync.remove(keys, function () {
        if (chromeApi.runtime && chromeApi.runtime.lastError) {
          setStatus(msgs.errStorage, 'error');
          return;
        }
        reloadSyncData(msgs.statusClearedAll, 'ok');
      });
    }

    function addExcludedHost() {
      var msgs = getMsgs();
      var host = parseHostInput(shared, ui.addExcludedInput ? ui.addExcludedInput.value : '');
      if (!host) {
        setStatus(msgs.errInvalidHost, 'error');
        return;
      }
      var syncKey = shared.siteDisabledKey(host);
      chromeApi.storage.sync.get(null, function (allItems) {
        if (chromeApi.runtime && chromeApi.runtime.lastError) {
          setStatus(msgs.errStorage, 'error');
          return;
        }
        var keys = Object.keys(allItems || {});
        if (!(allItems && allItems[syncKey]) && keys.length >= shared.MAX_SYNC_ITEMS - shared.CORE_SYNC_RESERVE) {
          setStatus(msgs.errQuota, 'error');
          return;
        }
        var payload = {};
        payload[syncKey] = 1;
        chromeApi.storage.sync.set(payload, function () {
          if (chromeApi.runtime && chromeApi.runtime.lastError) {
            var msg = chromeApi.runtime.lastError.message || '';
            setStatus(isQuotaError(msg) ? msgs.errQuota : msgs.errStorage, 'error');
            return;
          }
          if (ui.addExcludedInput) ui.addExcludedInput.value = '';
          reloadSyncData(msgs.statusSaved.replace('{host}', host), 'ok');
        });
      });
    }

    function removeSiteFontHost(host) {
      var msgs = getMsgs();
      chromeApi.storage.sync.remove(shared.siteFontKey(host), function () {
        if (chromeApi.runtime && chromeApi.runtime.lastError) {
          setStatus(msgs.errStorage, 'error');
          return;
        }
        if (state.editingHost === host) {
          resetSiteFontForm();
        }
        reloadSyncData(msgs.statusRemoved.replace('{host}', host), 'ok');
      });
    }

    function saveSiteFontRule() {
      var msgs = getMsgs();
      var host = parseHostInput(shared, ui.siteFontHostInput ? ui.siteFontHostInput.value : '');
      if (!host) {
        setStatus(msgs.errInvalidHost, 'error');
        return;
      }
      var mode = ui.siteFontModeSelect ? shared.normalizeFontMode(ui.siteFontModeSelect.value) : shared.FONT_MODE_BASIC;
      var basicOpt = ui.siteBasicFontSelect && ui.siteBasicFontSelect.selectedOptions && ui.siteBasicFontSelect.selectedOptions[0];
      var cjkOpt = ui.siteCjkFontSelect && ui.siteCjkFontSelect.selectedOptions && ui.siteCjkFontSelect.selectedOptions[0];
      var latinOpt = ui.siteLatinFontSelect && ui.siteLatinFontSelect.selectedOptions && ui.siteLatinFontSelect.selectedOptions[0];
      var baseRule = {
        fontMode: mode,
        selectedFont: ui.siteBasicFontSelect ? (ui.siteBasicFontSelect.value || '') : '',
        selectedFontId: basicOpt && basicOpt.dataset ? (basicOpt.dataset.fontId || '') : '',
        advancedFontConfig: {
          cjkFont: ui.siteCjkFontSelect ? (ui.siteCjkFontSelect.value || '') : '',
          cjkFontId: cjkOpt && cjkOpt.dataset ? (cjkOpt.dataset.fontId || '') : '',
          latinFont: ui.siteLatinFontSelect ? (ui.siteLatinFontSelect.value || '') : '',
          latinFontId: latinOpt && latinOpt.dataset ? (latinOpt.dataset.fontId || '') : '',
        },
      };
      var activeCloud = shared.resolveActiveCloudFontFromConfig(baseRule);
      var rawWeight = ui.siteCloudWeightSelect && !ui.siteCloudWeightSelect.disabled
        ? ui.siteCloudWeightSelect.value
        : shared.CLOUD_FONT_WEIGHT_AUTO;
      baseRule.cloudFontWeight = activeCloud
        ? shared.resolveEffectiveCloudFontWeight(activeCloud, rawWeight)
        : shared.CLOUD_FONT_WEIGHT_AUTO;
      var rule = shared.createSiteFontRule(baseRule);
      if (shared.isSiteFontRuleEmpty(rule)) {
        setStatus(msgs.errEmptyFont, 'error');
        return;
      }

      var oldHost = state.editingHost;
      var syncKey = shared.siteFontKey(host);
      chromeApi.storage.sync.get(null, function (allItems) {
        if (chromeApi.runtime && chromeApi.runtime.lastError) {
          setStatus(msgs.errStorage, 'error');
          return;
        }
        var keys = Object.keys(allItems || {});
        var freedOldSlot = oldHost && oldHost !== host && Boolean(allItems && allItems[shared.siteFontKey(oldHost)]) ? 1 : 0;
        var effectiveCount = Math.max(0, keys.length - freedOldSlot);
        if (!(allItems && allItems[syncKey]) && effectiveCount >= shared.MAX_SYNC_ITEMS - shared.CORE_SYNC_RESERVE) {
          setStatus(msgs.errQuota, 'error');
          return;
        }
        var payload = {};
        payload[syncKey] = rule;
        chromeApi.storage.sync.set(payload, function () {
          if (chromeApi.runtime && chromeApi.runtime.lastError) {
            var errMsg = chromeApi.runtime.lastError.message || '';
            setStatus(isQuotaError(errMsg) ? msgs.errQuota : msgs.errStorage, 'error');
            return;
          }
          if (state.editingHost === oldHost) {
            resetSiteFontForm();
          }
          if (oldHost && oldHost !== host) {
            chromeApi.storage.sync.remove(shared.siteFontKey(oldHost), function () {
              if (chromeApi.runtime && chromeApi.runtime.lastError) {
                reloadSyncData(msgs.errStorage, 'error');
                return;
              }
              reloadSyncData(msgs.statusSaved.replace('{host}', host), 'ok');
            });
          } else {
            reloadSyncData(msgs.statusSaved.replace('{host}', host), 'ok');
          }
        });
      });
    }

    function getSelectedFontPair(selectEl) {
      if (!selectEl) return { name: '', fontId: '' };
      var opt = selectEl.selectedOptions && selectEl.selectedOptions[0];
      var name = selectEl.value || '';
      var fontId = opt && opt.dataset && opt.dataset.fontId ? opt.dataset.fontId : '';
      return { name: name, fontId: fontId };
    }

    function bindEvents() {
      if (ui.langToggle) {
        ui.langToggle.addEventListener('click', function () {
          state.locale = state.locale === 'zh-Hant' ? 'en' : 'zh-Hant';
          var msgs = getMsgs();
          var basicSel = getSelectedFontPair(ui.siteBasicFontSelect);
          var cjkSel = getSelectedFontPair(ui.siteCjkFontSelect);
          var latSel = getSelectedFontPair(ui.siteLatinFontSelect);
          populateSelectWithFonts(ui.siteBasicFontSelect, basicSel.name, basicSel.fontId, true, 'all', msgs.cloudFontsGroup);
          populateSelectWithFonts(ui.siteCjkFontSelect, cjkSel.name, cjkSel.fontId, true, 'cjk', msgs.cloudCjkFontsGroup);
          populateSelectWithFonts(ui.siteLatinFontSelect, latSel.name, latSel.fontId, true, 'latin', msgs.cloudLatinFontsGroup);
          renderAll();
          var payload = {};
          payload[shared.STORAGE_KEYS.UI_LANGUAGE] = state.locale;
          chromeApi.storage.sync.set(payload, function () {
            if (chromeApi.runtime) void chromeApi.runtime.lastError;
          });
        });
      }

      function attachImeFormGuard(formEl, onValidSubmit) {
        if (!formEl) return;
        var composing = false;
        var lastCompositionEndAt = -Infinity;
        formEl.addEventListener('compositionstart', function () { composing = true; });
        formEl.addEventListener('compositionend', function () { composing = false; lastCompositionEndAt = Date.now(); });
        formEl.addEventListener('focusout', function () { composing = false; });
        formEl.addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter' && (composing || ev.isComposing || ev.keyCode === 229 || Date.now() - lastCompositionEndAt < 120)) {
            ev.preventDefault();
          }
        });
        formEl.addEventListener('submit', function (ev) {
          if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
          if (composing || Date.now() - lastCompositionEndAt < 120) return;
          onValidSubmit();
        });
      }

      attachImeFormGuard(ui.addExcludedForm, addExcludedHost);
      if (ui.addExcludedBtn) ui.addExcludedBtn.addEventListener('click', addExcludedHost);
      if (ui.clearAllExcludedBtn) ui.clearAllExcludedBtn.addEventListener('click', clearAllExcludedHosts);
      if (ui.excludedSearchInput) ui.excludedSearchInput.addEventListener('input', renderExcludedList);
      if (ui.siteFontSearchInput) ui.siteFontSearchInput.addEventListener('input', renderSiteFontList);
      if (ui.siteFontModeSelect) {
        ui.siteFontModeSelect.addEventListener('change', function () {
          updateSiteFontFormVisibility();
          syncSiteCloudWeightSelect();
        });
      }
      [ui.siteBasicFontSelect, ui.siteCjkFontSelect, ui.siteLatinFontSelect].forEach(function (sel) {
        if (sel) {
          sel.addEventListener('change', function () {
            syncSiteCloudWeightSelect();
          });
        }
      });
      if (ui.siteCloudWeightSelect) {
        ui.siteCloudWeightSelect.addEventListener('change', function () {
          if (!ui.siteCloudWeightSelect.disabled) {
            state.draftCloudWeight = shared.normalizeCloudFontWeight(ui.siteCloudWeightSelect.value);
          }
        });
      }
      attachImeFormGuard(ui.siteFontForm, saveSiteFontRule);
      if (ui.saveSiteFontBtn) ui.saveSiteFontBtn.addEventListener('click', saveSiteFontRule);
      if (ui.cancelEditSiteFontBtn) ui.cancelEditSiteFontBtn.addEventListener('click', resetSiteFontForm);

      if (ui.feedbackLink) {
        ui.feedbackLink.addEventListener('click', function (ev) {
          if (chromeApi && chromeApi.tabs && typeof chromeApi.tabs.create === 'function') {
            if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
            shared.openFeedbackUrl(chromeApi);
          }
        });
      }

      if (chromeApi && chromeApi.storage && chromeApi.storage.onChanged &&
          typeof chromeApi.storage.onChanged.addListener === 'function') {
        chromeApi.storage.onChanged.addListener(function (_changes, areaName) {
          if (areaName === 'sync') {
            reloadSyncData(state.statusText, state.statusKind);
          }
        });
      }
    }

    function hydrate() {
      var fontListPromise = new Promise(function (resolve) {
        shared.fetchSystemFontList(chromeApi, function (deduped) {
          resolve(deduped);
        });
      });

      return fontListPromise.then(function (fonts) {
        state.systemFonts = fonts;
        return reloadSyncData().then(function () {
          var msgs = getMsgs();
          populateSelectWithFonts(ui.siteBasicFontSelect, '', '', true, 'all', msgs.cloudFontsGroup);
          populateSelectWithFonts(ui.siteCjkFontSelect, '', '', true, 'cjk', msgs.cloudCjkFontsGroup);
          populateSelectWithFonts(ui.siteLatinFontSelect, '', '', true, 'latin', msgs.cloudLatinFontsGroup);
          syncSiteCloudWeightSelect();
        });
      });
    }

    bindEvents();
    var ready = hydrate();

    return {
      ready: ready,
      getState: function () {
        return {
          locale: state.locale,
          excludedHosts: state.excludedHosts.slice(),
          siteFontEntries: state.siteFontEntries.slice(),
          totalSyncKeys: state.totalSyncKeys,
        };
      },
    };
  }

  global.FontChangerOptions = Object.freeze({
    initOptions: initOptions,
    parseHostInput: parseHostInput,
    LOCALES: LOCALES,
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.FontChangerOptions;
  }

  if (typeof document !== 'undefined' && typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        initOptions({ document: document, window: window, chrome: chrome });
      });
    } else {
      initOptions({ document: document, window: window, chrome: chrome });
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
