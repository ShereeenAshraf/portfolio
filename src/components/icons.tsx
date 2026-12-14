import { reactPath, type Mark } from "../brand-marks.ts";

export function BrandIcon({ icon, size = 24 }: { icon: Mark; size?: number }) {
  return (
    <svg className="brand-icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path fill="currentColor" d={icon.path} />
    </svg>
  );
}

/** React Native has no simple-icons mark. The React atom plus a small phone keeps the two chips distinct. */
export function ReactNativeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg className="brand-icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <g transform="translate(0 1) scale(0.78)">
        <path fill="currentColor" d={reactPath} />
      </g>
      <rect x="14.7" y="12.6" width="7.4" height="9.6" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M17 15.1h3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}
