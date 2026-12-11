# 每日健康關懷 — GitHub Pages

## 部署
1. 解壓 ZIP，將所有檔案及 assets 資料夾放入 GitHub repository 根目錄（index.html 必須位於 Pages 指定目錄）。
2. Settings → Pages → Deploy from a branch → main / (root) → Save。
3. 開啟 Pages HTTPS 網址，用 Safari/Chrome 加入手機主畫面。
4. 喺 App「設定及備份」輸入原有私人 API_TOKEN，取得本人同意後啟用同步。YouTube Key 留喺 Apps Script Script Properties。

## 後端
沿用已部署嘅 Apps Script V3；網址已寫入 index.html。請勿把任何 Token、API Key、真實健康資料或備份上載到 GitHub。Google Sheet 保持私人。

## 測試
先以虛構紀錄測試：完成問答、5 秒內改揀、儲存確認、報告、雙向同步、另一部裝置讀取、教學影片、關閉網絡後重新開啟及恢復連線。確認前端顯示已同步及 Sheet 確實新增紀錄。測試資料由擁有人在 Sheet 管理。

## 限制
首次載入需要網絡；離線功能依賴瀏覽器 Service Worker 支援及儲存狀態。YouTube 及 Google 同步需要網絡，網站關閉後不保證背景同步。語音取決於裝置聲線。健康報告不代替醫療評估；不是緊急監察系統。WCAG 2.2 AA 為設計目標，非正式認證。

## V1.1 教學示範
正式 App → 設定及備份 → 開啟教學示範。可載入內置 30 日假資料，或上載 JSON 範本格式（records/events）。獨立 demo.html 只用記憶體，禁止網絡 API、唔讀寫正式健康資料，重新載入會清空。退出示範返回正式 App。請勿將假資料匯入正式還原功能。
主畫面圖示已更新為提供嘅原圖；舊捷徑可能需移除再加入。

## V1.2 Cantonese speech
Requires an installed Cantonese speech synthesis voice. No English fallback. Questions are spoken first, then answer labels without numeric prefixes. Test on the target phone; browser autoplay restrictions may require tapping Read aloud.

## V1.3
Clinical charts refreshed for live and demonstration modes: latest observations, clearer axes, distinct markers, tap-to-read values and expandable data tables. Dashed bridges between vital measurements up to seven days apart; no inferred values. No backend changes.


V1.4: responsive report cards, medication comparison, important-record detail disclosure; same data and API.
