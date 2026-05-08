export type WorkStyle = "リモート" | "常駐" | "ハイブリッド";

export interface Project {
  id: string;
  title: string;
  client: string;
  description: string;
  skills: string[];
  monthlyFee: { min: number; max: number };
  workStyle: WorkStyle;
  duration: string;
  startDate: string;
  location: string;
  postedAt: string;
  isNew: boolean;
  isFeatured: boolean;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "大手製造業向け AIを活用した生産ラインの品質検査自動化コンサルティング",
    client: "製造業",
    description:
      "国内大手製造業クライアントの生産ラインに、コンピュータビジョンと機械学習を活用した品質検査システムを導入するプロジェクトです。現行の目視検査工程をAIに置き換え、不良品検出精度の向上と人件費削減を実現します。業務要件の整理からPoC設計・実装、運用体制の構築まで一気通貫で担当いただきます。",
    skills: ["LLM", "Python", "コンピュータビジョン", "業務設計", "MLOps"],
    monthlyFee: { min: 100, max: 140 },
    workStyle: "ハイブリッド",
    duration: "6ヶ月〜",
    startDate: "即日〜",
    location: "愛知県/リモート可",
    postedAt: "2026-05-06",
    isNew: true,
    isFeatured: true,
  },
  {
    id: "2",
    title: "金融機関向け LLMを用いた契約書レビュー業務効率化システム構築",
    client: "金融業",
    description:
      "メガバンク系グループ会社における契約書レビュープロセスのAI化プロジェクトです。GPT-4やClaude等のLLMを活用し、法務担当者が行う契約書の確認・リスク抽出業務を大幅に削減します。ファインチューニング方針の策定、RAGアーキテクチャ設計、セキュリティ要件への対応まで含みます。",
    skills: ["LLM", "RAG", "Python", "Azure OpenAI", "法務知識"],
    monthlyFee: { min: 120, max: 160 },
    workStyle: "ハイブリッド",
    duration: "4ヶ月〜",
    startDate: "2026年6月〜",
    location: "東京都/週2リモート",
    postedAt: "2026-05-05",
    isNew: true,
    isFeatured: true,
  },
  {
    id: "3",
    title: "EC事業者向け 生成AIを活用した商品説明文・広告コピー自動生成基盤の設計",
    client: "小売・EC業",
    description:
      "国内大手ECプラットフォーム運営企業において、SKU数十万点の商品説明文を自動生成するシステムの設計・実装を担当します。マーケターや編集担当者の作業工数を削減しつつ、ブランドトーンを維持したコピー生成を実現します。プロンプトエンジニアリング設計からCI/CDパイプライン構築まで対応できる方を求めています。",
    skills: ["LLM", "プロンプトエンジニアリング", "Python", "AWS", "業務設計"],
    monthlyFee: { min: 90, max: 120 },
    workStyle: "リモート",
    duration: "3ヶ月〜",
    startDate: "即日〜",
    location: "東京都/フルリモート",
    postedAt: "2026-05-04",
    isNew: true,
    isFeatured: false,
  },
  {
    id: "4",
    title: "総合病院向け 医療スタッフの業務負荷軽減を目的としたAIアシスタント導入支援",
    client: "医療・ヘルスケア業",
    description:
      "関東圏の総合病院において、看護師・医師の記録業務や申し送り作業をAIで支援するシステムの要件定義・ベンダー選定・導入PMを担います。電子カルテシステムとの連携設計、個人情報保護・医療情報セキュリティへの対応も含みます。医療DXの推進経験がある方を優先します。",
    skills: ["LLM", "業務設計", "プロジェクトマネジメント", "医療IT", "セキュリティ"],
    monthlyFee: { min: 110, max: 150 },
    workStyle: "ハイブリッド",
    duration: "6ヶ月〜",
    startDate: "2026年7月〜",
    location: "東京都・神奈川県/週3常駐",
    postedAt: "2026-05-03",
    isNew: false,
    isFeatured: true,
  },
  {
    id: "5",
    title: "人材紹介会社向け 求人票自動生成・マッチング精度向上AIの導入コンサル",
    client: "人材・HR業",
    description:
      "人材紹介・求人広告事業者のバックオフィス業務効率化プロジェクトです。担当者へのヒアリング内容から求人票を自動生成するLLMシステムの設計と、候補者-求人マッチングアルゴリズムの精度改善コンサルティングを担当します。HRTechの事業理解がある方を歓迎します。",
    skills: ["LLM", "Python", "機械学習", "業務設計", "データ分析"],
    monthlyFee: { min: 85, max: 110 },
    workStyle: "リモート",
    duration: "3ヶ月〜",
    startDate: "即日〜",
    location: "東京都/フルリモート",
    postedAt: "2026-05-02",
    isNew: false,
    isFeatured: false,
  },
  {
    id: "6",
    title: "物流企業向け 配送ルート最適化・需要予測AIシステムの要件定義・設計支援",
    client: "物流・運輸業",
    description:
      "大手物流会社のオペレーション改革プロジェクトの一環として、配送ルート最適化エンジンと短期需要予測モデルの構築を支援します。現場ヒアリングに基づく要件定義から、データサイエンティストチームへの技術的指導、ステークホルダーへの報告まで幅広く担当します。",
    skills: ["Python", "最適化アルゴリズム", "機械学習", "データ分析", "業務設計"],
    monthlyFee: { min: 95, max: 130 },
    workStyle: "ハイブリッド",
    duration: "4ヶ月〜",
    startDate: "2026年6月〜",
    location: "大阪府/週2リモート",
    postedAt: "2026-04-30",
    isNew: false,
    isFeatured: false,
  },
  {
    id: "7",
    title: "地方銀行向け AIチャットボットを活用した窓口業務・問い合わせ対応の自動化",
    client: "金融業",
    description:
      "地方銀行のコンタクトセンター・窓口業務をAIチャットボットで代替・補助するプロジェクトです。Voicebot/Chatbotの要件定義、LLMによるFAQ自動応答システムの設計、既存CRMとの統合を担当します。金融規制・コンプライアンス対応の知見がある方を優先します。",
    skills: ["LLM", "Chatbot開発", "Python", "業務設計", "金融規制"],
    monthlyFee: { min: 90, max: 120 },
    workStyle: "常駐",
    duration: "5ヶ月〜",
    startDate: "2026年7月〜",
    location: "福岡県/基本常駐",
    postedAt: "2026-04-28",
    isNew: false,
    isFeatured: false,
  },
  {
    id: "8",
    title: "大手小売チェーン向け 店舗在庫最適化・発注自動化AIの導入プロジェクトマネジメント",
    client: "小売・EC業",
    description:
      "全国500店舗以上を展開する小売チェーンにおいて、需要予測モデルを活用した自動発注システムの導入PMを担います。ベンダーコントロール、スケジュール管理、店舗スタッフへのトレーニング計画策定など、プロジェクト全体の推進役を担当します。AIプロジェクトのPM経験が必須です。",
    skills: ["プロジェクトマネジメント", "機械学習", "業務設計", "ステークホルダー管理", "小売業務知識"],
    monthlyFee: { min: 100, max: 135 },
    workStyle: "ハイブリッド",
    duration: "8ヶ月〜",
    startDate: "即日〜",
    location: "東京都/週3リモート",
    postedAt: "2026-04-25",
    isNew: false,
    isFeatured: true,
  },
  {
    id: "9",
    title: "SaaS企業向け カスタマーサクセス業務へのAI活用・チャーン予測モデル構築",
    client: "IT・SaaS業",
    description:
      "BtoB SaaS企業のカスタマーサクセス部門において、解約リスク（チャーン）予測モデルの設計・実装と、CSチームの対応業務をAIで支援するツール開発を担当します。顧客行動データの分析基盤整備から始め、予測モデルの精度改善、業務フローへの組み込みまで一括して対応できる方を求めています。",
    skills: ["機械学習", "Python", "データ分析", "SQL", "業務設計"],
    monthlyFee: { min: 80, max: 110 },
    workStyle: "リモート",
    duration: "3ヶ月〜",
    startDate: "即日〜",
    location: "東京都/フルリモート",
    postedAt: "2026-04-22",
    isNew: false,
    isFeatured: false,
  },
  {
    id: "10",
    title: "官公庁・自治体向け 行政手続き文書処理のAI化・デジタル化推進コンサルティング",
    client: "官公庁・自治体",
    description:
      "DX推進を進める地方自治体において、紙ベースの行政手続き文書をOCR・LLMで自動処理するシステムの導入支援を行います。政府ガイドラインへの準拠、個人情報管理体制の整備、職員向けトレーニングプログラムの設計も含みます。公共セクターのDX推進経験を有する方を優先します。",
    skills: ["LLM", "OCR", "業務設計", "プロジェクトマネジメント", "行政DX"],
    monthlyFee: { min: 95, max: 125 },
    workStyle: "ハイブリッド",
    duration: "6ヶ月〜",
    startDate: "2026年6月〜",
    location: "東京都・埼玉県/週2〜3常駐",
    postedAt: "2026-04-20",
    isNew: false,
    isFeatured: false,
  },
];

export const getProjectById = (id: string): Project | undefined =>
  projects.find((p) => p.id === id);

export const getFeaturedProjects = (): Project[] =>
  projects.filter((p) => p.isFeatured);

export const getNewProjects = (): Project[] =>
  projects.filter((p) => p.isNew);
