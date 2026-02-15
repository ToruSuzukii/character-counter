export const metadata = {
    title: '利用規約 | 文字数カウント',
    description: '文字数カウントツールの利用規約。当サイトの利用条件、禁止事項、免責事項について定めています。',
};

export default function TermsPage() {
    return (
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: 'var(--space-lg) var(--space-md)' }}>
            <h1>利用規約</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>制定日: 2026年2月15日</p>

            <p>
                この利用規約（以下、「本規約」）は、当サイト「文字数カウント」（以下、「当ツール」）の利用条件を定めるものです。
                ご利用される皆様（以下、「ユーザー」）には、本規約に従って当ツールをご利用いただきます。
            </p>

            <section style={{ marginTop: 'var(--space-xl)', marginBottom: 'var(--space-xl)' }}>
                <h2>第1条（適用）</h2>
                <p>本規約は、ユーザーと当ツール運営者との間の、当ツールの利用に関わる一切の関係に適用されます。</p>
            </section>

            <section style={{ marginBottom: 'var(--space-xl)' }}>
                <h2>第2条（禁止事項）</h2>
                <p>ユーザーは、当ツールの利用にあたり、以下の行為をしてはなりません。</p>
                <ul style={{ listStyleType: 'disc', paddingLeft: '20px', marginTop: '10px' }}>
                    <li>法令または公序良俗に違反する行為</li>
                    <li>当ツールのサーバーやネットワークの機能を破壊したり、妨害したりする行為（過度なアクセス、スクレイピング等）</li>
                    <li>当ツールのソースコードを解析、逆コンパイル、逆アセンブル、リバースエンジニアリングする行為</li>
                    <li>当ツールのサービスの運営を妨害するおそれのある行為</li>
                    <li>他のユーザーに関する個人情報等を収集または蓄積する行為</li>
                    <li>不正アクセスをし、またはこれを試みる行為</li>
                    <li>その他、運営者が不適切と判断する行為</li>
                </ul>
            </section>


            <section style={{ marginBottom: 'var(--space-xl)' }}>
                <h2>第3条（知的財産権）</h2>
                <p>
                    当ツールに含まれるプログラム、ソフトウェア、デザイン、商標、その他の知的財産権は、運営者または正当な権利者に帰属します。
                    ユーザーは、これらを無断で複製、転載、改変、再配布することはできません。
                </p>
            </section>

            <section style={{ marginBottom: 'var(--space-xl)' }}>
                <h2>第4条（免責事項）</h2>
                <ol style={{ listStyleType: 'decimal', paddingLeft: '20px' }}>
                    <li>当ツールは、その正確性、信頼性、有用性について保証するものではありません。</li>
                    <li>当ツールの利用によりユーザーに生じた損害（文字数カウントの誤差による不利益を含む）について、運営者は一切の責任を負いません。</li>
                    <li>運営者は、予告なく当ツールの内容を変更し、または提供を中止することができるものとし、これによってユーザーに生じた損害について一切の責任を負いません。</li>
                </ol>
            </section>

            <section style={{ marginBottom: 'var(--space-xl)' }}>
                <h2>第5条（利用規約の変更）</h2>
                <p>運営者は、必要と判断した場合には、ユーザーに通知することなくいつでも本規約を変更することができるものとします。</p>
            </section>

            <div style={{ marginTop: 'var(--space-xl)', borderTop: '1px solid var(--border)', paddingTop: 'var(--space-lg)' }}>
                <a href="/" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>← トップページに戻る</a>
            </div>
        </div >
    );
}
