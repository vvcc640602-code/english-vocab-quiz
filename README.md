# 國中英語課綱 2000 字線上測驗

這是一個可發布到 GitHub Pages 的靜態網頁測驗。學生開啟網站後可作答 100 題，交卷後自動計分，並可把成績送到 Google Sheets。

## 網頁檔案

- `index.html`：測驗首頁
- `styles.css`：畫面樣式
- `app.js`：抽題、計時、計分、朗讀、成績送出
- `vocab-data.js`：測驗題庫
- `config.js`：Google Sheets Web App 網址設定
- `apps-script.gs`：貼到 Google Sheets Apps Script 的成績接收程式
- `Google-Sheets-設定說明.md`：Google Sheets 串接步驟

## 發布到 GitHub Pages

1. 在 GitHub 建立新的 repository。
2. 上傳本資料夾中的檔案。
3. 到 repository 的 `Settings` > `Pages`。
4. Source 選 `Deploy from a branch`。
5. Branch 選 `main`，資料夾選 `/root`。
6. 儲存後等待 GitHub 產生網址。

網址通常會像這樣：

```text
https://你的帳號.github.io/english-vocab-quiz/
```

## Google Sheets 設定

先依照 `Google-Sheets-設定說明.md` 建立 Apps Script Web App，取得以 `/exec` 結尾的網址。

接著打開 `config.js`，把網址填入：

```js
window.QUIZ_CONFIG = {
  sheetEndpoint: "https://script.google.com/macros/s/你的部署網址/exec"
};
```

填好後再上傳或更新到 GitHub。學生交卷時，成績就會寫入你的 Google 試算表。

## 本機測試

直接開啟 `index.html` 即可測試。若尚未設定 `config.js`，成績仍會保存在目前瀏覽器的本機紀錄中，也可以匯出 CSV。

## 目前測驗規則

- 選擇題 60 題：30 題中翻英、30 題英翻中
- 填充題 40 題：看中文寫英文
- 每題 1 分，滿分 100 分
- 限時 20 分鐘，到時自動交卷
- 填充題大小寫必須完全正確，大小寫寫錯不計分
- 題庫已改用 `2000單.docx` 匯入，包含英文與中文解釋；目前可出題題庫為 1969 筆不重複項目
