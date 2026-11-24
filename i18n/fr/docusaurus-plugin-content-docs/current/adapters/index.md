---
title: Écosystème d'adaptateurs
description: Découvrez les 50+ adaptateurs de plateformes pris en charge par Idiomark.
slug: /adapters
sidebar_label: Aperçu des adaptateurs
sidebar_position: 1
---

# Écosystème d'adaptateurs

Connectez votre vie numérique. Nous prenons en charge **plus de 50 adaptateurs principaux vérifiés** couvrant les plateformes sociales, de développement, de jeux et professionnelles.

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
             Voir la doc
           </Link>
        </div>
      </div>
    </div>
  </div>
);

## Social et communication

<div className="row">
  <AdapterCard title="Twitter / X" package_name="@idiomark/adapter-twitter" status="Stable" icon="𝕏" type="Social" description="Tweets, réponses, likes et schémas d'écriture." />
  <AdapterCard title="Bluesky" package_name="@idiomark/adapter-bluesky" status="Beta" icon="🦋" type="Social" description="Graphe social décentralisé et publications via ATP." />
  <AdapterCard title="Discord" package_name="@idiomark/adapter-discord" status="Beta" icon="💬" type="Chat" description="Journaux de chat de serveur et historique d'interactions." />
  <AdapterCard title="Telegram" package_name="@idiomark/adapter-telegram" status="Beta" icon="✈️" type="Chat" description="Messages enregistrés et export de l'historique des canaux." />
  <AdapterCard title="Slack" package_name="@idiomark/adapter-slack" status="Beta" icon="💼" type="Chat" description="Analyse du style de communication au travail." />
  <AdapterCard title="WhatsApp" package_name="@idiomark/adapter-whatsapp" status="Beta" icon="📞" type="Chat" description="Traitement de l'historique de chat exporté." />
  <AdapterCard title="Signal" package_name="@idiomark/adapter-signal" status="Beta" icon="🔒" type="Chat" description="Analyse de l'export de messages sécurisés." />
  <AdapterCard title="Instagram" package_name="@idiomark/adapter-instagram" status="Beta" icon="📸" type="Social" description="Légendes, commentaires et préférences visuelles." />
  <AdapterCard title="TikTok" package_name="@idiomark/adapter-tiktok" status="Beta" icon="🎵" type="Social" description="Légendes vidéo et schémas d'engagement." />
  <AdapterCard title="Facebook" package_name="@idiomark/adapter-facebook" status="Beta" icon="📘" type="Social" description="Historique de publications et interactions de groupe." />
  <AdapterCard title="Threads" package_name="@idiomark/adapter-threads" status="Beta" icon="🧵" type="Social" description="Discussions en thread et réponses." />
  <AdapterCard title="Snapchat" package_name="@idiomark/adapter-snapchat" status="Beta" icon="👻" type="Social" description="Métadonnées de chats et de souvenirs." />
  <AdapterCard title="Mastodon" package_name="@idiomark/adapter-mastodon" status="Stable" icon="🐘" type="Social" description="Données sociales décentralisées ActivityPub." />
  <AdapterCard title="Tumblr" package_name="@idiomark/adapter-tumblr" status="Beta" icon="t" type="Social" description="Articles de blog et chaînes de reblog." />
</div>

## Développement et tech

<div className="row">
  <AdapterCard title="GitHub" package_name="@idiomark/adapter-github" status="Stable" icon="🐙" type="Code" description="Messages de commit, PRs et commentaires de code." />
  <AdapterCard title="GitLab" package_name="@idiomark/adapter-gitlab" status="Stable" icon="🦊" type="Code" description="MRs, issues et activité des dépôts." />
  <AdapterCard title="StackExchange" package_name="@idiomark/adapter-stackexchange" status="Stable" icon="🥞" type="Q&A" description="Réponses StackOverflow et explications techniques." />
  <AdapterCard title="HackerNews" package_name="@idiomark/adapter-hackernews" status="Stable" icon="Y" type="Social" description="Commentaires et historique de soumissions." />
  <AdapterCard title="Dev.to" package_name="@idiomark/adapter-devto" status="Stable" icon="DEV" type="Blog" description="Articles techniques et discussions." />
  <AdapterCard title="LeetCode" package_name="@idiomark/adapter-leetcode" status="Beta" icon="💻" type="Code" description="Schémas de résolution de problèmes et discussions." />
  <AdapterCard title="Codewars" package_name="@idiomark/adapter-codewars" status="Beta" icon="🥋" type="Code" description="Solutions de kata et style de code." />
  <AdapterCard title="Bitbucket" package_name="@idiomark/adapter-bitbucket" status="Beta" icon="🗑️" type="Code" description="Commits de dépôts et PRs." />
  <AdapterCard title="Codeberg" package_name="@idiomark/adapter-codeberg" status="Beta" icon="🗻" type="Code" description="Activité de dépôts basée sur Gitea." />
</div>

## Professionnel et productivité

<div className="row">
  <AdapterCard title="LinkedIn" package_name="@idiomark/adapter-linkedin" status="Beta" icon="👔" type="Professional" description="Publications, articles et parcours professionnel." />
  <AdapterCard title="Notion" package_name="@idiomark/adapter-notion" status="Beta" icon="📓" type="Unstructured" description="Base de connaissances et style d'écriture." />
  <AdapterCard title="Gmail" package_name="@idiomark/adapter-gmail" status="Beta" icon="📧" type="Email" description="Schémas d'écriture des e-mails envoyés (confidentialité d'abord)." />
  <AdapterCard title="Outlook" package_name="@idiomark/adapter-outlook" status="Beta" icon="📨" type="Email" description="Analyse du style de communication par e-mail." />
  <AdapterCard title="Behance" package_name="@idiomark/adapter-behance" status="Beta" icon="🎨" type="Portfolio" description="Descriptions de projets et style créatif." />
</div>

## Contenu et médias

<div className="row">
  <AdapterCard title="YouTube" package_name="@idiomark/adapter-youtube" status="Beta" icon="▶️" type="Video" description="Transcriptions vidéo et réponses en commentaires." />
  <AdapterCard title="Twitch" package_name="@idiomark/adapter-twitch" status="Beta" icon="📺" type="Live" description="Journaux de chat et métadonnées de stream." />
  <AdapterCard title="Medium" package_name="@idiomark/adapter-medium" status="Beta" icon="📝" type="Blog" description="Articles et surlignages." />
  <AdapterCard title="Substack" package_name="@idiomark/adapter-substack" status="Beta" icon="📰" type="Newsletter" description="Numéros de newsletter et commentaires." />
  <AdapterCard title="Spotify" package_name="@idiomark/adapter-spotify" status="Beta" icon="🎧" type="Music" description="Historique d'écoute et playlists." />
  <AdapterCard title="SoundCloud" package_name="@idiomark/adapter-soundcloud" status="Beta" icon="☁️" type="Audio" description="Commentaires de pistes et téléversements." />
  <AdapterCard title="Vimeo" package_name="@idiomark/adapter-vimeo" status="Beta" icon="v" type="Video" description="Portfolio vidéo et commentaires." />
  <AdapterCard title="Pinterest" package_name="@idiomark/adapter-pinterest" status="Beta" icon="📌" type="Visual" description="Organisation des boards et légendes." />
  <AdapterCard title="Flickr" package_name="@idiomark/adapter-flickr" status="Beta" icon="📷" type="Photo" description="Descriptions de photos et commentaires." />
  <AdapterCard title="Letterboxd" package_name="@idiomark/adapter-letterboxd" status="Beta" icon="🎬" type="Reviews" description="Critiques de films et listes." />
  <AdapterCard title="Goodreads" package_name="@idiomark/adapter-goodreads" status="Beta" icon="📚" type="Reviews" description="Critiques de livres et étagères." />
</div>

## Jeux

<div className="row">
  <AdapterCard title="Steam" package_name="@idiomark/adapter-steam" status="Beta" icon="🎮" type="Platform" description="Avis de jeux et historique de jeu." />
  <AdapterCard title="Discord" package_name="@idiomark/adapter-discord" status="Beta" icon="💬" type="Chat" description="Interactions communautaires de joueurs." />
  <AdapterCard title="Twitch" package_name="@idiomark/adapter-twitch" status="Beta" icon="📺" type="Live" description="Journaux de chat de stream." />
  <AdapterCard title="Minecraft" package_name="@idiomark/adapter-minecraft" status="Beta" icon="⛏️" type="Game" description="Journaux de chat de serveur." />
  <AdapterCard title="Roblox" package_name="@idiomark/adapter-roblox" status="Beta" icon="🟥" type="Game" description="Messages et activité de création de jeux." />
  <AdapterCard title="Epic Games" package_name="@idiomark/adapter-epic-games" status="Beta" icon="⚔️" type="Platform" description="Historique de jeu et social." />
  <AdapterCard title="Xbox" package_name="@idiomark/adapter-xbox" status="Beta" icon="❎" type="Platform" description="Succès et messages." />
  <AdapterCard title="Fortnite" package_name="@idiomark/adapter-fortnite" status="Beta" icon="🏰" type="Game" description="Statistiques et communications d'escouade." />
  <AdapterCard title="VRChat" package_name="@idiomark/adapter-vrchat" status="Beta" icon="🕶️" type="Social VR" description="Visites de mondes et journaux d'interactions." />
</div>

## Santé et physique

<div className="row">
  <AdapterCard title="Strava" package_name="@idiomark/adapter-strava" status="Beta" icon="🏃" type="Fitness" description="Descriptions d'activités et kudos." />
  <AdapterCard title="Fitbit" package_name="@idiomark/adapter-fitbit" status="Beta" icon="⌚" type="Health" description="Schémas d'activité." />
  <AdapterCard title="Whoop" package_name="@idiomark/adapter-whoop" status="Beta" icon="📉" type="Health" description="Journaux de récupération et de strain." />
  <AdapterCard title="Oura" package_name="@idiomark/adapter-oura" status="Beta" icon="💍" type="Health" description="Notes de sommeil et de readiness." />
</div>

## Forums et Q&A

<div className="row">
  <AdapterCard title="Reddit" package_name="@idiomark/adapter-reddit" status="Beta" icon="🤖" type="Forum" description="Publications et commentaires." />
  <AdapterCard title="Quora" package_name="@idiomark/adapter-quora" status="Beta" icon="❓" type="Q&A" description="Réponses et questions." />
  <AdapterCard title="Discourse" package_name="@idiomark/adapter-discourse" status="Beta" icon="💬" type="Forum" description="Discussions de forum." />
  <AdapterCard title="XenForo" package_name="@idiomark/adapter-xenforo" status="Beta" icon="✖️" type="Forum" description="Publications de forums communautaires." />
  <AdapterCard title="phpBB" package_name="@idiomark/adapter-phpbb" status="Beta" icon="🐘" type="Forum" description="Archives de forums historiques." />
  <AdapterCard title="TripAdvisor" package_name="@idiomark/adapter-tripadvisor" status="Beta" icon="✈️" type="Reviews" description="Avis de voyage." />
  <AdapterCard title="Yelp" package_name="@idiomark/adapter-yelp" status="Beta" icon="⭐" type="Reviews" description="Avis de commerces locaux." />
  <AdapterCard title="AskFM" package_name="@idiomark/adapter-askfm" status="Beta" icon="🗣️" type="Q&A" description="Interactions questions/réponses." />
</div>

<br/>

<div className="hero hero--primary" style={{ borderRadius: '12px', background: 'var(--ifm-background-surface-color)', color: 'var(--ifm-font-color-base)', border: '1px solid var(--ifm-color-emphasis-200)' }}>
  <div className="container">
    <h2 className="hero__title" style={{ fontSize: '2rem', marginBottom: '1rem', background: 'none', color: 'var(--ifm-color-primary)', textShadow: 'none' }}>Votre plateforme n'est pas répertoriée ?</h2>
    <p className="hero__subtitle" style={{ color: 'var(--ifm-color-emphasis-700)', fontSize: '1.1rem' }}>
      Le Idiomark Adapter Framework facilite l'ajout de la prise en charge de n'importe quelle plateforme.
    </p>
    <div>
      <Link to="/adapter-framework" className="button button--primary button--lg">
        Créer un adaptateur
      </Link>
    </div>
  </div>
</div>
