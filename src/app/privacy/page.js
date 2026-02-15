export const metadata = {
    title: 'プライバシーポリシー | 文字数カウント',
    description: '文字数カウントツールのプライバシーポリシー。個人情報の取り扱い、Cookieの使用、免責事項について説明します。',
};

export default function PrivacyPage() {
    return (
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: 'var(--space-lg) var(--space-md)' }}>
            <h1>プライバシーポリシー</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>最終更新日: 2026年2月15日</p>

            <section style={{ marginBottom: 'var(--space-xl)' }}>
                <h2>1. 個人情報の取り扱いについて</h2>
                <p>
                    当サイト「文字数カウント」（以下、「当ツール」）では、ユーザーがテキストエリアに入力した文章・データは、
                    すべてお客様のブラウザ（JavaScript）上で処理されます。<br />
                    入力されたデータが当サイトのサーバーに送信されたり、保存されたりすることは一切ありません。
                    ブラウザのタブやウィンドウを閉じると、入力データは即座に消去されます。
                </p>
            </section>

            <section style={{ marginBottom: 'var(--space-xl)' }}>
                <h2>2. 広告の配信について</h2>
                <p>
                    当サイトは、第三者配信の広告サービス「Google AdSense」を利用しています。<br />
                    広告配信事業者は、ユーザーの興味に応じた商品やサービスの広告を表示するため、
                    当サイトや他サイトへのアクセスに関する情報「Cookie」(氏名、住所、メール アドレス、電話番号は含まれません) を使用することがあります。
                </p>
                <p>
                    Googleアドセンスに関して、このプロセスの詳細や、このような情報が広告配信事業者に使用されないようにする方法については、
                    <a href="https://policies.google.com/technologies/ads?hl=ja" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
                        Google 広告規約
                    </a>
                    をご覧ください。
                </p>
            </section>

            <section style={{ marginBottom: 'var(--space-xl)' }}>
                <h2>3. アクセス解析ツールについて</h2>
                <p>
                    当サイトでは、Googleによるアクセス解析ツール「Googleアナリティクス」を利用しています。
                    このGoogleアナリティクスはトラフィックデータの収集のためにCookieを使用しています。
                    このトラフィックデータは匿名で収集されており、個人を特定するものではありません。
                </p>
                <p>
                    この機能はCookieを無効にすることで収集を拒否することが出来ますので、お使いのブラウザの設定をご確認ください。
                </p>
            </section>

            <section style={{ marginBottom: 'var(--space-xl)' }}>
                <h2>4. 免責事項</h2>
                <p>
                    当ツールの計測精度には万全を期しておりますが、その正確性や完全性を保証するものではありません。
                    特に、改行の扱い、絵文字、特殊記号等のカウントルールは環境により異なる場合があります。
                </p>
                <p>
                    当ツールの利用によって生じた損害等（文字数超過によるトラブル、不利益等）について、運営者は一切の責任を負いません。
                    重要な書類や提出物の作成においては、必ず提出先の基準や他のツールでのダブルチェックを行うことを推奨します。
                </p>
            </section>

            <div style={{ marginTop: 'var(--space-xl)', borderTop: '1px solid var(--border)', paddingTop: 'var(--space-lg)' }}>
                <a href="/" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>← トップページに戻る</a>
            </div>
        </div>
    );
}
