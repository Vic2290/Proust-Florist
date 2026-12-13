# 小日花室 Petite Bloom｜虛構花店網站

期末專題：使用 HTML、CSS 和 Bootstrap 5 製作的響應式花店網站，並埋設 GA4 與 Microsoft Clarity 追蹤碼。

## 檔案結構
```
index.html      主頁面（單頁式）
css/style.css   自訂樣式（主色、字體、RWD 調整）
js/main.js      互動功能與事件追蹤
images/         圖片（目前是佔位插圖，請換成自己的照片）
```

## 作業要求對照
| 要求 | 做法 |
|---|---|
| 響應式設計 RWD | Bootstrap Grid（`col-12 col-md-6 col-lg-4`）＋ `@media` 手機版調整 |
| Bootstrap 應用 | Navbar、Card、Modal、Carousel、Form 驗證、Accordion、Ratio |
| GA / Clarity | `<head>` 內兩段追蹤碼；`track()` 函式送出自訂事件（點預訂、看商品、送出表單） |
| UI 與內容規劃 | 玫瑰粉＋葉綠配色、襯線標題字體；區塊依「認識品牌 → 看商品 → 預訂」動線安排 |

## 上線步驟
1. 把 `G-XXXXXXXXXX` 換成 GA4 評估 ID，把 `YOUR_CLARITY_ID` 換成 Clarity 專案 ID
2. 把 `images/` 裡的圖換成自己的照片（檔名一樣就不用改程式）
3. 上傳到 GitHub → Settings → Pages → 選 main 分支 → 取得網址
4. 用手機和電腦打開網站多點幾下，1～2 天後就能在 GA／Clarity 看到數據
