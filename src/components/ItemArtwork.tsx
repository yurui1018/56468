import { useState } from 'react';
import type { ItemIconKey } from '../types/market';

interface ItemArtworkProps {
  iconKey: ItemIconKey;
  imageUrl?: string;
  alt: string;
  className?: string;
}

function FantasySvg({ iconKey }: { iconKey: ItemIconKey }) {
  switch (iconKey) {
    case 'blue_diamond':
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="bd-bg" cx="50%" cy="48%" r="55%">
              <stop offset="0%" stopColor="#1e3a6d" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#0f1726" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0b0d10" />
            </radialGradient>
            <linearGradient id="bd-top" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id="bd-side" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
          </defs>
          <rect width="160" height="160" fill="url(#bd-bg)" />
          <ellipse cx="80" cy="122" rx="44" ry="9" fill="#05070a" opacity="0.7" />
          <ellipse cx="80" cy="120" rx="38" ry="6.5" fill="none" stroke="#c89b54" strokeWidth="1.2" opacity="0.5" />
          <polygon points="50,52 110,52 128,74 80,118 32,74" fill="url(#bd-side)" stroke="#bfdbfe" strokeWidth="1" strokeOpacity="0.65" />
          <polygon points="50,52 110,52 96,74 64,74" fill="#dbeafe" opacity="0.82" />
          <polygon points="50,52 64,74 32,74" fill="url(#bd-top)" />
          <polygon points="110,52 128,74 96,74" fill="#2563eb" />
          <polygon points="32,74 64,74 80,118" fill="#1d4ed8" />
          <polygon points="64,74 96,74 80,118" fill="#60a5fa" opacity="0.9" />
          <polygon points="96,74 128,74 80,118" fill="#1e3a8a" />
          <path d="M58 55 L92 55" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </svg>
      );

    case 'adena_coin':
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="ad-bg" cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#423217" stopOpacity="0.9" />
              <stop offset="65%" stopColor="#161412" />
              <stop offset="100%" stopColor="#0b0d10" />
            </radialGradient>
            <linearGradient id="ad-gold" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#f7df9c" />
              <stop offset="40%" stopColor="#d4a24c" />
              <stop offset="78%" stopColor="#8c6222" />
              <stop offset="100%" stopColor="#5a3c11" />
            </linearGradient>
            <linearGradient id="ad-edge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6b4716" />
              <stop offset="50%" stopColor="#ecc875" />
              <stop offset="100%" stopColor="#5f3f12" />
            </linearGradient>
          </defs>
          <rect width="160" height="160" fill="url(#ad-bg)" />
          <ellipse cx="80" cy="126" rx="48" ry="10" fill="#050608" opacity="0.75" />
          {/* Back stacked coins */}
          <g transform="translate(36 86)">
            <ellipse cx="0" cy="14" rx="26" ry="9" fill="url(#ad-edge)" />
            <ellipse cx="0" cy="10" rx="26" ry="9" fill="url(#ad-gold)" stroke="#f8e6b4" strokeWidth="0.6" strokeOpacity="0.5" />
            <ellipse cx="0" cy="6" rx="26" ry="9" fill="url(#ad-edge)" />
            <ellipse cx="0" cy="2" rx="26" ry="9" fill="url(#ad-gold)" stroke="#f8e6b4" strokeWidth="0.6" strokeOpacity="0.5" />
          </g>
          <g transform="translate(122 92)">
            <ellipse cx="0" cy="12" rx="24" ry="8" fill="url(#ad-edge)" />
            <ellipse cx="0" cy="8" rx="24" ry="8" fill="url(#ad-gold)" stroke="#f8e6b4" strokeWidth="0.6" strokeOpacity="0.5" />
            <ellipse cx="0" cy="4" rx="24" ry="8" fill="url(#ad-edge)" />
            <ellipse cx="0" cy="0" rx="24" ry="8" fill="url(#ad-gold)" stroke="#f8e6b4" strokeWidth="0.6" strokeOpacity="0.5" />
          </g>
          {/* Main upright Royal Adena coin */}
          <circle cx="80" cy="76" r="39" fill="url(#ad-edge)" />
          <circle cx="80" cy="74" r="37" fill="url(#ad-gold)" stroke="#fef3c7" strokeWidth="1.2" strokeOpacity="0.65" />
          <circle cx="80" cy="74" r="30" fill="none" stroke="#5b3b10" strokeWidth="1.5" opacity="0.7" />
          <circle cx="80" cy="74" r="27" fill="none" stroke="#fae7b2" strokeWidth="0.7" opacity="0.5" />
          {/* Crown emblem inside coin */}
          <path
            d="M64 83 L66 64 L74 73 L80 58 L86 73 L94 64 L96 83 Z"
            fill="#5e3e12"
            opacity="0.85"
          />
          <rect x="64" y="85" width="32" height="4" rx="1" fill="#5e3e12" opacity="0.85" />
          <circle cx="80" cy="57" r="2.2" fill="#fef08a" opacity="0.9" />
          <path d="M54 55 Q68 42 86 41" fill="none" stroke="#fff7d6" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
        </svg>
      );

    case 'weapon_scroll':
    case 'custom_scroll':
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="ws-bg" cx="50%" cy="48%" r="58%">
              <stop offset="0%" stopColor="#3c2a1e" stopOpacity="0.85" />
              <stop offset="68%" stopColor="#141519" />
              <stop offset="100%" stopColor="#0b0d10" />
            </radialGradient>
            <linearGradient id="ws-paper" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e8d6b3" />
              <stop offset="55%" stopColor="#c9ae80" />
              <stop offset="100%" stopColor="#8d724c" />
            </linearGradient>
            <linearGradient id="ws-roll" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#b09164" />
              <stop offset="50%" stopColor="#f0e1c2" />
              <stop offset="100%" stopColor="#725937" />
            </linearGradient>
          </defs>
          <rect width="160" height="160" fill="url(#ws-bg)" />
          <ellipse cx="80" cy="126" rx="44" ry="8" fill="#050608" opacity="0.7" />
          <g transform="rotate(-12 80 80)">
            {/* Parchment body */}
            <rect x="44" y="42" width="72" height="76" rx="3" fill="url(#ws-paper)" stroke="#6e5434" strokeWidth="1" />
            {/* Rolled ends */}
            <rect x="38" y="34" width="84" height="14" rx="7" fill="url(#ws-roll)" stroke="#5c462a" strokeWidth="1" />
            <rect x="38" y="112" width="84" height="14" rx="7" fill="url(#ws-roll)" stroke="#5c462a" strokeWidth="1" />
            {/* Engraved sword sigil */}
            <path d="M80 54 L84 82 L80 94 L76 82 Z" fill="#8b261f" opacity="0.9" />
            <rect x="69" y="83" width="22" height="3.5" rx="1" fill="#8b261f" opacity="0.9" />
            <rect x="78.5" y="86" width="3" height="14" rx="1" fill="#6b1d17" />
            <circle cx="80" cy="102" r="2.5" fill="#c89b54" />
            {/* Arcane runes */}
            <path d="M55 62 H65 M55 70 H62 M95 62 H105 M98 70 H105" stroke="#5b4328" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
            <path d="M54 98 H68 M92 98 H106" stroke="#8b261f" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
            {/* Wax ribbon tie */}
            <circle cx="102" cy="96" r="8" fill="#8a1f1b" stroke="#d4a24c" strokeWidth="1" />
            <circle cx="102" cy="96" r="4.5" fill="none" stroke="#f2cf84" strokeWidth="0.8" opacity="0.8" />
          </g>
        </svg>
      );

    case 'armor_scroll':
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="as-bg" cx="50%" cy="48%" r="58%">
              <stop offset="0%" stopColor="#1c2f3f" stopOpacity="0.85" />
              <stop offset="68%" stopColor="#12151a" />
              <stop offset="100%" stopColor="#0b0d10" />
            </radialGradient>
            <linearGradient id="as-paper" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e6ddc8" />
              <stop offset="55%" stopColor="#bfb59a" />
              <stop offset="100%" stopColor="#7f7660" />
            </linearGradient>
            <linearGradient id="as-roll" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8d8267" />
              <stop offset="50%" stopColor="#efe8d5" />
              <stop offset="100%" stopColor="#5c5340" />
            </linearGradient>
          </defs>
          <rect width="160" height="160" fill="url(#as-bg)" />
          <ellipse cx="80" cy="126" rx="44" ry="8" fill="#050608" opacity="0.7" />
          <g transform="rotate(9 80 80)">
            <rect x="44" y="42" width="72" height="76" rx="3" fill="url(#as-paper)" stroke="#5b5342" strokeWidth="1" />
            <rect x="38" y="34" width="84" height="14" rx="7" fill="url(#as-roll)" stroke="#4c4536" strokeWidth="1" />
            <rect x="38" y="112" width="84" height="14" rx="7" fill="url(#as-roll)" stroke="#4c4536" strokeWidth="1" />
            {/* Shield emblem */}
            <path
              d="M80 55 L97 62 L95 82 C94 92 87 99 80 103 C73 99 66 92 65 82 L63 62 Z"
              fill="#234d73"
              stroke="#d4a24c"
              strokeWidth="1.4"
            />
            <path d="M80 60 V98 M68 74 H92" stroke="#93c5fd" strokeWidth="1.4" opacity="0.75" />
            <circle cx="58" cy="96" r="7.5" fill="#1e3a5f" stroke="#d4a24c" strokeWidth="1" />
          </g>
        </svg>
      );

    case 'thunder_sword':
    case 'custom_blade':
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="ts-bg" cx="52%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#1c3556" stopOpacity="0.92" />
              <stop offset="60%" stopColor="#10151e" />
              <stop offset="100%" stopColor="#090b0f" />
            </radialGradient>
            <linearGradient id="ts-blade" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e2f2ff" />
              <stop offset="35%" stopColor="#7ba4c7" />
              <stop offset="70%" stopColor="#354b66" />
              <stop offset="100%" stopColor="#1b2636" />
            </linearGradient>
            <linearGradient id="ts-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f2cf84" />
              <stop offset="50%" stopColor="#b8893c" />
              <stop offset="100%" stopColor="#5e4118" />
            </linearGradient>
            <filter id="ts-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect width="160" height="160" fill="url(#ts-bg)" />
          {/* Ambient energy arcs */}
          <path
            d="M44 102 L58 92 L53 84 L74 68 L70 59 L95 40 L92 31 L118 19"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="1.5"
            opacity="0.7"
            filter="url(#ts-glow)"
          />
          <path
            d="M66 108 L80 96 L87 99 L101 82 L97 73 L122 50 L129 45"
            fill="none"
            stroke="#bae6fd"
            strokeWidth="1.1"
            opacity="0.6"
            filter="url(#ts-glow)"
          />
          <g transform="rotate(45 80 80)">
            {/* Blade */}
            <polygon points="80,14 88,36 86,98 74,98 72,36" fill="url(#ts-blade)" stroke="#e0f2fe" strokeWidth="0.7" strokeOpacity="0.6" />
            <line x1="80" y1="18" x2="80" y2="95" stroke="#e0f2fe" strokeWidth="1.6" opacity="0.85" />
            <line x1="77" y1="42" x2="77" y2="90" stroke="#0f172a" strokeWidth="0.9" opacity="0.45" />
            {/* Lightning etched along blade */}
            <path d="M80 28 L84 42 L77 52 L83 66 L76 78 L80 90" fill="none" stroke="#7dd3fc" strokeWidth="1.3" filter="url(#ts-glow)" />
            {/* Crossguard */}
            <path d="M54 96 Q80 105 106 96 L102 104 Q80 112 58 104 Z" fill="url(#ts-gold)" stroke="#f8e3b0" strokeWidth="0.6" strokeOpacity="0.5" />
            <polygon points="80,92 85,101 80,109 75,101" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="0.8" />
            {/* Grip */}
            <rect x="75.5" y="106" width="9" height="28" rx="2" fill="#231c18" stroke="#6e5332" strokeWidth="0.8" />
            <path d="M75.5 112 L84.5 116 M75.5 119 L84.5 123 M75.5 126 L84.5 130" stroke="#c89b54" strokeWidth="1.2" opacity="0.8" />
            {/* Pommel */}
            <polygon points="80,132 88,139 80,147 72,139" fill="url(#ts-gold)" stroke="#f8e3b0" strokeWidth="0.6" />
            <circle cx="80" cy="139.5" r="2.8" fill="#7dd3fc" />
          </g>
        </svg>
      );

    case 'strength_ring':
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="sr-bg" cx="50%" cy="48%" r="58%">
              <stop offset="0%" stopColor="#4c1d18" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#161213" />
              <stop offset="100%" stopColor="#0b0d10" />
            </radialGradient>
            <linearGradient id="sr-gold" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#f5d388" />
              <stop offset="45%" stopColor="#c88d3a" />
              <stop offset="100%" stopColor="#5d3912" />
            </linearGradient>
            <radialGradient id="sr-gem" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fca5a5" />
              <stop offset="45%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#450a0a" />
            </radialGradient>
          </defs>
          <rect width="160" height="160" fill="url(#sr-bg)" />
          <ellipse cx="80" cy="124" rx="38" ry="8" fill="#050507" opacity="0.72" />
          {/* Ring band */}
          <ellipse cx="80" cy="88" rx="36" ry="30" fill="none" stroke="url(#sr-gold)" strokeWidth="14" />
          <ellipse cx="80" cy="88" rx="36" ry="30" fill="none" stroke="#fef3c7" strokeWidth="1" opacity="0.35" />
          <ellipse cx="80" cy="88" rx="29" ry="23" fill="none" stroke="#3e250c" strokeWidth="1.5" opacity="0.75" />
          {/* Crown setting */}
          <path d="M62 56 L68 42 L80 38 L92 42 L98 56 L88 64 L72 64 Z" fill="url(#sr-gold)" stroke="#fde68a" strokeWidth="0.8" strokeOpacity="0.6" />
          {/* Ruby stone */}
          <polygon points="80,35 94,48 80,62 66,48" fill="url(#sr-gem)" stroke="#fecaca" strokeWidth="0.9" strokeOpacity="0.7" />
          <polygon points="80,39 87,46 80,50 73,46" fill="#fee2e2" opacity="0.65" />
        </svg>
      );

    case 'polymorph_ring':
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="pr-bg" cx="50%" cy="48%" r="58%">
              <stop offset="0%" stopColor="#1a3a3d" stopOpacity="0.88" />
              <stop offset="65%" stopColor="#101518" />
              <stop offset="100%" stopColor="#0b0d10" />
            </radialGradient>
            <linearGradient id="pr-silver" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#e5e7eb" />
              <stop offset="45%" stopColor="#9ca3af" />
              <stop offset="100%" stopColor="#374151" />
            </linearGradient>
            <radialGradient id="pr-gem" cx="40%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#ccfbf1" />
              <stop offset="48%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#134e4a" />
            </radialGradient>
          </defs>
          <rect width="160" height="160" fill="url(#pr-bg)" />
          <ellipse cx="80" cy="124" rx="38" ry="8" fill="#050608" opacity="0.72" />
          {/* Silver rune circle aura */}
          <circle cx="80" cy="78" r="48" fill="none" stroke="#5eead4" strokeWidth="0.7" strokeDasharray="3 5" opacity="0.4" />
          <ellipse cx="80" cy="88" rx="35" ry="29" fill="none" stroke="url(#pr-silver)" strokeWidth="12" />
          <ellipse cx="80" cy="88" rx="35" ry="29" fill="none" stroke="#f9fafb" strokeWidth="1" opacity="0.35" />
          {/* Ornate wing bezel */}
          <path d="M55 60 L66 44 L80 39 L94 44 L105 60 L90 62 L80 68 L70 62 Z" fill="url(#pr-silver)" stroke="#e5e7eb" strokeWidth="0.6" />
          <ellipse cx="80" cy="49" rx="11" ry="14" fill="url(#pr-gem)" stroke="#99f6e4" strokeWidth="1" />
          <ellipse cx="77" cy="44" rx="4" ry="6" fill="#f0fdfa" opacity="0.6" />
        </svg>
      );

    case 'ancient_potion':
    case 'custom_potion':
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="ap-bg" cx="50%" cy="52%" r="58%">
              <stop offset="0%" stopColor="#4f171b" stopOpacity="0.9" />
              <stop offset="65%" stopColor="#161214" />
              <stop offset="100%" stopColor="#0b0d10" />
            </radialGradient>
            <radialGradient id="ap-liquid" cx="42%" cy="38%" r="68%">
              <stop offset="0%" stopColor="#ff8585" />
              <stop offset="40%" stopColor="#dc2626" />
              <stop offset="85%" stopColor="#7f1d1d" />
              <stop offset="100%" stopColor="#450a0a" />
            </radialGradient>
            <linearGradient id="ap-gold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8c6222" />
              <stop offset="50%" stopColor="#f5d994" />
              <stop offset="100%" stopColor="#734f1b" />
            </linearGradient>
          </defs>
          <rect width="160" height="160" fill="url(#ap-bg)" />
          <ellipse cx="80" cy="128" rx="34" ry="7" fill="#050507" opacity="0.72" />
          {/* Cork & bottle neck */}
          <rect x="70" y="29" width="20" height="13" rx="2" fill="#8b6239" stroke="#53381f" strokeWidth="1" />
          <rect x="66" y="40" width="28" height="8" rx="2" fill="url(#ap-gold)" />
          <path d="M68 48 L92 48 L90 62 C110 70 116 86 112 104 C109 118 96 126 80 126 C64 126 51 118 48 104 C44 86 50 70 70 62 Z" fill="rgba(226,232,240,0.1)" stroke="rgba(255,255,255,0.42)" strokeWidth="1.4" />
          {/* Glowing crimson elixir */}
          <path d="M55 82 C62 79 98 79 105 82 C110 92 108 104 103 111 C96 119 88 122 80 122 C72 122 64 119 57 111 C52 104 50 92 55 82 Z" fill="url(#ap-liquid)" />
          {/* Gold harness bands */}
          <path d="M50 92 Q80 100 110 92" fill="none" stroke="url(#ap-gold)" strokeWidth="2.5" opacity="0.85" />
          <path d="M68 62 Q80 67 92 62" fill="none" stroke="url(#ap-gold)" strokeWidth="2.5" opacity="0.85" />
          {/* Glass specular reflection */}
          <path d="M58 84 Q56 98 63 110" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
          <circle cx="71" cy="95" r="2.2" fill="#fecaca" opacity="0.7" />
          <circle cx="88" cy="107" r="1.8" fill="#fecaca" opacity="0.6" />
        </svg>
      );

    case 'sacred_stone':
    case 'custom_gem':
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="ss-bg" cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#3c3520" stopOpacity="0.88" />
              <stop offset="65%" stopColor="#14151a" />
              <stop offset="100%" stopColor="#0b0d10" />
            </radialGradient>
            <linearGradient id="ss-main" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="40%" stopColor="#e6c473" />
              <stop offset="78%" stopColor="#8c6d2f" />
              <stop offset="100%" stopColor="#423212" />
            </linearGradient>
          </defs>
          <rect width="160" height="160" fill="url(#ss-bg)" />
          <ellipse cx="80" cy="126" rx="40" ry="8" fill="#050608" opacity="0.75" />
          {/* Subtle sacred circle */}
          <circle cx="80" cy="76" r="46" fill="none" stroke="#e0b872" strokeWidth="0.9" opacity="0.35" />
          {/* Central crystal */}
          <polygon points="80,22 104,54 96,114 80,124 64,114 56,54" fill="url(#ss-main)" stroke="#fef9c3" strokeWidth="1" strokeOpacity="0.7" />
          <polygon points="80,22 104,54 80,72 56,54" fill="#fefce8" opacity="0.58" />
          <polygon points="80,72 104,54 96,114 80,124" fill="#a17b31" opacity="0.75" />
          <polygon points="56,54 80,72 80,124 64,114" fill="#d9b25f" opacity="0.65" />
          {/* Flanking shards */}
          <polygon points="44,72 56,64 60,114 48,118" fill="#c89b54" opacity="0.85" />
          <polygon points="116,74 104,66 100,114 112,118" fill="#9a722d" opacity="0.85" />
          <path d="M80 28 V116" stroke="#ffffff" strokeWidth="1.2" opacity="0.55" />
        </svg>
      );

    case 'custom_shield':
    default:
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="cs-bg" cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#26303d" />
              <stop offset="100%" stopColor="#0b0d10" />
            </radialGradient>
            <linearGradient id="cs-metal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="50%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>
          <rect width="160" height="160" fill="url(#cs-bg)" />
          <path
            d="M80 26 L120 42 L114 86 C110 112 96 126 80 134 C64 126 50 112 46 86 L40 42 Z"
            fill="url(#cs-metal)"
            stroke="#c89b54"
            strokeWidth="3"
          />
          <path d="M80 38 V122 M54 68 H106" stroke="#e0b872" strokeWidth="2.5" opacity="0.7" />
        </svg>
      );
  }
}

export function ItemArtwork({ iconKey, imageUrl, alt, className = '' }: ItemArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#0E1116] ${className}`}>
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0F14]/55 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0E1116] ${className}`}>
      <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
        <FantasySvg iconKey={iconKey} />
      </div>
    </div>
  );
}
