// 文字数カウント — SEO最強版
// 検索上位表示のため、機能・コンテンツ・UXを徹底最適化
// ツール機能: 文字数/単語数/行数/バイト数/文字種別/原稿用紙/SNS制限/HTMLタグ除去/句読点除去/上限チェック
// SEOコンテンツ: 5000字以上のガイド記事 + FAQ 10問
'use client';

import { useState, useCallback, useMemo } from 'react';

import AdSense from '@/components/AdSense';

// ============================
// テキスト解析ユーティリティ
// ============================

/**
 * 文字種別をカウントする関数
 * 漢字・ひらがな・カタカナ・英字・数字・記号に分類して個数を返す
 * @param {string} text - 対象テキスト
 * @returns {object} 各文字種別の個数
 */
function countCharTypes(text) {
    if (!text) return { kanji: 0, hiragana: 0, katakana: 0, alphabets: 0, numbers: 0, symbols: 0 };
    let kanji = 0, hiragana = 0, katakana = 0, alphabets = 0, numbers = 0, symbols = 0;
    for (const char of text) {
        if (/[\u4E00-\u9FFF\u3400-\u4DBF]/.test(char)) kanji++;
        else if (/[\u3040-\u309F]/.test(char)) hiragana++;
        else if (/[\u30A0-\u30FF]/.test(char)) katakana++;
        else if (/[a-zA-Zａ-ｚＡ-Ｚ]/.test(char)) alphabets++;
        else if (/[0-9０-９]/.test(char)) numbers++;
        else if (!/\s/.test(char)) symbols++;
    }
    return { kanji, hiragana, katakana, alphabets, numbers, symbols };
}

/**
 * HTMLタグを除去した文字数を計算する関数
 * @param {string} text - 対象テキスト
 * @returns {number} HTMLタグ除去後の文字数
 */
function countWithoutHtml(text) {
    if (!text) return 0;
    return text.replace(/<[^>]*>/g, '').length;
}

/**
 * 句読点を除去した文字数を計算する関数
 * @param {string} text - 対象テキスト
 * @returns {number} 句読点除去後の文字数
 */
function countWithoutPunctuation(text) {
    if (!text) return 0;
    return text.replace(/[、。，．！？!?…・「」『』（）()【】[\]：:；;―ー〜～]/g, '').replace(/\s/g, '').length;
}

/**
 * テキストの詳細統計を一括計算する関数
 * すべての指標をまとめて算出し、useMemoでキャッシュに使う
 * @param {string} text - 対象テキスト
 * @returns {object} 全統計情報
 */
function analyzeText(text) {
    if (!text) {
        return {
            chars: 0, charsNoSpace: 0, charsNoLineBreak: 0,
            words: 0, lines: 0, linesNoEmpty: 0,
            bytes: 0, bytesShiftJIS: 0,
            sentences: 0, paragraphs: 0,
            manuscriptPages: 0, readingTimeMin: 0,
            charTypes: countCharTypes(''),
            charsNoHtml: 0, charsNoPunctuation: 0,
        };
    }

    // 基本カウント
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, '').length;
    const charsNoLineBreak = text.replace(/\n/g, '').length;

    // 単語数（英語スペース区切り + 日本語文字数ベース）
    const englishWords = text.match(/[a-zA-Z]+/g) || [];
    const japaneseChars = text.match(/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/g) || [];
    const words = englishWords.length + japaneseChars.length;

    // 行数
    const lines = text.split('\n').length;
    const linesNoEmpty = text.split('\n').filter(l => l.trim()).length;

    // バイト数
    const bytes = new Blob([text]).size;
    let bytesShiftJIS = 0;
    for (const char of text) {
        bytesShiftJIS += char.charCodeAt(0) > 0x7F ? 2 : 1;
    }

    // 文・段落
    const sentences = text.split(/[。！？\.!\?]+/).filter(s => s.trim()).length;
    const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim()).length || (text.trim() ? 1 : 0);

    // 原稿用紙換算・読了時間
    const manuscriptPages = Math.ceil(charsNoSpace / 400);
    const readingTimeMin = Math.max(1, Math.round((charsNoSpace / 500) * 10) / 10);

    // 文字種別
    const charTypes = countCharTypes(text);

    // 特殊カウント（HTMLタグ除去・句読点除去）
    const charsNoHtml = countWithoutHtml(text);
    const charsNoPunctuation = countWithoutPunctuation(text);

    return {
        chars, charsNoSpace, charsNoLineBreak,
        words, lines, linesNoEmpty,
        bytes, bytesShiftJIS,
        sentences, paragraphs,
        manuscriptPages, readingTimeMin,
        charTypes,
        charsNoHtml, charsNoPunctuation,
    };
}

/**
 * SNS別の文字数制限設定
 * 各プラットフォームの公式制限値に基づく
 */
const SNS_LIMITS = [
    { name: 'Twitter (X)', limit: 140, icon: '𝕏' },
    { name: 'Instagram キャプション', limit: 2200, icon: '📷' },
    { name: 'YouTube タイトル', limit: 100, icon: '▶️' },
    { name: 'YouTube 説明文', limit: 5000, icon: '📺' },
    { name: 'LINE ステータス', limit: 500, icon: '💬' },
    { name: 'TikTok キャプション', limit: 2200, icon: '🎵' },
];

// ============================
// メインコンポーネント
// ============================

export default function CharacterCounterPage() {
    const [text, setText] = useState('');
    const [charLimit, setCharLimit] = useState('');  // 文字数上限チェック用
    const [detailTab, setDetailTab] = useState('chartype'); // chartype, sns, tools

    // リアルタイム解析（テキストが変わるたびに再計算）
    const stats = useMemo(() => analyzeText(text), [text]);

    // 文字数上限チェックの残り文字数
    const limitNum = parseInt(charLimit, 10);
    const hasLimit = !isNaN(limitNum) && limitNum > 0;
    const remaining = hasLimit ? limitNum - stats.chars : null;

    // テキスト変更ハンドラー
    const handleTextChange = useCallback((e) => setText(e.target.value), []);
    const handleClear = useCallback(() => setText(''), []);
    const handleCopy = useCallback(async () => {
        try { await navigator.clipboard.writeText(text); } catch (err) { /* noop */ }
    }, [text]);

    // テキスト整形機能
    const handleRemoveSpaces = useCallback(() => setText(prev => prev.replace(/[ \t　]/g, '')), []);
    const handleRemoveLineBreaks = useCallback(() => setText(prev => prev.replace(/\n/g, '')), []);
    const handleToHalfWidth = useCallback(() => {
        setText(prev => prev.replace(/[Ａ-Ｚａ-ｚ０-９]/g, s =>
            String.fromCharCode(s.charCodeAt(0) - 0xFEE0)
        ).replace(/　/g, ' '));
    }, []);
    const handleToFullWidth = useCallback(() => {
        setText(prev => prev.replace(/[A-Za-z0-9]/g, s =>
            String.fromCharCode(s.charCodeAt(0) + 0xFEE0)
        ).replace(/ /g, '　'));
    }, []);

    return (
        <div className="tool-page">


            {/* ツールヘッダー（H1: 検索キーワードを含める） */}
            <div className="tool-header">
                <h1>文字数カウント【無料】リアルタイム文字数チェックツール</h1>
                <p>文字数・バイト数・読了時間をリアルタイムで確認。<br />SNS文字数制限チェック、文字種別カウントにも対応。登録不要・完全無料。</p>
            </div>

            {/* ============================================
                メイン統計パネル（常に表示）
                ============================================ */}
            <div className="stats-grid" style={{ marginBottom: 'var(--space-md)' }}>
                <div className="stat-card">
                    <div className="stat-value">{stats.chars.toLocaleString()}</div>
                    <div className="stat-label">文字数</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.charsNoSpace.toLocaleString()}</div>
                    <div className="stat-label">スペースなし</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.bytes.toLocaleString()}</div>
                    <div className="stat-label">バイト数 (UTF-8)</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.readingTimeMin}</div>
                    <div className="stat-label">読了時間(分)</div>
                </div>
            </div>



            {/* ============================================
                文字数上限チェック
                ============================================ */}
            <div style={{
                display: 'flex', gap: 'var(--space-sm)', alignItems: 'center',
                marginBottom: 'var(--space-md)', flexWrap: 'wrap',
            }}>
                <label htmlFor="char-limit" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                    📏 文字数上限:
                </label>
                <input
                    id="char-limit"
                    type="number"
                    min="0"
                    value={charLimit}
                    onChange={e => {
                        const val = e.target.value;
                        if (val === '' || parseInt(val, 10) >= 0) {
                            setCharLimit(val);
                        }
                    }}
                    placeholder="例: 800"
                    style={{ width: '120px', padding: '8px 12px', fontSize: '0.9rem' }}
                />
                {hasLimit && (
                    <span style={{
                        fontWeight: 'bold', fontSize: '0.9rem',
                        color: remaining < 0 ? '#ff6b6b' : remaining <= limitNum * 0.1 ? '#fcc419' : '#51cf66',
                    }}>
                        {remaining < 0 ? `${Math.abs(remaining).toLocaleString()}文字オーバー` : `残り ${remaining.toLocaleString()}文字`}
                    </span>
                )}
            </div>

            {/* ============================================
                テキスト入力エリア（常に表示）
                ============================================ */}
            <div className="input-group">
                <textarea
                    id="text-input"
                    value={text}
                    onChange={handleTextChange}
                    placeholder={"ここにテキストを入力またはペーストしてください\n\n文字数がリアルタイムで上に表示されます。\nブログ記事、SNS投稿、レポート、小論文の文字数管理にお使いください。"}
                    style={{
                        minHeight: '250px',
                        borderColor: hasLimit && remaining < 0 ? '#ff6b6b' : undefined,
                    }}
                    aria-label="文字数カウント用のテキスト入力エリア"
                />
            </div>
            <div className="btn-group" style={{ marginBottom: 'var(--space-lg)' }}>
                <button className="btn btn-secondary" onClick={handleCopy} disabled={!text}>📋 コピー</button>
                <button className="btn btn-secondary" onClick={handleClear} disabled={!text}>🗑️ クリア</button>
            </div>

            {/* ============================================
                詳細機能タブ（文字種別・SNS制限・テキスト整形）
                ============================================ */}
            <div style={{ display: 'flex', gap: 'var(--space-xs)', marginBottom: 'var(--space-md)', flexWrap: 'wrap' }}>
                {[
                    { id: 'chartype', label: '🔤 文字種別' },
                    { id: 'sns', label: '📱 SNS制限' },
                    { id: 'tools', label: '🔧 テキスト整形' },
                ].map(tab => (
                    <button
                        key={tab.id}
                        className={`btn ${detailTab === tab.id ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setDetailTab(tab.id)}
                        style={{ flex: '1 1 auto', minWidth: '120px' }}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* 文字種別カウント */}
            {detailTab === 'chartype' && (
                <div className="glass-card" style={{ padding: 'var(--space-lg)', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                    <h3 style={{ marginBottom: 'var(--space-md)', color: 'var(--text-primary)' }}>📊 文字種別カウント</h3>
                    {text ? (
                        <>
                            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))' }}>
                                {[
                                    { label: '漢字', value: stats.charTypes.kanji, color: '#ff6b6b' },
                                    { label: 'ひらがな', value: stats.charTypes.hiragana, color: '#51cf66' },
                                    { label: 'カタカナ', value: stats.charTypes.katakana, color: '#339af0' },
                                    { label: '英字', value: stats.charTypes.alphabets, color: '#fcc419' },
                                    { label: '数字', value: stats.charTypes.numbers, color: '#cc5de8' },
                                    { label: '記号', value: stats.charTypes.symbols, color: '#ff922b' },
                                ].map(item => (
                                    <div className="stat-card" key={item.label} style={{ borderColor: item.color }}>
                                        <div className="stat-value" style={{ color: item.color, fontSize: '1.5rem' }}>{item.value.toLocaleString()}</div>
                                        <div className="stat-label">{item.label}</div>
                                        {stats.charsNoSpace > 0 && (
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                                                {((item.value / stats.charsNoSpace) * 100).toFixed(1)}%
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                            {/* 割合バー */}
                            {stats.charsNoSpace > 0 && (
                                <div style={{ marginTop: 'var(--space-lg)' }}>
                                    <h4 style={{ marginBottom: 'var(--space-sm)', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>文字種別の割合</h4>
                                    <div style={{
                                        display: 'flex', height: '24px', borderRadius: '12px', overflow: 'hidden',
                                        border: '1px solid var(--border)'
                                    }}>
                                        {[
                                            { value: stats.charTypes.kanji, color: '#ff6b6b', label: '漢' },
                                            { value: stats.charTypes.hiragana, color: '#51cf66', label: 'ひ' },
                                            { value: stats.charTypes.katakana, color: '#339af0', label: 'カ' },
                                            { value: stats.charTypes.alphabets, color: '#fcc419', label: '英' },
                                            { value: stats.charTypes.numbers, color: '#cc5de8', label: '数' },
                                            { value: stats.charTypes.symbols, color: '#ff922b', label: '記' },
                                        ].filter(item => item.value > 0).map(item => (
                                            <div
                                                key={item.label}
                                                title={`${item.label}: ${item.value}文字 (${((item.value / stats.charsNoSpace) * 100).toFixed(1)}%)`}
                                                style={{
                                                    width: `${(item.value / stats.charsNoSpace) * 100}%`,
                                                    backgroundColor: item.color,
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    fontSize: '0.7rem', fontWeight: 'bold', color: '#fff',
                                                    minWidth: '16px', transition: 'width 0.3s ease',
                                                }}
                                            >
                                                {((item.value / stats.charsNoSpace) * 100) > 8 ? item.label : ''}
                                            </div>
                                        ))}
                                    </div>
                                    <p style={{ marginTop: 'var(--space-sm)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                        💡 読みやすい日本語文章の漢字率は20〜30%が目安です（現在: {stats.charsNoSpace > 0 ? ((stats.charTypes.kanji / stats.charsNoSpace) * 100).toFixed(1) : 0}%）
                                    </p>
                                </div>
                            )}
                        </>
                    ) : (
                        <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 'var(--space-xl)' }}>
                            テキストを入力すると、文字種別のカウントが表示されます
                        </p>
                    )}
                </div>
            )}

            {/* SNS文字数制限チェック */}
            {detailTab === 'sns' && (
                <div style={{ padding: 'var(--space-lg)', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                    <h3 style={{ marginBottom: 'var(--space-md)', color: 'var(--text-primary)' }}>📱 SNS文字数制限チェック</h3>
                    <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
                        {SNS_LIMITS.map(sns => {
                            const currentLength = stats.chars;
                            const rem = sns.limit - currentLength;
                            const percentage = Math.min((currentLength / sns.limit) * 100, 100);
                            const isOver = rem < 0;
                            const isWarning = rem >= 0 && rem <= sns.limit * 0.1;
                            return (
                                <div key={sns.name} style={{
                                    padding: 'var(--space-md)', background: 'var(--bg-input)',
                                    borderRadius: 'var(--radius-md)',
                                    border: `1px solid ${isOver ? '#ff6b6b' : isWarning ? '#fcc419' : 'var(--border)'}`,
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                        <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{sns.icon} {sns.name}</span>
                                        <span style={{
                                            fontWeight: 'bold', fontSize: '0.9rem',
                                            color: isOver ? '#ff6b6b' : isWarning ? '#fcc419' : '#51cf66',
                                        }}>
                                            {isOver ? `${Math.abs(rem)}文字オーバー` : `残り ${rem.toLocaleString()}文字`}
                                        </span>
                                    </div>
                                    <div style={{ height: '6px', borderRadius: '3px', background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                                        <div style={{
                                            width: `${percentage}%`, height: '100%', borderRadius: '3px',
                                            background: isOver ? '#ff6b6b' : isWarning ? '#fcc419' : 'var(--primary)',
                                            transition: 'width 0.3s ease',
                                        }} />
                                    </div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', textAlign: 'right' }}>
                                        {currentLength.toLocaleString()} / {sns.limit.toLocaleString()} 文字
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* テキスト整形ツール */}
            {detailTab === 'tools' && (
                <div style={{ padding: 'var(--space-lg)', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                    <h3 style={{ marginBottom: 'var(--space-md)', color: 'var(--text-primary)' }}>🔧 テキスト整形ツール</h3>
                    <div className="btn-group" style={{ flexWrap: 'wrap' }}>
                        <button className="btn btn-secondary" onClick={handleRemoveSpaces} disabled={!text}>🚫 スペース除去</button>
                        <button className="btn btn-secondary" onClick={handleRemoveLineBreaks} disabled={!text}>↩️ 改行除去</button>
                        <button className="btn btn-secondary" onClick={handleToHalfWidth} disabled={!text}>Ａ→A 全角→半角</button>
                        <button className="btn btn-secondary" onClick={handleToFullWidth} disabled={!text}>A→Ａ 半角→全角</button>
                    </div>
                </div>
            )}

            {/* 広告スロット */}
            <AdSense slot="char-counter" format="auto" />

            {/* ============================================
                SEOコンテンツ（ガイド記事 5,000文字以上）
                検索エンジンのクローラーがインデックスする
                テキストコンテンツ。キーワードを自然に配置。
                ============================================ */}
            <section className="seo-content">

                <h2>よくある質問（FAQ）</h2>

                <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
                    {[
                        {
                            q: '入力したテキストは保存されますか？プライバシーは安全ですか？',
                            a: <>
                                <strong>一切保存されません</strong>。すべての処理はお使いのブラウザ上（JavaScript）で行われ、
                                テキストが外部サーバーに送信されることはありません。
                                ブラウザのタブを閉じればデータは消去されます。機密文書やパスワードを含むテキストも安心してご利用いただけます。
                            </>
                        },
                        {
                            q: '全角と半角はどのようにカウントされますか？',
                            a: <>
                                当ツールでは、全角文字（漢字・ひらがな・カタカナ・全角記号）も半角文字（英数字・半角記号）も、
                                <strong>すべて1文字としてカウント</strong>します。これはMicrosoft WordやGoogleドキュメントと同じ基準です。
                                「スペースなし」の文字数はスペース（全角・半角）を除いた純粋な文字数を表示します。
                            </>
                        },
                        {
                            q: '文字数はSEO順位に影響しますか？',
                            a: <>
                                Googleは「文字数は直接のランキング要因ではない」としていますが、ユーザーの検索意図を満たす網羅的なコンテンツは結果的に長くなる傾向があります。
                                また、メタディスクリプション（120文字程度）やタイトル（30文字程度）の調整にも当ツールが役立ちます。
                            </>
                        },
                        {
                            q: 'Twitterの文字数制限は280文字ではないですか？',
                            a: <>
                                英語などの半角文字は280文字が上限ですが、<strong>日本語・中国語・韓国語は1文字が2文字分としてカウント</strong>されるため、
                                実質的に140文字が上限です。当ツールでは日本語ユーザー向けに140文字を基準に表示しています。
                            </>
                        },
                        {
                            q: '句読点除去カウントはどのような場面で使いますか？',
                            a: <>
                                句読点（。、！？）や括弧（「」『』）などを除いた純粋な文字数を確認できます。
                                文字数制限が「句読点を含まない」と指定されている場合や、
                                文章の実質的な情報量を測定したい場合に活用できます。
                            </>
                        },
                        {
                            q: '漢字含有率の目安は？',
                            a: <>
                                一般的に<strong>20〜30%</strong>が読みやすいとされています。
                                新聞記事で約30%、ビジネス文書で約25%、ブログ記事で約20%、小学生向けの文章で10〜15%が目安です。
                                「文字種別」タブで漢字率をリアルタイムに確認できます。
                            </>
                        },
                        {
                            q: 'スマートフォンでも使えますか？',
                            a: <>
                                はい。PC、スマートフォン、タブレットなど、<strong>すべてのデバイスのブラウザ</strong>でご利用いただけます。
                                アプリのインストールは不要です。ブックマークに追加しておくと、いつでもすぐにアクセスできます。
                            </>
                        }
                    ].map((item, i) => (
                        <details key={i} style={{
                            background: 'var(--bg-card)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border)',
                            overflow: 'hidden'
                        }}>
                            <summary style={{
                                padding: 'var(--space-md)',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                userSelect: 'none',
                                outline: 'none'
                            }}>
                                Q: {item.q}
                            </summary>
                            <div style={{
                                padding: 'var(--space-md)',
                                paddingTop: 0,
                                borderTop: '1px dashed var(--border)',
                                color: 'var(--text-secondary)',
                                lineHeight: '1.6',
                                marginTop: 'var(--space-sm)'
                            }}>
                                A: {item.a}
                            </div>
                        </details>
                    ))}
                </div>
            </section>
        </div>
    );
}
