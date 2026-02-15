// AdSense 広告コンポーネント
// Google AdSenseの広告バナーを表示するための汎用コンポーネント
// 本番環境でAdSense IDを設定すると有効化される
'use client';

import { useEffect, useRef } from 'react';

/**
 * AdSense広告スロットコンポーネント
 * @param {string} slot - 広告ユニットのスロットID
 * @param {string} format - 広告フォーマット（auto, horizontal等）
 * @param {string} style - カスタムスタイル
 */
export default function AdSense({ slot, format = 'auto', style = {} }) {
    const adRef = useRef(null);

    useEffect(() => {
        // AdSenseスクリプトが読み込まれている場合のみ実行
        try {
            if (typeof window !== 'undefined' && window.adsbygoogle) {
                (window.adsbygoogle = window.adsbygoogle || []).push({});
            }
        } catch (err) {
            // 開発環境ではAdSenseが存在しないため、エラーを無視
            console.log('AdSense not loaded (development mode)');
        }
    }, []);

    return (
        <div className="ad-slot">
            {/* 
        本番環境では以下のコメントを解除してAdSenseのIDとスロットIDを設定してください
        
        <ins
          className="adsbygoogle"
          style={{ display: 'block', ...style }}
          data-ad-client="ca-pub-YOUR_ADSENSE_ID"
          data-ad-slot={slot}
          data-ad-format={format}
          data-full-width-responsive="true"
          ref={adRef}
        />
      */}
            {/* 開発環境用のプレースホルダー */}
            <div style={{
                background: 'rgba(120, 120, 180, 0.05)',
                border: '1px dashed rgba(120, 120, 180, 0.2)',
                borderRadius: '8px',
                padding: '12px 24px',
                color: 'var(--text-muted)',
                fontSize: '0.75rem',
                width: '100%',
            }}>
                📢 広告スペース ({format})
            </div>
        </div>
    );
}
