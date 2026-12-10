# 三軍總醫院心臟內科衛教網站

目前包含兩個衛教主題：

| 主題 | 網址 |
|---|---|
| 衛教首頁（根目錄 `index.html`） | <https://randy-zhan.github.io/tsgh-cv-education/> |
| 認識法布瑞氏症（`fabry/`） | <https://randy-zhan.github.io/tsgh-cv-education/fabry/> |
| 認識心房顫動（`af/`） | <https://randy-zhan.github.io/tsgh-cv-education/af/> |

法布瑞氏症網站給**病人與家屬**，特別著重台灣最常見的**心臟型**（IVS4+919G>A）；心房顫動網站給一般民眾，共四篇文章。

> 本網站內容僅供衛教參考，不能取代醫師的診斷與治療。

Copyright © 2026｜本網站由 BKZ 製作，三軍總醫院心臟內科版權所有

## 頁面

### 法布瑞氏症（`fabry/` 資料夾）

| 檔案 | 內容 |
|---|---|
| `fabry/index.html` | 首頁、三個重點、關鍵數據、各頁導覽 |
| `fabry/about.html` | 病因、疾病發展流程、典型與非典型 |
| `fabry/cardiac.html` | **心臟型法布瑞氏症**：盛行率與心肌病變數據圖表、心臟變化時間軸、警訊、誰該檢查、心臟檢查、治療追蹤、資料來源 |
| `fabry/symptoms.html` | 各器官症狀、成人與兒童表現、何時應懷疑、**症狀自我檢核表** |
| `fabry/genetics.html` | X 染色體性聯遺傳、**互動遺傳圖解**、女性檢查、家族檢查 |
| `fabry/diagnosis-treatment.html` | 如何發現、器官評估、確認檢查、酵素替代療法、口服藥物、追蹤 |
| `fabry/daily-life.html` | 保護心臟、疼痛誘因、防中暑、飲食、上學、心理支持、回診準備 |
| `fabry/faq.html` | 常見問答（可摺疊） |
| `fabry/resources.html` | 三軍總醫院心臟內科聯絡方式、國內資源、免責聲明 |

### 心房顫動衛教（`af/` 資料夾）

| 檔案 | 內容 |
|---|---|
| `af/index.html` | 心房顫動首頁：關鍵數據、四篇文章導覽、何時就醫 |
| `af/what.html` | 第一篇：心房顫動是什麼、流行病學、中風風險、CHA₂DS₂-VASc 與 AI 心電圖年齡 |
| `af/screening.html` | 第二篇：篩檢工具比較、智慧手錶警示、三總 AI 心電圖研究 |
| `af/treatment.html` | 第三篇：抗凝血劑、速率／節律控制、導管消融、左心耳封堵術 |
| `af/pfa-ice.html` | 第四篇：脈衝電場燒灼術（PFA）、心臟內超音波（ICE）、術前術後 |

- 沿用 `assets/css/style.css` 與標誌，另有 `af/af.css`（圖片、手機版表格卡片、目錄）與 `af/af.js`（點圖放大）。
- 圖片在 `af/img/`，每張有 800 與 1400 像素寬兩種 WebP。
- 這一區的頁首、導覽列與頁尾也是每頁一份（5 個頁面）。

## 技術

- 純 HTML / CSS / 原生 JavaScript，**不需要任何建置工具**
- `assets/css/style.css`：全站樣式（支援深色模式、手機版、列印）
- `assets/js/main.js`：手機選單、FAQ 全部展開、圖表提示框
- `assets/js/checklist.js`：症狀自我檢核表（只在瀏覽器內計算，不儲存資料）
- `assets/js/genetics.js`：遺傳圖解
- `assets/img/`：三軍總醫院與心臟內科標誌、網站圖示

## 本機預覽

```bash
python3 -m http.server 8000
```

然後開啟 <http://localhost:8000>。

## 修改內容

- 直接編輯對應的 `.html` 檔即可。
- **頁首、導覽列與頁尾在每一頁都有一份**，修改時請同步更新 `fabry/` 的全部 9 個頁面。
- 心臟型頁面的數據都有標註資料來源（頁面最下方），更新數據時請一併更新來源。

## 部署到 GitHub Pages

1. 到 GitHub repo → **Settings → Pages**。
2. Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)`，按 Save。
3. 約一分鐘後即可在 `https://<帳號>.github.io/tsgh-cv-education/` 瀏覽（法布瑞氏症在 `/fabry/`，心房顫動在 `/af/`）。
