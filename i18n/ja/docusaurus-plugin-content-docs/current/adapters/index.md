---
title: アダプターエコシステム
description: Idiomark がサポートする 50 以上のプラットフォームアダプターをご覧ください。
slug: /adapters
sidebar_label: Adapter Overview
sidebar_position: 1
---

# アダプターエコシステム

デジタルライフをつなぎましょう。ソーシャル、開発者、ゲーム、ビジネス向けの各プラットフォームをカバーする **50 以上の検証済みコアアダプター** をサポートしています。

import Link from '@docusaurus/Link';
import clsx from 'clsx';

export const AdapterCard = ({ title, package_name, status, icon, type, description }) => (

  <div className="col col--6 margin-bottom--lg">
    <div className={clsx('card')} style={{ height: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '12px', transition: 'all 0.2s ease' }}>
      <div className="card__header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ fontSize: '24px' }}>{icon}</div>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{title}</h3>
          </div>
          <span className={clsx('badge', status === 'Stable' ? 'badge--success' : 'badge--warning')} style={{ borderRadius: '4px' }}>
            {status}
          </span>
        </div>
      </div>
      <div className="card__body">
        <p style={{ fontSize: '0.9rem', color: 'var(--ifm-color-emphasis-700)', marginBottom: '1rem' }}>
          {description}
        </p>
        <code style={{ fontSize: '0.8rem', padding: '4px 8px' }}>{package_name}</code>
      </div>
      <div className="card__footer">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
           <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--ifm-color-emphasis-600)', fontWeight: '600', letterSpacing: '0.05em' }}>
             {type}
           </span>
           <Link to={`/adapters/${package_name.replace('@idiomark/adapter-', '')}`} className="button button--secondary button--sm">
             View Docs
           </Link>
        </div>
      </div>
    </div>
  </div>
);

## ソーシャル & コミュニケーション

<div className="row">
  <AdapterCard title="Twitter / X" package_name="@idiomark/adapter-twitter" status="Stable" icon="𝕏" type="Social" description="ツイート、返信、いいね、執筆パターン。" />
  <AdapterCard title="Bluesky" package_name="@idiomark/adapter-bluesky" status="Beta" icon="🦋" type="Social" description="ATP による分散型ソーシャルグラフと投稿。" />
  <AdapterCard title="Discord" package_name="@idiomark/adapter-discord" status="Beta" icon="💬" type="Chat" description="サーバーのチャットログとインタラクション履歴。" />
  <AdapterCard title="Telegram" package_name="@idiomark/adapter-telegram" status="Beta" icon="✈️" type="Chat" description="保存メッセージとチャンネル履歴のエクスポート。" />
  <AdapterCard title="Slack" package_name="@idiomark/adapter-slack" status="Beta" icon="💼" type="Chat" description="職場のコミュニケーションスタイル分析。" />
  <AdapterCard title="WhatsApp" package_name="@idiomark/adapter-whatsapp" status="Beta" icon="📞" type="Chat" description="エクスポートされたチャット履歴の処理。" />
  <AdapterCard title="Signal" package_name="@idiomark/adapter-signal" status="Beta" icon="🔒" type="Chat" description="セキュアメッセージのエクスポート分析。" />
  <AdapterCard title="Instagram" package_name="@idiomark/adapter-instagram" status="Beta" icon="📸" type="Social" description="キャプション、コメント、視覚的な好み。" />
  <AdapterCard title="TikTok" package_name="@idiomark/adapter-tiktok" status="Beta" icon="🎵" type="Social" description="動画のキャプションとエンゲージメントパターン。" />
  <AdapterCard title="Facebook" package_name="@idiomark/adapter-facebook" status="Beta" icon="📘" type="Social" description="投稿履歴とグループでのやり取り。" />
  <AdapterCard title="Threads" package_name="@idiomark/adapter-threads" status="Beta" icon="🧵" type="Social" description="スレッドのディスカッションと返信。" />
  <AdapterCard title="Snapchat" package_name="@idiomark/adapter-snapchat" status="Beta" icon="👻" type="Social" description="チャットとメモリのメタデータ。" />
  <AdapterCard title="Mastodon" package_name="@idiomark/adapter-mastodon" status="Stable" icon="🐘" type="Social" description="ActivityPub の分散型ソーシャルデータ。" />
  <AdapterCard title="Tumblr" package_name="@idiomark/adapter-tumblr" status="Beta" icon="t" type="Social" description="ブログ投稿とリブログチェーン。" />
</div>

## 開発者 & テック

<div className="row">
  <AdapterCard title="GitHub" package_name="@idiomark/adapter-github" status="Stable" icon="🐙" type="Code" description="コミットメッセージ、PR、コードコメント。" />
  <AdapterCard title="GitLab" package_name="@idiomark/adapter-gitlab" status="Stable" icon="🦊" type="Code" description="MR、イシュー、リポジトリアクティビティ。" />
  <AdapterCard title="StackExchange" package_name="@idiomark/adapter-stackexchange" status="Stable" icon="🥞" type="Q&A" description="StackOverflow の回答と技術的な説明。" />
  <AdapterCard title="HackerNews" package_name="@idiomark/adapter-hackernews" status="Stable" icon="Y" type="Social" description="コメントと投稿履歴。" />
  <AdapterCard title="Dev.to" package_name="@idiomark/adapter-devto" status="Stable" icon="DEV" type="Blog" description="技術記事とディスカッション。" />
  <AdapterCard title="LeetCode" package_name="@idiomark/adapter-leetcode" status="Beta" icon="💻" type="Code" description="問題解決パターンとディスカッション。" />
  <AdapterCard title="Codewars" package_name="@idiomark/adapter-codewars" status="Beta" icon="🥋" type="Code" description="Kata の解答とコードスタイル。" />
  <AdapterCard title="Bitbucket" package_name="@idiomark/adapter-bitbucket" status="Beta" icon="🗑️" type="Code" description="リポジトリのコミットと PR。" />
  <AdapterCard title="Codeberg" package_name="@idiomark/adapter-codeberg" status="Beta" icon="🗻" type="Code" description="Gitea ベースのリポジトリアクティビティ。" />
</div>

## ビジネス & プロダクティビティ

<div className="row">
  <AdapterCard title="LinkedIn" package_name="@idiomark/adapter-linkedin" status="Beta" icon="👔" type="Professional" description="投稿、記事、職歴。" />
  <AdapterCard title="Notion" package_name="@idiomark/adapter-notion" status="Beta" icon="📓" type="Unstructured" description="ナレッジベースと執筆スタイル。" />
  <AdapterCard title="Gmail" package_name="@idiomark/adapter-gmail" status="Beta" icon="📧" type="Email" description="送信メールの執筆パターン（プライバシー最優先）。" />
  <AdapterCard title="Outlook" package_name="@idiomark/adapter-outlook" status="Beta" icon="📨" type="Email" description="メールのコミュニケーションスタイル分析。" />
  <AdapterCard title="Behance" package_name="@idiomark/adapter-behance" status="Beta" icon="🎨" type="Portfolio" description="プロジェクト説明とクリエイティブスタイル。" />
</div>

## コンテンツ & メディア

<div className="row">
  <AdapterCard title="YouTube" package_name="@idiomark/adapter-youtube" status="Beta" icon="▶️" type="Video" description="動画の文字起こしとコメント返信。" />
  <AdapterCard title="Twitch" package_name="@idiomark/adapter-twitch" status="Beta" icon="📺" type="Live" description="チャットログとストリームメタデータ。" />
  <AdapterCard title="Medium" package_name="@idiomark/adapter-medium" status="Beta" icon="📝" type="Blog" description="記事とハイライト。" />
  <AdapterCard title="Substack" package_name="@idiomark/adapter-substack" status="Beta" icon="📰" type="Newsletter" description="ニュースレターの号とコメント。" />
  <AdapterCard title="Spotify" package_name="@idiomark/adapter-spotify" status="Beta" icon="🎧" type="Music" description="視聴履歴とプレイリスト。" />
  <AdapterCard title="SoundCloud" package_name="@idiomark/adapter-soundcloud" status="Beta" icon="☁️" type="Audio" description="トラックのコメントとアップロード。" />
  <AdapterCard title="Vimeo" package_name="@idiomark/adapter-vimeo" status="Beta" icon="v" type="Video" description="動画ポートフォリオとコメント。" />
  <AdapterCard title="Pinterest" package_name="@idiomark/adapter-pinterest" status="Beta" icon="📌" type="Visual" description="ボードの整理とキャプション。" />
  <AdapterCard title="Flickr" package_name="@idiomark/adapter-flickr" status="Beta" icon="📷" type="Photo" description="写真の説明とコメント。" />
  <AdapterCard title="Letterboxd" package_name="@idiomark/adapter-letterboxd" status="Beta" icon="🎬" type="Reviews" description="映画レビューとリスト。" />
  <AdapterCard title="Goodreads" package_name="@idiomark/adapter-goodreads" status="Beta" icon="📚" type="Reviews" description="書評と本棚。" />
</div>

## ゲーム

<div className="row">
  <AdapterCard title="Steam" package_name="@idiomark/adapter-steam" status="Beta" icon="🎮" type="Platform" description="ゲームレビューとプレイ履歴。" />
  <AdapterCard title="Discord" package_name="@idiomark/adapter-discord" status="Beta" icon="💬" type="Chat" description="ゲームコミュニティでのやり取り。" />
  <AdapterCard title="Twitch" package_name="@idiomark/adapter-twitch" status="Beta" icon="📺" type="Live" description="ストリームのチャットログ。" />
  <AdapterCard title="Minecraft" package_name="@idiomark/adapter-minecraft" status="Beta" icon="⛏️" type="Game" description="サーバーのチャットログ。" />
  <AdapterCard title="Roblox" package_name="@idiomark/adapter-roblox" status="Beta" icon="🟥" type="Game" description="メッセージとゲーム制作アクティビティ。" />
  <AdapterCard title="Epic Games" package_name="@idiomark/adapter-epic-games" status="Beta" icon="⚔️" type="Platform" description="プレイ履歴とソーシャル。" />
  <AdapterCard title="Xbox" package_name="@idiomark/adapter-xbox" status="Beta" icon="❎" type="Platform" description="実績とメッセージ。" />
  <AdapterCard title="Fortnite" package_name="@idiomark/adapter-fortnite" status="Beta" icon="🏰" type="Game" description="統計とスクワッドでの会話。" />
  <AdapterCard title="VRChat" package_name="@idiomark/adapter-vrchat" status="Beta" icon="🕶️" type="Social VR" description="ワールド訪問とインタラクションログ。" />
</div>

## 健康 & フィジカル

<div className="row">
  <AdapterCard title="Strava" package_name="@idiomark/adapter-strava" status="Beta" icon="🏃" type="Fitness" description="アクティビティの説明と kudos。" />
  <AdapterCard title="Fitbit" package_name="@idiomark/adapter-fitbit" status="Beta" icon="⌚" type="Health" description="アクティビティパターン。" />
  <AdapterCard title="Whoop" package_name="@idiomark/adapter-whoop" status="Beta" icon="📉" type="Health" description="リカバリーとストレインのジャーナル。" />
  <AdapterCard title="Oura" package_name="@idiomark/adapter-oura" status="Beta" icon="💍" type="Health" description="睡眠とコンディションのメモ。" />
</div>

## フォーラム & Q&A

<div className="row">
  <AdapterCard title="Reddit" package_name="@idiomark/adapter-reddit" status="Beta" icon="🤖" type="Forum" description="投稿とコメント。" />
  <AdapterCard title="Quora" package_name="@idiomark/adapter-quora" status="Beta" icon="❓" type="Q&A" description="回答と質問。" />
  <AdapterCard title="Discourse" package_name="@idiomark/adapter-discourse" status="Beta" icon="💬" type="Forum" description="フォーラムのディスカッション。" />
  <AdapterCard title="XenForo" package_name="@idiomark/adapter-xenforo" status="Beta" icon="✖️" type="Forum" description="コミュニティフォーラムの投稿。" />
  <AdapterCard title="phpBB" package_name="@idiomark/adapter-phpbb" status="Beta" icon="🐘" type="Forum" description="レガシーなフォーラムアーカイブ。" />
  <AdapterCard title="TripAdvisor" package_name="@idiomark/adapter-tripadvisor" status="Beta" icon="✈️" type="Reviews" description="旅行レビュー。" />
  <AdapterCard title="Yelp" package_name="@idiomark/adapter-yelp" status="Beta" icon="⭐" type="Reviews" description="地元のビジネスレビュー。" />
  <AdapterCard title="AskFM" package_name="@idiomark/adapter-askfm" status="Beta" icon="🗣️" type="Q&A" description="Q&A のやり取り。" />
</div>

<br/>

<div className="hero hero--primary" style={{ borderRadius: '12px', background: 'var(--ifm-background-surface-color)', color: 'var(--ifm-font-color-base)', border: '1px solid var(--ifm-color-emphasis-200)' }}>
  <div className="container">
    <h2 className="hero__title" style={{ fontSize: '2rem', marginBottom: '1rem', background: 'none', color: 'var(--ifm-color-primary)', textShadow: 'none' }}>お探しのプラットフォームが見つかりませんか？</h2>
    <p className="hero__subtitle" style={{ color: 'var(--ifm-color-emphasis-700)', fontSize: '1.1rem' }}>
      Idiomark Adapter Framework を使えば、どんなプラットフォームへの対応も簡単に追加できます。
    </p>
    <div>
      <Link to="/adapter-framework" className="button button--primary button--lg">
        アダプターを作る
      </Link>
    </div>
  </div>
</div>
