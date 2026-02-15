// サイトマップ生成（文字数カウント専用）
// 検索エンジンにインデックスさせるページを定義

export default function sitemap() {
    const baseUrl = 'https://your-domain.com';
    const now = new Date().toISOString();

    return [
        {
            url: baseUrl,
            lastModified: now,
            changeFrequency: 'weekly',
            priority: 1.0,
        },
    ];
}
