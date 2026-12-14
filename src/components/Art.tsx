import type { ReactNode } from "react";
import type { ProjectId } from "../content.ts";

const stroke = "#241C1A";
const blush = "#E4C6C1";
const rose = "#7C3E44";
const cream = "#FBF7F4";

function Frame({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <svg viewBox="0 0 640 400" aria-hidden="true" focusable="false">
      <rect width="640" height="400" fill={dark ? "#241C1A" : "#F3E6E3"} />
      {children}
    </svg>
  );
}

export function Art({ id }: { id: ProjectId }) {
  switch (id) {
    case "expertex":
      return (
        <Frame>
          <rect x="78" y="70" width="300" height="210" fill={cream} stroke={stroke} strokeWidth="1.5" />
          <rect x="78" y="70" width="300" height="28" fill={blush} />
          <circle cx="96" cy="84" r="4" fill={rose} />
          <circle cx="112" cy="84" r="4" fill={stroke} opacity="0.35" />
          <rect x="108" y="128" width="108" height="118" fill={blush} />
          <rect x="230" y="128" width="118" height="54" fill="none" stroke={stroke} strokeWidth="1.5" />
          <rect x="230" y="194" width="118" height="52" fill={cream} stroke={stroke} strokeWidth="1.5" />
          <path d="M430 248c40-90 92-90 132 0" fill="none" stroke={rose} strokeWidth="1.5" />
          <circle cx="496" cy="168" r="28" fill="none" stroke={stroke} strokeWidth="1.5" />
          <path d="M486 168h20M496 158v20" stroke={rose} strokeWidth="1.5" />
        </Frame>
      );
    case "medical":
      return (
        <Frame>
          <rect x="150" y="78" width="200" height="244" rx="6" fill={cream} stroke={stroke} strokeWidth="1.5" />
          <path d="M310 78l40 40h-40z" fill={blush} stroke={stroke} strokeWidth="1.5" />
          <path d="M178 150h140M178 178h110M178 206h128" stroke={stroke} strokeWidth="1.5" opacity="0.55" />
          <circle cx="430" cy="230" r="62" fill={blush} />
          <circle cx="430" cy="230" r="62" fill="none" stroke={stroke} strokeWidth="1.5" />
          <path d="M408 230h44M430 208v44" stroke={rose} strokeWidth="1.5" />
        </Frame>
      );
    case "mobile":
      return (
        <Frame>
          <rect x="210" y="48" width="168" height="300" rx="28" fill={cream} stroke={stroke} strokeWidth="1.5" />
          <rect x="248" y="70" width="92" height="8" rx="4" fill={blush} />
          <rect x="234" y="104" width="120" height="72" fill={blush} />
          <rect x="234" y="190" width="120" height="14" fill="none" stroke={stroke} strokeWidth="1.5" strokeDasharray="5 6" />
          <rect x="234" y="216" width="86" height="14" fill="none" stroke={stroke} strokeWidth="1.5" strokeDasharray="5 6" />
          <circle cx="294" cy="300" r="16" fill="none" stroke={rose} strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M430 120c48 20 70 70 48 120" fill="none" stroke={stroke} strokeWidth="1.5" />
        </Frame>
      );
    case "rocket":
      return (
        <Frame dark>
          <circle cx="120" cy="80" r="2" fill="#F6F1EC" />
          <circle cx="200" cy="140" r="1.5" fill="#E4C6C1" />
          <circle cx="520" cy="70" r="2" fill="#F6F1EC" />
          <circle cx="470" cy="150" r="1.5" fill="#E4C6C1" />
          <circle cx="90" cy="200" r="1.4" fill="#F6F1EC" />
          <circle cx="560" cy="230" r="1.6" fill="#F6F1EC" />
          <path d="M312 250l28-120 28 120-28 16z" fill="#F6F1EC" />
          <path d="M312 250l-22 28 36-16z" fill="#E4C6C1" />
          <path d="M368 250l22 28-36-16z" fill="#E4C6C1" />
          <circle cx="340" cy="168" r="6" fill="#7C3E44" />
          <path d="M328 286c8 22 16 22 24 0" fill="#E4C6C1" />
          <circle cx="180" cy="300" r="22" fill="none" stroke="#E4C6C1" strokeWidth="1.5" />
          <circle cx="470" cy="280" r="16" fill="none" stroke="#F6F1EC" strokeWidth="1.5" />
        </Frame>
      );
    case "restaurant":
      return (
        <Frame>
          <ellipse cx="300" cy="230" rx="120" ry="22" fill={blush} stroke={stroke} strokeWidth="1.5" />
          <ellipse cx="300" cy="214" rx="78" ry="14" fill={cream} stroke={stroke} strokeWidth="1.5" />
          <path d="M168 150v120M168 168h18M168 188h18" fill="none" stroke={stroke} strokeWidth="1.5" />
          <path d="M430 150c28 8 36 28 28 48" fill="none" stroke={stroke} strokeWidth="1.5" />
          <path d="M458 168v70" stroke={rose} strokeWidth="1.5" />
        </Frame>
      );
    case "prayer":
      return (
        <Frame>
          <path d="M220 310V170c0-70 200-70 200 0v140" fill={cream} stroke={stroke} strokeWidth="1.5" />
          <path d="M250 310V196c0-46 140-46 140 0v114" fill={blush} opacity="0.85" />
          <path d="M430 118a28 28 0 1 1 36 26 22 22 0 1 0-36-26z" fill={rose} />
        </Frame>
      );
    case "api":
      return (
        <Frame>
          <rect x="96" y="78" width="448" height="64" fill={cream} stroke={stroke} strokeWidth="1.5" />
          <rect x="96" y="166" width="448" height="64" fill={blush} stroke={stroke} strokeWidth="1.5" />
          <rect x="96" y="254" width="448" height="64" fill={cream} stroke={stroke} strokeWidth="1.5" />
          <text x="122" y="118" fill={rose} fontFamily="Outfit, sans-serif" fontSize="18" letterSpacing="2">
            GET
          </text>
          <text x="122" y="206" fill={stroke} fontFamily="Outfit, sans-serif" fontSize="18" letterSpacing="2">
            POST
          </text>
          <text x="122" y="294" fill={rose} fontFamily="Outfit, sans-serif" fontSize="18" letterSpacing="2">
            GET
          </text>
          <path d="M250 116h250M250 204h180M250 292h210" stroke={stroke} strokeWidth="1.5" opacity="0.45" />
        </Frame>
      );
    case "cafe":
      return (
        <Frame>
          <path d="M230 250h150v18c0 28-34 46-75 46s-75-18-75-46z" fill={cream} stroke={stroke} strokeWidth="1.5" />
          <path d="M248 250c6-40 28-64 57-64s51 24 57 64" fill={blush} stroke={stroke} strokeWidth="1.5" />
          <path d="M380 214h28c22 0 32 16 32 36s-14 36-36 36h-24" fill="none" stroke={stroke} strokeWidth="1.5" />
          <path d="M268 168c4-16 4-16 0-32M305 160c4-16 4-16 0-32M340 168c4-16 4-16 0-32" fill="none" stroke={rose} strokeWidth="1.5" />
          <path d="M460 250c20-8 36-8 48 10 8 14 4 28-12 34-20 8-36 2-36-16v-28z" fill={blush} stroke={stroke} strokeWidth="1.5" />
        </Frame>
      );
    default:
      return null;
  }
}
