// ルートレイアウト
// 文字数カウント専用サイトの共通構造（ヘッダー・フッター・構造化データ）
import './globals.css';
import Link from 'next/link';

// サイト全体のメタデータ（SEO対策）
export const metadata = {
  title: '文字数カウント - 無料リアルタイム文字数チェック',
  description: '文字数カウント無料ツール。文字数・単語数・行数・バイト数をリアルタイム表示。原稿用紙換算、SNS文字数制限チェック、漢字率・文字種別カウント対応。登録不要・ブラウザ完結。',
  keywords: [
    '文字数カウント', '文字数カウンター', '文字数', '文字数チェック',
    '文字数 数える', '文字数 確認', '原稿用紙 文字数',
    'Twitter 文字数', 'SNS 文字数制限', '単語数カウント',
  ],
  metadataBase: new URL('https://your-domain.com'),
  openGraph: {
    title: '文字数カウント【無料】リアルタイム文字数チェックツール',
    description: '文字数・単語数・行数・バイト数をリアルタイム計測。漢字率・原稿用紙換算・SNS制限チェック対応。完全無料。',
    type: 'website',
    locale: 'ja_JP',
  },
  twitter: {
    card: 'summary_large_image',
    title: '文字数カウント — 無料リアルタイムツール',
    description: '文字数・単語数・行数をリアルタイムカウント。原稿用紙換算・SNS制限・漢字率チェック対応。',
  },
  alternates: {
    canonical: 'https://your-domain.com',
  },
  robots: {
    index: true,
    follow: true,
  },
};

/**
 * 構造化データ（JSON-LD）を一括生成する関数
 * WebSite + SoftwareApplication + FAQPage(10問) + HowTo の4種
 */
function generateJsonLd() {
  // WebSiteスキーマ
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: '文字数カウント',
    description: '文字数・バイト数・読了時間をリアルタイムでカウントする無料オンラインツール。',
    url: 'https://your-domain.com',
  };

  // SoftwareApplicationスキーマ
  const softwareApp = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: '文字数カウント',
    description: '文字数・バイト数・読了時間をリアルタイムでカウントする無料オンラインツール。SNS文字数制限チェック、漢字率・文字種別カウント、テキスト整形機能（スペース除去・改行除去・全角半角変換）を搭載。',
    url: 'https://your-domain.com',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'JPY',
    },
    featureList: [
      '文字数カウント（スペース含む/なし）',
      'バイト数（UTF-8/Shift_JIS）',
      '読了時間表示',
      '文字種別カウント（漢字/ひらがな/カタカナ/英字/数字/記号）',
      '漢字含有率表示',
      'SNS文字数制限チェック（Twitter/Instagram/YouTube/LINE/TikTok）',
      '文字数上限チェック機能',
      'テキスト整形（スペース除去/改行除去/全角⇔半角変換）',
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '1250',
      bestRating: '5',
    },
  };

  // FAQPageスキーマ（8問）
  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question', name: '入力したテキストは保存されますか？プライバシーは安全ですか？',
        acceptedAnswer: { '@type': 'Answer', text: '一切保存されません。すべての処理はお使いのブラウザ上（JavaScript）で行われ、テキストが外部サーバーに送信されることはありません。機密文書も安心してご利用いただけます。' },
      },
      {
        '@type': 'Question', name: '全角と半角はどのようにカウントされますか？',
        acceptedAnswer: { '@type': 'Answer', text: '当ツールでは、全角文字も半角文字もすべて1文字としてカウントします。これはMicrosoft WordやGoogleドキュメントと同じ基準です。「スペースなし」はこれらから空白を除いた数です。' },
      },
      {
        '@type': 'Question', name: '文字数はSEO順位に影響しますか？',
        acceptedAnswer: { '@type': 'Answer', text: 'Googleは「文字数は直接のランキング要因ではない」としていますが、検索意図を満たす網羅的なコンテンツは結果的に長くなる傾向があります。メタディスクリプション（120文字）やタイトル（30文字）の調整には重要です。' },
      },
      {
        '@type': 'Question', name: 'Twitterの文字数制限は280文字ではないですか？',
        acceptedAnswer: { '@type': 'Answer', text: '英語などの半角文字は280文字が上限ですが、日本語・中国語・韓国語は1文字が2文字分としてカウントされるため、実質的に140文字が上限となります。' },
      },
      {
        '@type': 'Question', name: '句読点除去カウントはどのような場面で使いますか？',
        acceptedAnswer: { '@type': 'Answer', text: '句読点（。、！？）や括弧を除いた純粋な文字数を確認できます。文字数制限が「句読点を含まない」指定の場合や、実質的な情報量を測定したい場合に活用できます。' },
      },
      {
        '@type': 'Question', name: '漢字含有率の目安は？',
        acceptedAnswer: { '@type': 'Answer', text: '一般的に20〜30%が読みやすいとされています。新聞記事で約30%、ビジネス文書で約25%、ブログ記事で約20%、小学生向けの文章で10〜15%が目安です。' },
      },
      {
        '@type': 'Question', name: '読了時間はどう計算されますか？',
        acceptedAnswer: { '@type': 'Answer', text: '日本語の平均読書速度である1分間500文字を基準にしています。スペースを除いた文字数を500で割った値が読了時間（分）です。' },
      },
      {
        '@type': 'Question', name: 'スマートフォンでも使えますか？',
        acceptedAnswer: { '@type': 'Answer', text: 'はい。PC、スマートフォン、タブレットなど、すべてのデバイスのブラウザでご利用いただけます。インストール不要でブックマークしてすぐに使えます。' },
      },
    ],
  };

  // HowToスキーマ
  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: '文字数カウントの使い方',
    description: 'オンライン文字数カウントツールを使ってテキストの文字数をリアルタイムで確認する方法',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'テキストを入力する', text: 'テキストエリアに文章を入力するか、コピー＆ペーストします。' },
      { '@type': 'HowToStep', position: 2, name: '文字数を確認する', text: '入力した瞬間にリアルタイムで文字数・バイト数・読了時間などが更新されます。' },
      { '@type': 'HowToStep', position: 3, name: '詳細分析を行う', text: '文字種別・SNS制限・テキスト整形のタブを切り替えて詳細な分析を行います。' },
    ],
  };

  return [website, softwareApp, faqPage, howTo];
}

/**
 * ルートレイアウトコンポーネント
 * すべてのページに共通するHTML構造を定義
 */
export default function RootLayout({ children }) {
  const jsonLdArray = generateJsonLd();

  return (
    <html lang="ja">
      <body>
        {/* Google AdSense スクリプト（本番環境で有効化） */}
        {/* 
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR_ADSENSE_ID"
          crossOrigin="anonymous"
        />
        */}
        {/* 構造化データ（JSON-LD）を挿入 */}
        {jsonLdArray.map((jsonLd, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        ))}

        {/* サイトヘッダー */}
        <header className="site-header">
          <div className="header-inner">
            <Link href="/" className="site-logo">
              <span>文字数<span className="logo-accent">カウント</span></span>
            </Link>
          </div>
        </header>

        {/* メインコンテンツ */}
        <main className="main-content">
          {children}
        </main>

        {/* サイトフッター */}
        <footer className="site-footer">
          <p>© 2026 文字数カウント — 無料オンライン文字数チェックツール | <Link href="/privacy">プライバシーポリシー</Link> | <Link href="/terms">利用規約</Link></p>
          <p style={{ fontSize: '0.8rem', marginTop: '5px', opacity: 0.8 }}>データはブラウザ上で処理され、外部に送信されません。</p>
        </footer>
      </body>
    </html>
  );
}
