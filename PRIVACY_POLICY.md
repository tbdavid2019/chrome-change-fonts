# Privacy Policy / 隱私政策

Last updated: 2026-12-20

## 繁體中文

### Font Changer 改字體 333 隱私政策

`Font Changer 改字體 333` 尊重您的隱私。本擴充套件的設計目的是讓使用者可以在瀏覽網站時套用自己選擇的字體，並盡量以最少資料運作。

### 1. 我們會收集哪些資料

本擴充套件不會蒐集、儲存或傳送您的個人身份資訊，例如姓名、電子郵件、電話、地址或付款資訊，也不會記錄您的瀏覽歷史或網頁內容。

本擴充套件只會在您的瀏覽器內儲存以下設定資料：

- 您選擇的字體名稱、字體識別碼（`selectedFontId`）、雲端字重偏好（`cloudFontWeight`）、字體模式（單一或分流）與介面語言偏好
- 您是否啟用全域字體替換功能
- 您主動透過「此網站不生效」勾選停用的網站主機名稱（以 `siteDisabled:<host>` 鍵儲存）
- 您主動為特定網站指定的專用字體設定（以 `siteFont:<host>` 鍵儲存）

上述設定會儲存在瀏覽器提供的 `chrome.storage.sync` 中，用來在不同裝置或同一瀏覽器設定檔中保留您的偏好設定。另於 `chrome.storage.local` 僅儲存更新說明頁的版本標記（`whatsNewPendingVersion`、`whatsNewSeenVersion`），以避免重複開啟。

**無痕（Incognito）模式原則**：在無痕視窗中，本擴充套件僅會唯讀讀取既有設定，絕不會寫入 `chrome.storage.sync` 或 `chrome.storage.local`（包含語言切換與全域設定）。在無痕視窗內切換「此網站不生效」或單站字體僅會保存在記憶體層的 `chrome.storage.session`（以分頁 ID 隔離，休眠不遺失、關閉分頁或瀏覽器即清除，絕不寫入硬碟）。若您全域啟用了 Google Fonts 雲端字體，瀏覽器仍會在無痕網頁按需向 `fonts.googleapis.com` / `fonts.gstatic.com` 請求該字體樣式（附帶 `referrerpolicy="no-referrer"`）；若欲完全避免外部字體請求，請改選「本機字體」。

### 2. 權限用途說明

本擴充套件使用以下最小必要權限：

- `fontSettings`
  用於讀取您系統中可用的字體清單，讓您可以在 popup 中選擇字體。
- `storage`
  用於在 `chrome.storage.sync` 儲存與同步您的字體設定、啟用狀態及已勾選排除的網站主機名稱。
- `activeTab`
  用於讀取目前作用中分頁的網址主機名稱並套用或停用字體樣式。
- `scripting`
  用於在擴充套件安裝或剛從彈窗啟用時，針對已開啟且允許腳本執行的分頁動態注入字體替換腳本，無須重新整理整個瀏覽器即可生效。

### 3. 我們如何使用資料

本擴充套件只將上述資料用於以下目的：

- 顯示可選擇的系統字體
- 套用您選擇的字體到目前網頁
- 保留您的設定，避免每次重新選擇

### 4. 資料傳輸與第三方服務

本擴充套件不會將您的資料傳送到開發者伺服器，也不會出售、出租或分享您的資料給第三方。

本擴充套件不使用分析工具、不使用廣告追蹤、不建立使用者行為檔案。

**雲端字體（Google Fonts）按需載入說明**：本擴充套件預設使用您裝置本機的系統字體，在此情況下不會產生任何外部網路請求。僅當您主動在字體清單中選擇「雲端字體（Google Fonts）」選項時，瀏覽器才會依需求向 Google Fonts CDN（`fonts.googleapis.com` 與 `fonts.gstatic.com`）請求該字體的 CSS 與字型檔案（並強制設定 `referrerpolicy="no-referrer"`，避免傳送您目前瀏覽的網頁網址）。Google 伺服器可能會依標準 HTTP 請求處理您的連線 IP 與瀏覽器標頭。

### 5. 網頁內容存取說明

本擴充套件會在您開啟的網頁中注入樣式，以改變頁面文字顯示使用的字體。這項操作只發生在您的本地瀏覽器中，目的是修改顯示效果，不會將網頁內容上傳或傳送到外部服務。

### 6. 資料安全

本擴充套件不維護外部資料庫，也不在開發者端保存任何使用者資料。所有設定僅依賴瀏覽器提供的儲存機制。

### 7. 兒童隱私

本擴充套件並非以兒童為目標對象，也不會刻意蒐集兒童的個人資料。

### 8. 政策更新

若本隱私政策未來有變更，我們會在本檔案中更新內容與日期。

### 9. 聯絡方式

若您對本隱私政策有任何疑問，請透過本專案的 GitHub repository 與開發者聯絡。

## English

### Privacy Policy for Font Changer 改字體 333

`Font Changer 改字體 333` respects your privacy. This extension is designed to let users apply their preferred fonts while browsing websites, and it operates using the minimum data required.

### 1. Information We Collect

This extension does not collect, store, or transmit personally identifiable information such as your name, email address, phone number, home address, or payment details, nor does it track your browsing history or page contents.

The extension stores only the following preference data within your browser:

- Your selected font names, font identifiers (`selectedFontId`), cloud font weight preference (`cloudFontWeight`), font mode (single or CJK/Latin split), and interface language preference
- Whether global font replacement is enabled
- Hostnames of websites you explicitly exclude via "Disable on this site" (stored as `siteDisabled:<host>` keys)
- Per-site custom font preferences you explicitly configure for specific hostnames (stored as `siteFont:<host>` keys)

These preferences are stored in `chrome.storage.sync` so your settings and site exclusions persist across synced profiles. In addition, `chrome.storage.local` stores only update-guide version markers (`whatsNewPendingVersion`, `whatsNewSeenVersion`) so the What's New page does not open repeatedly.

**Incognito Privacy Guarantee**: In Incognito windows, the extension performs only read-only reads of existing preferences and never writes any setting, language change, or site exclusion to `chrome.storage.sync` or `chrome.storage.local`. Per-tab overrides ("Disable on this site" or per-site fonts) are stored strictly in volatile memory via `chrome.storage.session` (cleared when the tab or browser closes, never written to disk). Note that if a Cloud Google Font is globally active, the browser will still issue on-demand requests (`referrerpolicy="no-referrer"`) to `fonts.googleapis.com` / `fonts.gstatic.com` unless you select a local system font.

### 2. Why the Extension Requests Permissions

This extension requests only the minimum required permissions:

- `fontSettings`
  Used to read the list of fonts available on your system so you can choose one in the popup.
- `storage`
  Used to store and sync your selected fonts, enabled state, and explicit per-site exclusions.
- `activeTab`
  Used to inspect the current active tab's site host and apply or pause your selected font styles on that tab.
- `scripting`
  Used to inject the extension's styling scripts into already-open, scriptable tabs when you enable font replacement from the popup, so changes take effect without reloading every tab.

### 3. How We Use the Information

The extension uses this information only to:

- Show the available system fonts
- Apply your selected font to the current webpage
- Preserve your preference so you do not need to set it again each time

### 4. Data Sharing and Third-Party Services

This extension does not send your data to developer-operated servers and does not sell, rent, or share your data with third parties.

This extension does not use analytics, advertising trackers, or profiling tools.

**Optional On-Demand Cloud Fonts (Google Fonts)**: By default, and whenever you choose a local system font, this extension makes zero external network requests. Only when you explicitly select a font from the "Cloud Fonts (Google Fonts)" section will your browser load the corresponding stylesheet and font files on demand from Google Fonts CDN (`fonts.googleapis.com` and `fonts.gstatic.com`) with `referrerpolicy="no-referrer"` (so the URL of the page you are visiting is not sent as a Referer). Standard HTTP request metadata such as your IP address and User-Agent is handled by Google Fonts when loading those cloud font assets.

### 5. Webpage Access

This extension injects style rules into webpages you open in order to change the font used for visible text. This process happens locally in your browser for display purposes only. Webpage content is not uploaded or transmitted to external services.

### 6. Data Security

This extension does not maintain an external database and does not store user data on developer-controlled systems. Preferences rely only on browser-provided storage.

### 7. Children's Privacy

This extension is not directed to children and does not knowingly collect personal information from children.

### 8. Changes to This Policy

If this privacy policy is updated in the future, the revised content and date will be updated in this file.

### 9. Contact

If you have any questions about this privacy policy, please contact the developer through this project's GitHub repository.
