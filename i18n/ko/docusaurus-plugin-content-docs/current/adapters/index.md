---
title: Adapter Ecosystem
description: Idiomark가 지원하는 50개 이상의 플랫폼 어댑터를 살펴보세요.
slug: /adapters
sidebar_label: Adapter Overview
sidebar_position: 1
---

# 어댑터 생태계

디지털 라이프를 연결하세요. 소셜, 개발자, 게이밍, 전문 플랫폼 전반에서 **50개 이상의 검증된 핵심 어댑터**를 지원합니다.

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

## 소셜 & 커뮤니케이션

<div className="row">
  <AdapterCard title="Twitter / X" package_name="@idiomark/adapter-twitter" status="Stable" icon="𝕏" type="Social" description="트윗, 답글, 좋아요, 글쓰기 패턴." />
  <AdapterCard title="Bluesky" package_name="@idiomark/adapter-bluesky" status="Beta" icon="🦋" type="Social" description="ATP를 통한 분산형 소셜 그래프와 포스트." />
  <AdapterCard title="Discord" package_name="@idiomark/adapter-discord" status="Beta" icon="💬" type="Chat" description="서버 채팅 로그와 상호작용 히스토리." />
  <AdapterCard title="Telegram" package_name="@idiomark/adapter-telegram" status="Beta" icon="✈️" type="Chat" description="저장된 메시지와 채널 히스토리 내보내기." />
  <AdapterCard title="Slack" package_name="@idiomark/adapter-slack" status="Beta" icon="💼" type="Chat" description="직장 커뮤니케이션 스타일 분석." />
  <AdapterCard title="WhatsApp" package_name="@idiomark/adapter-whatsapp" status="Beta" icon="📞" type="Chat" description="내보낸 채팅 히스토리 처리." />
  <AdapterCard title="Signal" package_name="@idiomark/adapter-signal" status="Beta" icon="🔒" type="Chat" description="보안 메시지 내보내기 분석." />
  <AdapterCard title="Instagram" package_name="@idiomark/adapter-instagram" status="Beta" icon="📸" type="Social" description="캡션, 댓글, 비주얼 선호도." />
  <AdapterCard title="TikTok" package_name="@idiomark/adapter-tiktok" status="Beta" icon="🎵" type="Social" description="영상 캡션과 참여 패턴." />
  <AdapterCard title="Facebook" package_name="@idiomark/adapter-facebook" status="Beta" icon="📘" type="Social" description="포스트 히스토리와 그룹 상호작용." />
  <AdapterCard title="Threads" package_name="@idiomark/adapter-threads" status="Beta" icon="🧵" type="Social" description="스레드 토론과 답글." />
  <AdapterCard title="Snapchat" package_name="@idiomark/adapter-snapchat" status="Beta" icon="👻" type="Social" description="채팅과 메모리 메타데이터." />
  <AdapterCard title="Mastodon" package_name="@idiomark/adapter-mastodon" status="Stable" icon="🐘" type="Social" description="ActivityPub 분산형 소셜 데이터." />
  <AdapterCard title="Tumblr" package_name="@idiomark/adapter-tumblr" status="Beta" icon="t" type="Social" description="블로그 포스트와 리블로그 체인." />
</div>

## 개발자 & 테크

<div className="row">
  <AdapterCard title="GitHub" package_name="@idiomark/adapter-github" status="Stable" icon="🐙" type="Code" description="커밋 메시지, PR, 코드 댓글." />
  <AdapterCard title="GitLab" package_name="@idiomark/adapter-gitlab" status="Stable" icon="🦊" type="Code" description="MR, 이슈, 리포지토리 활동." />
  <AdapterCard title="StackExchange" package_name="@idiomark/adapter-stackexchange" status="Stable" icon="🥞" type="Q&A" description="StackOverflow 답변과 기술 설명." />
  <AdapterCard title="HackerNews" package_name="@idiomark/adapter-hackernews" status="Stable" icon="Y" type="Social" description="댓글과 제출물 히스토리." />
  <AdapterCard title="Dev.to" package_name="@idiomark/adapter-devto" status="Stable" icon="DEV" type="Blog" description="기술 아티클과 토론." />
  <AdapterCard title="LeetCode" package_name="@idiomark/adapter-leetcode" status="Beta" icon="💻" type="Code" description="문제 해결 패턴과 토론." />
  <AdapterCard title="Codewars" package_name="@idiomark/adapter-codewars" status="Beta" icon="🥋" type="Code" description="카타 풀이와 코드 스타일." />
  <AdapterCard title="Bitbucket" package_name="@idiomark/adapter-bitbucket" status="Beta" icon="🗑️" type="Code" description="리포지토리 커밋과 PR." />
  <AdapterCard title="Codeberg" package_name="@idiomark/adapter-codeberg" status="Beta" icon="🗻" type="Code" description="Gitea 기반 리포지토리 활동." />
</div>

## 전문직 & 생산성

<div className="row">
  <AdapterCard title="LinkedIn" package_name="@idiomark/adapter-linkedin" status="Beta" icon="👔" type="Professional" description="포스트, 아티클, 경력 이력." />
  <AdapterCard title="Notion" package_name="@idiomark/adapter-notion" status="Beta" icon="📓" type="Unstructured" description="지식 베이스와 글쓰기 스타일." />
  <AdapterCard title="Gmail" package_name="@idiomark/adapter-gmail" status="Beta" icon="📧" type="Email" description="보낸 이메일의 글쓰기 패턴 (프라이버시 우선)." />
  <AdapterCard title="Outlook" package_name="@idiomark/adapter-outlook" status="Beta" icon="📨" type="Email" description="이메일 커뮤니케이션 스타일 분석." />
  <AdapterCard title="Behance" package_name="@idiomark/adapter-behance" status="Beta" icon="🎨" type="Portfolio" description="프로젝트 설명과 창의적 스타일." />
</div>

## 콘텐츠 & 미디어

<div className="row">
  <AdapterCard title="YouTube" package_name="@idiomark/adapter-youtube" status="Beta" icon="▶️" type="Video" description="영상 자막과 댓글 답글." />
  <AdapterCard title="Twitch" package_name="@idiomark/adapter-twitch" status="Beta" icon="📺" type="Live" description="채팅 로그와 스트림 메타데이터." />
  <AdapterCard title="Medium" package_name="@idiomark/adapter-medium" status="Beta" icon="📝" type="Blog" description="아티클과 하이라이트." />
  <AdapterCard title="Substack" package_name="@idiomark/adapter-substack" status="Beta" icon="📰" type="Newsletter" description="뉴스레터 호수와 댓글." />
  <AdapterCard title="Spotify" package_name="@idiomark/adapter-spotify" status="Beta" icon="🎧" type="Music" description="청취 히스토리와 플레이리스트." />
  <AdapterCard title="SoundCloud" package_name="@idiomark/adapter-soundcloud" status="Beta" icon="☁️" type="Audio" description="트랙 댓글과 업로드." />
  <AdapterCard title="Vimeo" package_name="@idiomark/adapter-vimeo" status="Beta" icon="v" type="Video" description="영상 포트폴리오와 댓글." />
  <AdapterCard title="Pinterest" package_name="@idiomark/adapter-pinterest" status="Beta" icon="📌" type="Visual" description="보드 구성과 캡션." />
  <AdapterCard title="Flickr" package_name="@idiomark/adapter-flickr" status="Beta" icon="📷" type="Photo" description="사진 설명과 댓글." />
  <AdapterCard title="Letterboxd" package_name="@idiomark/adapter-letterboxd" status="Beta" icon="🎬" type="Reviews" description="영화 리뷰와 리스트." />
  <AdapterCard title="Goodreads" package_name="@idiomark/adapter-goodreads" status="Beta" icon="📚" type="Reviews" description="도서 리뷰와 서재." />
</div>

## 게이밍

<div className="row">
  <AdapterCard title="Steam" package_name="@idiomark/adapter-steam" status="Beta" icon="🎮" type="Platform" description="게임 리뷰와 플레이 히스토리." />
  <AdapterCard title="Discord" package_name="@idiomark/adapter-discord" status="Beta" icon="💬" type="Chat" description="게이밍 커뮤니티 상호작용." />
  <AdapterCard title="Twitch" package_name="@idiomark/adapter-twitch" status="Beta" icon="📺" type="Live" description="스트림 채팅 로그." />
  <AdapterCard title="Minecraft" package_name="@idiomark/adapter-minecraft" status="Beta" icon="⛏️" type="Game" description="서버 채팅 로그." />
  <AdapterCard title="Roblox" package_name="@idiomark/adapter-roblox" status="Beta" icon="🟥" type="Game" description="메시지와 게임 제작 활동." />
  <AdapterCard title="Epic Games" package_name="@idiomark/adapter-epic-games" status="Beta" icon="⚔️" type="Platform" description="플레이 히스토리와 소셜." />
  <AdapterCard title="Xbox" package_name="@idiomark/adapter-xbox" status="Beta" icon="❎" type="Platform" description="업적과 메시지." />
  <AdapterCard title="Fortnite" package_name="@idiomark/adapter-fortnite" status="Beta" icon="🏰" type="Game" description="통계와 스쿼드 커뮤니케이션." />
  <AdapterCard title="VRChat" package_name="@idiomark/adapter-vrchat" status="Beta" icon="🕶️" type="Social VR" description="월드 방문과 상호작용 로그." />
</div>

## 헬스 & 피지컬

<div className="row">
  <AdapterCard title="Strava" package_name="@idiomark/adapter-strava" status="Beta" icon="🏃" type="Fitness" description="활동 설명과 kudos." />
  <AdapterCard title="Fitbit" package_name="@idiomark/adapter-fitbit" status="Beta" icon="⌚" type="Health" description="활동 패턴." />
  <AdapterCard title="Whoop" package_name="@idiomark/adapter-whoop" status="Beta" icon="📉" type="Health" description="회복과 스트레인 저널." />
  <AdapterCard title="Oura" package_name="@idiomark/adapter-oura" status="Beta" icon="💍" type="Health" description="수면과 컨디션 노트." />
</div>

## 포럼 & Q&A

<div className="row">
  <AdapterCard title="Reddit" package_name="@idiomark/adapter-reddit" status="Beta" icon="🤖" type="Forum" description="포스트와 댓글." />
  <AdapterCard title="Quora" package_name="@idiomark/adapter-quora" status="Beta" icon="❓" type="Q&A" description="답변과 질문." />
  <AdapterCard title="Discourse" package_name="@idiomark/adapter-discourse" status="Beta" icon="💬" type="Forum" description="포럼 토론." />
  <AdapterCard title="XenForo" package_name="@idiomark/adapter-xenforo" status="Beta" icon="✖️" type="Forum" description="커뮤니티 포럼 게시물." />
  <AdapterCard title="phpBB" package_name="@idiomark/adapter-phpbb" status="Beta" icon="🐘" type="Forum" description="레거시 포럼 아카이브." />
  <AdapterCard title="TripAdvisor" package_name="@idiomark/adapter-tripadvisor" status="Beta" icon="✈️" type="Reviews" description="여행 리뷰." />
  <AdapterCard title="Yelp" package_name="@idiomark/adapter-yelp" status="Beta" icon="⭐" type="Reviews" description="로컬 비즈니스 리뷰." />
  <AdapterCard title="AskFM" package_name="@idiomark/adapter-askfm" status="Beta" icon="🗣️" type="Q&A" description="Q&A 상호작용." />
</div>

<br/>

<div className="hero hero--primary" style={{ borderRadius: '12px', background: 'var(--ifm-background-surface-color)', color: 'var(--ifm-font-color-base)', border: '1px solid var(--ifm-color-emphasis-200)' }}>
  <div className="container">
    <h2 className="hero__title" style={{ fontSize: '2rem', marginBottom: '1rem', background: 'none', color: 'var(--ifm-color-primary)', textShadow: 'none' }}>원하는 플랫폼이 없으신가요?</h2>
    <p className="hero__subtitle" style={{ color: 'var(--ifm-color-emphasis-700)', fontSize: '1.1rem' }}>
      Idiomark Adapter Framework를 사용하면 어떤 플랫폼이든 쉽게 지원을 추가할 수 있습니다.
    </p>
    <div>
      <Link to="/adapter-framework" className="button button--primary button--lg">
        어댑터 만들기
      </Link>
    </div>
  </div>
</div>
