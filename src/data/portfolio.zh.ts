import { PortfolioData } from '@/types';
import { portfolioEn as en } from './portfolio.en';

/**
 * 繁體中文版。公司名、技術名詞、URL、聯絡方式與技能名稱沿用英文版,
 * 只翻譯敘述性文字,避免兩份資料各自漂移。
 * 陣列依「與英文版相同的順序」對應(經歷、專案、技能、學歷)。
 */
/** Skill names that read better translated; the rest stay as in English. */
const zhSkillNames: Record<string, string> = {
  'Unit Testing': '單元測試',
  'Security Remediation': '資安修補',
};

export const portfolioZh: PortfolioData = {
  ...en,
  title: '資深軟體工程師',
  location: '新加坡',
  summary:
    '擁有 6 年以上經驗的軟體工程師，專注於以 TypeScript、Node.js、React 與 AWS 打造可擴展的網頁應用與雲端原生平台。從效能調校、監控到正式環境驗證，端到端負責高流量的無伺服器 API；並透過 monorepo 遷移、執行環境升級、資安修補與可重用的 CI/CD，帶動跨團隊的工程標準，同時建置 LLM 資料管線與 AI 輔助 PR 審查等自動化。',

  experiences: [
    {
      ...en.experiences[0],
      location: '新加坡',
      period: '2025 年 5 月 - 至今',
      role: '資深軟體工程師',
      achievements: [
        '負責並持續演進高流量的無伺服器內容傳遞 API（AWS Lambda、OpenSearch、TypeScript），建置可擴充的內容轉換層，將 CMS 資料轉成多種合作夥伴格式，並以正式環境資料驗證，補齊差異、提升輸出正確性。',
        '將程式碼重構為 pnpm monorepo 並抽出共用核心函式庫，移除重複邏輯，自動化測試增至約 1,000 個單元測試。',
        '針對正式環境 API 的延遲與逾時問題，優化搜尋查詢、加入快取與平行處理，並限制第三方呼叫；同時建立主動式監控與告警。',
        '打造新服務與內部工具：自助式報表 API、為 LLM 準備封存內容的資料管線、圖片浮水印管線，以及團隊各 repo 的自動化 PR 審查管線。',
        '主導 20 多個 repo 的資安修補，包含漏洞修復、憑證事件應變，以及升級至 Java 17 與 Node 24。',
        '以版本化、可重用的 GitHub Actions workflow 與 Terraform 基礎設施即程式碼，統一團隊 CI/CD，讓部署更快速、一致。',
      ],
    },
    {
      ...en.experiences[1],
      location: '新加坡',
      period: '2024 年 10 月 - 2025 年 5 月',
      role: '軟體工程師（約聘）',
      achievements: [
        '使用 Python 與 GitHub Actions 為企業視覺化平台建置並自動化 CI/CD 管線，降低手動部署的工作量與營運風險。',
        '透過開發 REST API 自動化腳本，主導企業應用程式的遷移與整合，簡化全組織的 Tableau 工作簿作業。',
        '為關鍵企業系統（MS SQL、Oracle）提供 Level 3 應用支援，確保高可用性，並進行使用者教育訓練以促進系統導入。',
      ],
    },
    {
      ...en.experiences[2],
      location: '新加坡',
      period: '2022 年 5 月 - 2024 年 7 月',
      role: '資深軟體工程師（全端）',
      achievements: [
        '使用 Next.js 與 GraphQL 在 AWS 上開發可擴展功能，並與行銷團隊合作改版核心首頁，UI/UX、SEO 與 Core Web Vitals 分數提升 30%。',
        '以 Python Flask 開發多執行緒圖片處理伺服器，處理時間縮短 30%，並在高流量下最佳化 CPU 使用率。',
        '將 NX monorepo 導入開發流程，並自動化手動部署程序，縮短發版週期。',
        '整合分析工具（GA、GTM、Adobe Analytics、Meta Pixel），支援以數據為依據的產品決策。',
        '指導工程實習生，協助其技術成長與融入團隊。',
      ],
    },
    {
      ...en.experiences[3],
      location: '台灣',
      period: '2020 年 11 月 - 2022 年 3 月',
      role: '軟體工程師',
      achievements: [
        '主導醫療照護平台的端到端產品開發，以 Node.js 與 PostgreSQL 設計可擴展的 RESTful API，支撐業務成長。',
        '整合 Stripe、支付寶（AliPay）等全球金流，建置安全的付款基礎架構，採靜態資料加密、參數化查詢與輸入淨化，防範 SQL injection 與 XSS。',
        '在 AWS 上導入自動化 CI/CD 管線（CircleCI、Bitbucket），手動部署錯誤減少 80%，並加快發版節奏。',
        '與 UX 設計師緊密合作，使用 React.js 與 TypeScript 交付以使用者為中心且具無障礙性的介面。',
      ],
    },
  ],

  projects: [
    {
      ...en.projects[0],
      title: 'Serverless 電商平台（接案）',
      description: '為台灣一家炸雞餐飲連鎖打造的無伺服器訂購與門市管理平台。',
      achievements: [
        '使用 AWS Amplify、Lambda 與 DynamoDB 打造完整的無伺服器電商平台，支援可擴展的零售營運。',
        '以 AWS Cognito 實作安全驗證與角色權限控管（RBAC），用於訂單管理與庫存控制。',
        '透過 S3 與 CloudFront 部署響應式前端，在尖峰流量下仍維持低延遲與穩定效能。',
        '負責完整交付流程，將業務需求轉化為技術方案，讓客戶的零售作業數位化。',
      ],
    },
    {
      ...en.projects[1],
      title: '邊緣運算股票監控系統',
      description: '建構於 Cloudflare Workers 的無伺服器金融資料平台，用於即時股票分析與追蹤。',
      achievements: [
        '設計無伺服器資料管線，透過 GitHub Actions 自動將每日股票資料匯入 Cloudflare D1（SQL）。',
        '以 Cloudflare KV 實作低延遲快取層，服務常用的市場指標。',
        '整合 Hugging Face Inference API，直接在邊緣端提供即時價格趨勢洞察。',
      ],
    },
    {
      ...en.projects[2],
      title: '手沖咖啡計時器',
      description: '為精品咖啡愛好者設計的極簡、講求精準的沖煮工具。',
      achievements: [
        '使用 Next.js 與 TypeScript 設計高效能、行動優先的網頁工具，並透過 Cloudflare 在邊緣端優化載入速度。',
        '實作精準計時邏輯與互動式 UI 元件，引導使用者完成複雜的沖煮配方。',
        '保持介面精簡、載入快速，方便沖煮時實際使用。',
      ],
    },
  ],

  skills: [
    ...en.skills.slice(0, 4).map((skill, i) => ({
      ...skill,
      category: ['前端', '後端', '雲端與 DevOps', '資料庫'][i],
      items: skill.items.map((item) => ({ ...item, name: zhSkillNames[item.name] ?? item.name })),
    })),
    {
      category: 'AI 與自動化',
      items: [{ name: 'LLM 資料管線' }, { name: 'AI 輔助 PR 審查' }],
    },
  ],

  education: [
    { ...en.education[0], institution: '國立交通大學', degree: '資訊科學碩士' },
    { ...en.education[1], institution: '國立臺灣師範大學', degree: '數學學士' },
  ],
};
