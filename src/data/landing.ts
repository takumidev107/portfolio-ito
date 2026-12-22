const chatworkId = 'pikachu107';

export const studio = {
  name: 'proworks',
  email: 'pikachu.business107@gmail.com',
  chatworkId,
  chatwork: `https://www.chatwork.com/${chatworkId}`,
  portrait: `${import.meta.env.DEV ? '' : '/proworks'}/landing/developer-character.webp`,
} as const;

// Editorial selection of development needs, not a numerical hiring ranking.
// Sources and business-content provenance are recorded in docs/landing-content.md.
export const developmentAreas = [
  { id: 'ai', title: '生成AIを、業務の力にしたい', english: 'AI & GENERATIVE AI', role: 'AIエンジニア', detail: 'RAG・AIエージェント・社内文書検索。現場で使えるAIを設計・実装します。', icon: 'spark' },
  { id: 'frontend', title: '使いやすいWeb体験をつくりたい', english: 'UI / FRONTEND', role: 'フロントエンドエンジニア', detail: 'React・Next.jsを中心に、伝わるUIと快適な操作体験をかたちにします。', icon: 'window' },
  { id: 'backend', title: '複雑な仕組みを、確かに動かしたい', english: 'API / BACKEND', role: 'バックエンドエンジニア', detail: '認証・業務ロジック・外部API連携まで。運用を見据えて設計します。', icon: 'server' },
  { id: 'mobile', title: 'スマートフォンで、もっと便利に', english: 'MOBILE APPLICATION', role: 'モバイルエンジニア', detail: 'iOS・Androidに向けたアプリのUI設計と、サービスにつながる開発。', icon: 'mobile' },
  { id: 'data', title: 'データを、次の意思決定へ', english: 'DATA ENGINEERING', role: 'データエンジニア', detail: 'データ収集・加工・連携・可視化を整え、判断に使える情報へつなぎます。', icon: 'data' },
  { id: 'cloud', title: '安定して育つ、クラウド基盤に', english: 'CLOUD / SRE', role: 'クラウド・SREエンジニア', detail: 'AWSなどの基盤構築、監視、CI/CD。サービスの安定性と改善速度を支えます。', icon: 'cloud' },
  { id: 'security', title: '安心して使える設計にしたい', english: 'SECURITY ENGINEERING', role: 'セキュリティエンジニア', detail: '認証・権限設計・データ保護。開発の初期段階から安全性を考えます。', icon: 'shield' },
  { id: 'quality', title: '品質を、継続して高めたい', english: 'QA / TEST AUTOMATION', role: 'QA・テスト自動化エンジニア', detail: 'テスト設計・E2E・自動検証。変更に強く、改善を続けられる仕組みへ。', icon: 'check' },
  { id: 'dx', title: '古い業務を、新しい仕組みへ', english: 'BUSINESS DX', role: '業務システムエンジニア', detail: '業務整理から既存システムの改修、自動化まで。小さな課題から着実に。', icon: 'workflow' },
  { id: 'architecture', title: '構想から、開発を伴走してほしい', english: 'ARCHITECTURE / TECH LEAD', role: 'ITアーキテクト・PM', detail: '要件定義・技術選定・進行整理。事業の目的と、実装をつなぎます。', icon: 'compass' },
] as const;

export const reasons = [
  { title: '型とテストで、品質を担保', text: 'TypeScriptによる型安全な実装と、PlaywrightでのE2Eテスト。レビューしやすく、引き継ぎやすいコードで納品します。', icon: 'check' },
  { title: '既存チームに、すぐ馴染む', text: 'Gitのブランチ運用・プルリクエスト・チケット管理に合わせて参画。既存コードの規約と設計を読み解いてから着手します。', icon: 'workflow' },
  { title: '表現力のある、フロントエンド', text: 'React・Three.js・WebGLによるインタラクションも、表示速度とアクセシビリティを両立。案件の差別化に貢献します。', icon: 'spark' },
  { title: '繁忙期の、頼れる開発リソース', text: 'スポットの実装支援から継続的な開発まで、案件の規模と期間に合わせて柔軟に参画。社内リソースの波を補います。', icon: 'server' },
  { title: '進捗が見える、確かな報連相', text: '着手前の確認事項の洗い出し、定期的な進捗共有、懸念点の早期報告。ディレクターの管理負担を軽くします。', icon: 'message' },
  { title: 'デザイン再現から、実装まで一貫', text: 'デザインデータの忠実なコーディングから、WordPress構築・API連携まで。工程ごとの分業調整を減らします。', icon: 'compass' },
] as const;

export const services = [
  {
    id: 'website', title: 'Webサイト・LP制作', english: 'WEB DESIGN & DEVELOPMENT', icon: 'window',
    headline: '魅力が伝わる。\n相談につながる。',
    text: '事業や商品の強みを、伝わる言葉とデザインに。訪れた人が迷わず問い合わせできるサイトを設計します。',
    audience: '事業の立ち上げや、新商品の告知に。今のサイトで魅力が伝わっていないと感じている方にも。',
    deliverables: ['コーポレート・サービスサイト', '商品・採用のランディングページ', 'スマートフォン対応・既存サイトの刷新'],
    consultation: '届けたい相手や、紹介したいサービスをお聞かせください。構成づくりから一緒に整理します。',
    tags: ['構成・デザイン', 'スマホ対応', '問い合わせ導線'], area: 'frontend',
  },
  {
    id: 'cms', title: 'WordPress・CMS構築', english: 'CONTENT MANAGEMENT', icon: 'code',
    headline: '更新のたびに、\n誰かを待たない。',
    text: 'お知らせも、実績も、自分で更新しやすく。日々の運用に合う管理画面で、情報を届けやすいサイトへ。',
    audience: '更新を外注する手間を減らしたい方、お知らせや制作実績を自分のタイミングで発信したい方に。',
    deliverables: ['WordPressのオリジナルテーマ制作', 'お知らせ・実績などの更新機能', '既存テーマの調整・CMSへの移行相談'],
    consultation: '更新したい内容と、現在のサイトをお知らせください。必要な操作や運用方法から設計します。',
    tags: ['WordPress', '更新機能', '管理画面の設計'], area: 'frontend',
  },
  {
    id: 'commerce', title: 'EC・オンラインストア', english: 'E-COMMERCE', icon: 'bag',
    headline: '商品の魅力を、\n買いやすさまで。',
    text: '商品の見せ方から、購入までの流れへ。ブランドらしさと日々の運営を考えたオンラインストアをつくります。',
    audience: 'ネット販売を始めたい方、商品ページや購入の流れを見直したい方に。既存ストアの一部改修もご相談ください。',
    deliverables: ['Shopifyなどを使ったストア構築', '商品ページ・購入導線のデザイン', '決済・在庫・外部サービスとの連携相談'],
    consultation: '販売する商品、商品数、現在の販売方法をお聞かせください。運営しやすい構成をご提案します。',
    tags: ['ストア構築', '商品ページ', '外部連携'], area: 'backend',
  },
  {
    id: 'ai', title: 'AI・業務自動化', english: 'AI & AUTOMATION', icon: 'spark',
    headline: '探す・まとめるを、\n仕組みに任せる。',
    text: '社内資料の検索、文章の下書き、データ整理。繰り返す作業を見直し、現場で使えるAI・自動化を小さく試します。',
    audience: '同じ入力や情報検索に時間がかかる方、AIを使いたいけれど何から始めるか迷っている方に。',
    deliverables: ['社内文書を参照する検索・回答機能', '文章作成・要約を支援するツール', 'データ転記・集計などの作業自動化'],
    consultation: '手間がかかっている作業を、ひとつ教えてください。扱う情報や確認方法を整理し、試作の範囲をご提案します。',
    tags: ['社内検索', '生成AI活用', '作業の自動化'], area: 'ai',
  },
  {
    id: 'systems', title: 'Webシステム・アプリ', english: 'SYSTEM & APPLICATION', icon: 'workflow',
    headline: 'その業務に合う、\n使いやすい仕組みを。',
    text: '予約・顧客管理から、新しいサービスの試作まで。使う人の流れに合わせて、必要な機能から開発します。',
    audience: '表計算や複数のツールでの管理に限界を感じている方、新しいサービスのアイデアを動く形で試したい方に。',
    deliverables: ['予約・顧客・案件の管理システム', '外部API・データベースとの連携', '新規サービスのプロトタイプ・MVP開発'],
    consultation: '現在の業務の流れや、実現したい体験をお聞かせください。優先する機能を整理して開発を進めます。',
    tags: ['予約・顧客管理', 'API連携', 'サービスの試作'], area: 'backend',
  },
  {
    id: 'maintenance', title: 'クラウド・保守改善', english: 'CLOUD & MAINTENANCE', icon: 'cloud',
    headline: 'つくったあとも、\n気軽に頼れる。',
    text: '表示崩れの修正、機能追加、運用環境の整備。公開後の「ここを直したい」に、必要な範囲から対応します。',
    audience: '既存サイトを少し直したい方、公開後の更新や運用について相談できる相手を探している方に。',
    deliverables: ['表示・操作の不具合調査と改修', 'ページ・機能の追加、表示速度の改善', 'クラウド環境・監視・公開手順の整備'],
    consultation: '対象のURLや困っていることをお知らせください。現在の環境を確認し、対応範囲と費用をご案内します。',
    tags: ['小さな改修', '機能追加', '運用環境の整備'], area: 'cloud',
  },
] as const;

export const faqs = [
  { question: '仕様がまだ決まっていなくても相談できますか？', answer: 'はい。「こんなことを実現したい」という段階からご相談いただけます。目的・現在の課題・ご予算やご希望の時期をうかがい、必要な機能や進め方を一緒に整理します。' },
  { question: 'オンラインでの打ち合わせは可能ですか？', answer: 'オンラインでのお打ち合わせに対応しています。初回のご連絡時に、ご都合のよい日時とご利用可能な方法をお知らせください。' },
  { question: 'デザインだけ、実装だけの依頼もできますか？', answer: '対応範囲を分けたご依頼もご相談いただけます。デザインデータからのコーディング、既存サイトの改修、WordPressのカスタマイズなど、必要な部分をお聞かせください。' },
  { question: '料金と納期は、どのように決まりますか？', answer: 'ページ数・必要な機能・素材の準備状況・確認工程などをもとに、作業範囲とスケジュールをご提案します。着手前にお見積り内容を確認し、追加のご要望はその都度ご相談します。' },
  { question: '「24時間でかたちに」とは、どういう意味ですか？', answer: '最初のデザイン案やプロトタイプを、できるかぎり早くお見せするという制作方針です。サイト全体や複雑なシステムの完成・公開を24時間以内に保証するものではなく、実際の対応日程はご相談内容に合わせて決定します。' },
  { question: '公開後の更新や保守も相談できますか？', answer: '更新作業・機能追加・表示速度の改善・運用保守などもご相談いただけます。必要な支援内容と期間を整理し、継続しやすい形をご提案します。' },
] as const;

export const featuredWorkIds = ['aonagi', 'driver-recruit', 'acne-care', 'yukishiro', 'clinic-reserve', 'mitsumate'] as const;
export { customerVoices, type CustomerVoice } from './customer-voices';
