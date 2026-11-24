---
title: Adapter-Ökosystem
description: Entdecken Sie die 50+ unterstützten Plattform-Adapter für Idiomark.
slug: /adapters
sidebar_label: Adapter-Übersicht
sidebar_position: 1
---

# Adapter-Ökosystem

Verbinden Sie Ihr digitales Leben. Wir unterstützen **50+ verifizierte Kern-Adapter** über soziale, Entwickler-, Gaming- und Berufsplattformen hinweg.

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
             Docs ansehen
           </Link>
        </div>
      </div>
    </div>
  </div>
);

## Sozial & Kommunikation

<div className="row">
  <AdapterCard title="Twitter / X" package_name="@idiomark/adapter-twitter" status="Stable" icon="𝕏" type="Sozial" description="Tweets, Antworten, Likes und Schreibmuster." />
  <AdapterCard title="Bluesky" package_name="@idiomark/adapter-bluesky" status="Beta" icon="🦋" type="Sozial" description="Dezentraler sozialer Graph und Beiträge via ATP." />
  <AdapterCard title="Discord" package_name="@idiomark/adapter-discord" status="Beta" icon="💬" type="Chat" description="Server-Chatverläufe und Interaktionshistorie." />
  <AdapterCard title="Telegram" package_name="@idiomark/adapter-telegram" status="Beta" icon="✈️" type="Chat" description="Export gespeicherter Nachrichten und Kanalhistorie." />
  <AdapterCard title="Slack" package_name="@idiomark/adapter-slack" status="Beta" icon="💼" type="Chat" description="Analyse des Kommunikationsstils am Arbeitsplatz." />
  <AdapterCard title="WhatsApp" package_name="@idiomark/adapter-whatsapp" status="Beta" icon="📞" type="Chat" description="Verarbeitung exportierter Chatverläufe." />
  <AdapterCard title="Signal" package_name="@idiomark/adapter-signal" status="Beta" icon="🔒" type="Chat" description="Analyse sicherer Nachrichtenexporte." />
  <AdapterCard title="Instagram" package_name="@idiomark/adapter-instagram" status="Beta" icon="📸" type="Sozial" description="Untertitel, Kommentare und visuelle Präferenzen." />
  <AdapterCard title="TikTok" package_name="@idiomark/adapter-tiktok" status="Beta" icon="🎵" type="Sozial" description="Video-Untertitel und Engagement-Muster." />
  <AdapterCard title="Facebook" package_name="@idiomark/adapter-facebook" status="Beta" icon="📘" type="Sozial" description="Beitragsverlauf und Gruppeninteraktionen." />
  <AdapterCard title="Threads" package_name="@idiomark/adapter-threads" status="Beta" icon="🧵" type="Sozial" description="Thread-Diskussionen und Antworten." />
  <AdapterCard title="Snapchat" package_name="@idiomark/adapter-snapchat" status="Beta" icon="👻" type="Sozial" description="Chat- und Memory-Metadaten." />
  <AdapterCard title="Mastodon" package_name="@idiomark/adapter-mastodon" status="Stable" icon="🐘" type="Sozial" description="Dezentrale ActivityPub-Sozialdaten." />
  <AdapterCard title="Tumblr" package_name="@idiomark/adapter-tumblr" status="Beta" icon="t" type="Sozial" description="Blogbeiträge und Reblog-Ketten." />
</div>

## Entwickler & Technik

<div className="row">
  <AdapterCard title="GitHub" package_name="@idiomark/adapter-github" status="Stable" icon="🐙" type="Code" description="Commit-Nachrichten, PRs und Codekommentare." />
  <AdapterCard title="GitLab" package_name="@idiomark/adapter-gitlab" status="Stable" icon="🦊" type="Code" description="MRs, Issues und Repository-Aktivität." />
  <AdapterCard title="StackExchange" package_name="@idiomark/adapter-stackexchange" status="Stable" icon="🥞" type="Q&A" description="StackOverflow-Antworten und technische Erklärungen." />
  <AdapterCard title="HackerNews" package_name="@idiomark/adapter-hackernews" status="Stable" icon="Y" type="Sozial" description="Kommentar- und Submission-Historie." />
  <AdapterCard title="Dev.to" package_name="@idiomark/adapter-devto" status="Stable" icon="DEV" type="Blog" description="Technische Artikel und Diskussionen." />
  <AdapterCard title="LeetCode" package_name="@idiomark/adapter-leetcode" status="Beta" icon="💻" type="Code" description="Muster bei der Problemlösung und Diskussionen." />
  <AdapterCard title="Codewars" package_name="@idiomark/adapter-codewars" status="Beta" icon="🥋" type="Code" description="Kata-Lösungen und Code-Stil." />
  <AdapterCard title="Bitbucket" package_name="@idiomark/adapter-bitbucket" status="Beta" icon="🗑️" type="Code" description="Repository-Commits und PRs." />
  <AdapterCard title="Codeberg" package_name="@idiomark/adapter-codeberg" status="Beta" icon="🗻" type="Code" description="Repository-Aktivität auf Gitea-Basis." />
</div>

## Beruf & Produktivität

<div className="row">
  <AdapterCard title="LinkedIn" package_name="@idiomark/adapter-linkedin" status="Beta" icon="👔" type="Beruflich" description="Beiträge, Artikel und Berufserfahrung." />
  <AdapterCard title="Notion" package_name="@idiomark/adapter-notion" status="Beta" icon="📓" type="Unstrukturiert" description="Wissensbasis und Schreibstil." />
  <AdapterCard title="Gmail" package_name="@idiomark/adapter-gmail" status="Beta" icon="📧" type="E-Mail" description="Schreibmuster gesendeter E-Mails (Privacy first)." />
  <AdapterCard title="Outlook" package_name="@idiomark/adapter-outlook" status="Beta" icon="📨" type="E-Mail" description="Analyse des E-Mail-Kommunikationsstils." />
  <AdapterCard title="Behance" package_name="@idiomark/adapter-behance" status="Beta" icon="🎨" type="Portfolio" description="Projektbeschreibungen und kreativer Stil." />
</div>

## Inhalte & Medien

<div className="row">
  <AdapterCard title="YouTube" package_name="@idiomark/adapter-youtube" status="Beta" icon="▶️" type="Video" description="Video-Transkripte und Kommentarantworten." />
  <AdapterCard title="Twitch" package_name="@idiomark/adapter-twitch" status="Beta" icon="📺" type="Live" description="Chatverläufe und Stream-Metadaten." />
  <AdapterCard title="Medium" package_name="@idiomark/adapter-medium" status="Beta" icon="📝" type="Blog" description="Artikel und Highlights." />
  <AdapterCard title="Substack" package_name="@idiomark/adapter-substack" status="Beta" icon="📰" type="Newsletter" description="Newsletter-Ausgaben und Kommentare." />
  <AdapterCard title="Spotify" package_name="@idiomark/adapter-spotify" status="Beta" icon="🎧" type="Musik" description="Hörhistorie und Playlists." />
  <AdapterCard title="SoundCloud" package_name="@idiomark/adapter-soundcloud" status="Beta" icon="☁️" type="Audio" description="Track-Kommentare und Uploads." />
  <AdapterCard title="Vimeo" package_name="@idiomark/adapter-vimeo" status="Beta" icon="v" type="Video" description="Video-Portfolio und Kommentare." />
  <AdapterCard title="Pinterest" package_name="@idiomark/adapter-pinterest" status="Beta" icon="📌" type="Visuell" description="Board-Organisation und Untertitel." />
  <AdapterCard title="Flickr" package_name="@idiomark/adapter-flickr" status="Beta" icon="📷" type="Foto" description="Fotobeschreibungen und Kommentare." />
  <AdapterCard title="Letterboxd" package_name="@idiomark/adapter-letterboxd" status="Beta" icon="🎬" type="Rezensionen" description="Filmrezensionen und Listen." />
  <AdapterCard title="Goodreads" package_name="@idiomark/adapter-goodreads" status="Beta" icon="📚" type="Rezensionen" description="Buchrezensionen und Regale." />
</div>

## Gaming

<div className="row">
  <AdapterCard title="Steam" package_name="@idiomark/adapter-steam" status="Beta" icon="🎮" type="Plattform" description="Spielrezensionen und Spielhistorie." />
  <AdapterCard title="Discord" package_name="@idiomark/adapter-discord" status="Beta" icon="💬" type="Chat" description="Interaktionen in Gaming-Communities." />
  <AdapterCard title="Twitch" package_name="@idiomark/adapter-twitch" status="Beta" icon="📺" type="Live" description="Stream-Chatverläufe." />
  <AdapterCard title="Minecraft" package_name="@idiomark/adapter-minecraft" status="Beta" icon="⛏️" type="Spiel" description="Server-Chatverläufe." />
  <AdapterCard title="Roblox" package_name="@idiomark/adapter-roblox" status="Beta" icon="🟥" type="Spiel" description="Nachrichten und Aktivität bei der Spielentwicklung." />
  <AdapterCard title="Epic Games" package_name="@idiomark/adapter-epic-games" status="Beta" icon="⚔️" type="Plattform" description="Spielhistorie und soziale Aktivität." />
  <AdapterCard title="Xbox" package_name="@idiomark/adapter-xbox" status="Beta" icon="❎" type="Plattform" description="Errungenschaften und Nachrichten." />
  <AdapterCard title="Fortnite" package_name="@idiomark/adapter-fortnite" status="Beta" icon="🏰" type="Spiel" description="Statistiken und Squad-Kommunikation." />
  <AdapterCard title="VRChat" package_name="@idiomark/adapter-vrchat" status="Beta" icon="🕶️" type="Social VR" description="World-Besuche und Interaktionsprotokolle." />
</div>

## Gesundheit & Körper

<div className="row">
  <AdapterCard title="Strava" package_name="@idiomark/adapter-strava" status="Beta" icon="🏃" type="Fitness" description="Aktivitätsbeschreibungen und Kudos." />
  <AdapterCard title="Fitbit" package_name="@idiomark/adapter-fitbit" status="Beta" icon="⌚" type="Gesundheit" description="Aktivitätsmuster." />
  <AdapterCard title="Whoop" package_name="@idiomark/adapter-whoop" status="Beta" icon="📉" type="Gesundheit" description="Erholungs- und Belastungstagebücher." />
  <AdapterCard title="Oura" package_name="@idiomark/adapter-oura" status="Beta" icon="💍" type="Gesundheit" description="Schlaf- und Bereitschaftsnotizen." />
</div>

## Foren & Q&A

<div className="row">
  <AdapterCard title="Reddit" package_name="@idiomark/adapter-reddit" status="Beta" icon="🤖" type="Forum" description="Beiträge und Kommentare." />
  <AdapterCard title="Quora" package_name="@idiomark/adapter-quora" status="Beta" icon="❓" type="Q&A" description="Antworten und Fragen." />
  <AdapterCard title="Discourse" package_name="@idiomark/adapter-discourse" status="Beta" icon="💬" type="Forum" description="Forumsdiskussionen." />
  <AdapterCard title="XenForo" package_name="@idiomark/adapter-xenforo" status="Beta" icon="✖️" type="Forum" description="Community-Forumsbeiträge." />
  <AdapterCard title="phpBB" package_name="@idiomark/adapter-phpbb" status="Beta" icon="🐘" type="Forum" description="Archive älterer Foren." />
  <AdapterCard title="TripAdvisor" package_name="@idiomark/adapter-tripadvisor" status="Beta" icon="✈️" type="Rezensionen" description="Reisebewertungen." />
  <AdapterCard title="Yelp" package_name="@idiomark/adapter-yelp" status="Beta" icon="⭐" type="Rezensionen" description="Bewertungen lokaler Unternehmen." />
  <AdapterCard title="AskFM" package_name="@idiomark/adapter-askfm" status="Beta" icon="🗣️" type="Q&A" description="Frage-Antwort-Interaktionen." />
</div>

<br/>

<div className="hero hero--primary" style={{ borderRadius: '12px', background: 'var(--ifm-background-surface-color)', color: 'var(--ifm-font-color-base)', border: '1px solid var(--ifm-color-emphasis-200)' }}>
  <div className="container">
    <h2 className="hero__title" style={{ fontSize: '2rem', marginBottom: '1rem', background: 'none', color: 'var(--ifm-color-primary)', textShadow: 'none' }}>Ihre Plattform nicht dabei?</h2>
    <p className="hero__subtitle" style={{ color: 'var(--ifm-color-emphasis-700)', fontSize: '1.1rem' }}>
      Das Idiomark Adapter Framework macht es einfach, Unterstützung für jede Plattform hinzuzufügen.
    </p>
    <div>
      <Link to="/adapter-framework" className="button button--primary button--lg">
        Adapter bauen
      </Link>
    </div>
  </div>
</div>
