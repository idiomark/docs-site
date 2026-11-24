---
title: 适配器生态
description: 探索 Idiomark 支持的 50+ 平台适配器。
slug: /adapters
sidebar_label: Adapter Overview
sidebar_position: 1
---

# 适配器生态

连接你的数字生活。我们在社交、开发者、游戏和专业平台上支持 **50+ 个经过验证的核心适配器**。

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
             查看文档
           </Link>
        </div>
      </div>
    </div>
  </div>
);

## 社交与通讯

<div className="row">
  <AdapterCard title="Twitter / X" package_name="@idiomark/adapter-twitter" status="Stable" icon="𝕏" type="社交" description="推文、回复、点赞和写作模式。" />
  <AdapterCard title="Bluesky" package_name="@idiomark/adapter-bluesky" status="Beta" icon="🦋" type="社交" description="通过 ATP 的去中心化社交图谱和帖子。" />
  <AdapterCard title="Discord" package_name="@idiomark/adapter-discord" status="Beta" icon="💬" type="聊天" description="服务器聊天记录和互动历史。" />
  <AdapterCard title="Telegram" package_name="@idiomark/adapter-telegram" status="Beta" icon="✈️" type="聊天" description="收藏的消息和频道历史导出。" />
  <AdapterCard title="Slack" package_name="@idiomark/adapter-slack" status="Beta" icon="💼" type="聊天" description="职场沟通风格分析。" />
  <AdapterCard title="WhatsApp" package_name="@idiomark/adapter-whatsapp" status="Beta" icon="📞" type="聊天" description="导出的聊天记录处理。" />
  <AdapterCard title="Signal" package_name="@idiomark/adapter-signal" status="Beta" icon="🔒" type="聊天" description="安全消息导出分析。" />
  <AdapterCard title="Instagram" package_name="@idiomark/adapter-instagram" status="Beta" icon="📸" type="社交" description="图片说明、评论和视觉偏好。" />
  <AdapterCard title="TikTok" package_name="@idiomark/adapter-tiktok" status="Beta" icon="🎵" type="社交" description="视频字幕和互动模式。" />
  <AdapterCard title="Facebook" package_name="@idiomark/adapter-facebook" status="Beta" icon="📘" type="社交" description="帖子历史和群组互动。" />
  <AdapterCard title="Threads" package_name="@idiomark/adapter-threads" status="Beta" icon="🧵" type="社交" description="会话串讨论与回复。" />
  <AdapterCard title="Snapchat" package_name="@idiomark/adapter-snapchat" status="Beta" icon="👻" type="社交" description="聊天和记忆元数据。" />
  <AdapterCard title="Mastodon" package_name="@idiomark/adapter-mastodon" status="Stable" icon="🐘" type="社交" description="ActivityPub 去中心化社交数据。" />
  <AdapterCard title="Tumblr" package_name="@idiomark/adapter-tumblr" status="Beta" icon="t" type="社交" description="博客文章和转发链。" />
</div>

## 开发者与技术

<div className="row">
  <AdapterCard title="GitHub" package_name="@idiomark/adapter-github" status="Stable" icon="🐙" type="代码" description="提交信息、PR 和代码评论。" />
  <AdapterCard title="GitLab" package_name="@idiomark/adapter-gitlab" status="Stable" icon="🦊" type="代码" description="MR、issue 和仓库活跃度。" />
  <AdapterCard title="StackExchange" package_name="@idiomark/adapter-stackexchange" status="Stable" icon="🥞" type="问答" description="StackOverflow 回答和技术讲解。" />
  <AdapterCard title="HackerNews" package_name="@idiomark/adapter-hackernews" status="Stable" icon="Y" type="社交" description="评论和提交历史。" />
  <AdapterCard title="Dev.to" package_name="@idiomark/adapter-devto" status="Stable" icon="DEV" type="博客" description="技术文章和讨论。" />
  <AdapterCard title="LeetCode" package_name="@idiomark/adapter-leetcode" status="Beta" icon="💻" type="代码" description="解题模式与讨论。" />
  <AdapterCard title="Codewars" package_name="@idiomark/adapter-codewars" status="Beta" icon="🥋" type="代码" description="Kata 解法和代码风格。" />
  <AdapterCard title="Bitbucket" package_name="@idiomark/adapter-bitbucket" status="Beta" icon="🗑️" type="代码" description="仓库提交和 PR。" />
  <AdapterCard title="Codeberg" package_name="@idiomark/adapter-codeberg" status="Beta" icon="🗻" type="代码" description="基于 Gitea 的仓库活跃度。" />
</div>

## 职业与效率

<div className="row">
  <AdapterCard title="LinkedIn" package_name="@idiomark/adapter-linkedin" status="Beta" icon="👔" type="职业" description="帖子、文章和工作经历。" />
  <AdapterCard title="Notion" package_name="@idiomark/adapter-notion" status="Beta" icon="📓" type="非结构化" description="知识库和写作风格。" />
  <AdapterCard title="Gmail" package_name="@idiomark/adapter-gmail" status="Beta" icon="📧" type="邮件" description="已发送邮件的写作模式（隐私优先）。" />
  <AdapterCard title="Outlook" package_name="@idiomark/adapter-outlook" status="Beta" icon="📨" type="邮件" description="邮件沟通风格分析。" />
  <AdapterCard title="Behance" package_name="@idiomark/adapter-behance" status="Beta" icon="🎨" type="作品集" description="项目描述和创意风格。" />
</div>

## 内容与媒体

<div className="row">
  <AdapterCard title="YouTube" package_name="@idiomark/adapter-youtube" status="Beta" icon="▶️" type="视频" description="视频字幕和评论回复。" />
  <AdapterCard title="Twitch" package_name="@idiomark/adapter-twitch" status="Beta" icon="📺" type="直播" description="聊天记录和直播元数据。" />
  <AdapterCard title="Medium" package_name="@idiomark/adapter-medium" status="Beta" icon="📝" type="博客" description="文章和高亮标注。" />
  <AdapterCard title="Substack" package_name="@idiomark/adapter-substack" status="Beta" icon="📰" type="Newsletter" description="Newsletter 期号和评论。" />
  <AdapterCard title="Spotify" package_name="@idiomark/adapter-spotify" status="Beta" icon="🎧" type="音乐" description="收听历史和播放列表。" />
  <AdapterCard title="SoundCloud" package_name="@idiomark/adapter-soundcloud" status="Beta" icon="☁️" type="音频" description="曲目评论和上传内容。" />
  <AdapterCard title="Vimeo" package_name="@idiomark/adapter-vimeo" status="Beta" icon="v" type="视频" description="视频作品集和评论。" />
  <AdapterCard title="Pinterest" package_name="@idiomark/adapter-pinterest" status="Beta" icon="📌" type="视觉" description="看板组织和图片说明。" />
  <AdapterCard title="Flickr" package_name="@idiomark/adapter-flickr" status="Beta" icon="📷" type="照片" description="照片描述和评论。" />
  <AdapterCard title="Letterboxd" package_name="@idiomark/adapter-letterboxd" status="Beta" icon="🎬" type="点评" description="影评和片单。" />
  <AdapterCard title="Goodreads" package_name="@idiomark/adapter-goodreads" status="Beta" icon="📚" type="点评" description="书评和书架。" />
</div>

## 游戏

<div className="row">
  <AdapterCard title="Steam" package_name="@idiomark/adapter-steam" status="Beta" icon="🎮" type="平台" description="游戏评价和游玩历史。" />
  <AdapterCard title="Discord" package_name="@idiomark/adapter-discord" status="Beta" icon="💬" type="聊天" description="游戏社区互动。" />
  <AdapterCard title="Twitch" package_name="@idiomark/adapter-twitch" status="Beta" icon="📺" type="直播" description="直播聊天记录。" />
  <AdapterCard title="Minecraft" package_name="@idiomark/adapter-minecraft" status="Beta" icon="⛏️" type="游戏" description="服务器聊天记录。" />
  <AdapterCard title="Roblox" package_name="@idiomark/adapter-roblox" status="Beta" icon="🟥" type="游戏" description="消息和游戏创作活动。" />
  <AdapterCard title="Epic Games" package_name="@idiomark/adapter-epic-games" status="Beta" icon="⚔️" type="平台" description="游玩历史和社交数据。" />
  <AdapterCard title="Xbox" package_name="@idiomark/adapter-xbox" status="Beta" icon="❎" type="平台" description="成就和消息。" />
  <AdapterCard title="Fortnite" package_name="@idiomark/adapter-fortnite" status="Beta" icon="🏰" type="游戏" description="统计数据和小队通讯。" />
  <AdapterCard title="VRChat" package_name="@idiomark/adapter-vrchat" status="Beta" icon="🕶️" type="社交 VR" description="世界访问和互动记录。" />
</div>

## 健康与身体

<div className="row">
  <AdapterCard title="Strava" package_name="@idiomark/adapter-strava" status="Beta" icon="🏃" type="健身" description="活动描述和点赞（kudos）。" />
  <AdapterCard title="Fitbit" package_name="@idiomark/adapter-fitbit" status="Beta" icon="⌚" type="健康" description="活动模式。" />
  <AdapterCard title="Whoop" package_name="@idiomark/adapter-whoop" status="Beta" icon="📉" type="健康" description="恢复与压力日志。" />
  <AdapterCard title="Oura" package_name="@idiomark/adapter-oura" status="Beta" icon="💍" type="健康" description="睡眠与状态备注。" />
</div>

## 论坛与问答

<div className="row">
  <AdapterCard title="Reddit" package_name="@idiomark/adapter-reddit" status="Beta" icon="🤖" type="论坛" description="帖子和评论。" />
  <AdapterCard title="Quora" package_name="@idiomark/adapter-quora" status="Beta" icon="❓" type="问答" description="回答和提问。" />
  <AdapterCard title="Discourse" package_name="@idiomark/adapter-discourse" status="Beta" icon="💬" type="论坛" description="论坛讨论。" />
  <AdapterCard title="XenForo" package_name="@idiomark/adapter-xenforo" status="Beta" icon="✖️" type="论坛" description="社区论坛帖子。" />
  <AdapterCard title="phpBB" package_name="@idiomark/adapter-phpbb" status="Beta" icon="🐘" type="论坛" description="传统论坛存档。" />
  <AdapterCard title="TripAdvisor" package_name="@idiomark/adapter-tripadvisor" status="Beta" icon="✈️" type="点评" description="旅行点评。" />
  <AdapterCard title="Yelp" package_name="@idiomark/adapter-yelp" status="Beta" icon="⭐" type="点评" description="本地商家评论。" />
  <AdapterCard title="AskFM" package_name="@idiomark/adapter-askfm" status="Beta" icon="🗣️" type="问答" description="问答互动。" />
</div>

<br/>

<div className="hero hero--primary" style={{ borderRadius: '12px', background: 'var(--ifm-background-surface-color)', color: 'var(--ifm-font-color-base)', border: '1px solid var(--ifm-color-emphasis-200)' }}>
  <div className="container">
    <h2 className="hero__title" style={{ fontSize: '2rem', marginBottom: '1rem', background: 'none', color: 'var(--ifm-color-primary)', textShadow: 'none' }}>没有找到你的平台？</h2>
    <p className="hero__subtitle" style={{ color: 'var(--ifm-color-emphasis-700)', fontSize: '1.1rem' }}>
      Idiomark 适配器框架让你能够轻松为任何平台添加支持。
    </p>
    <div>
      <Link to="/adapter-framework" className="button button--primary button--lg">
        构建适配器
      </Link>
    </div>
  </div>
</div>
