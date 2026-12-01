"use client";
// 全站图标集：统一 24×24 stroke 风格，避免外部图标依赖
const S = ({ children, size = 24, ...rest }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
);

export const Paw = (p) => (
  <S {...p}>
    <circle cx="11" cy="4" r="2" />
    <circle cx="18" cy="8" r="2" />
    <circle cx="20" cy="16" r="2" />
    <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" />
  </S>
);
export const Plus = (p) => (
  <S {...p}>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </S>
);
export const Menu = (p) => (
  <S {...p}>
    <path d="M4 5h16" />
    <path d="M4 12h16" />
    <path d="M4 19h16" />
  </S>
);
export const X = (p) => (
  <S {...p}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </S>
);
export const Check = (p) => (
  <S {...p}>
    <path d="M20 6 9 17l-5-5" />
  </S>
);
export const ChevronDown = (p) => (
  <S {...p}>
    <path d="m6 9 6 6 6-6" />
  </S>
);
export const ChevronRight = (p) => (
  <S {...p}>
    <path d="m9 6 6 6-6 6" />
  </S>
);
export const Pin = (p) => (
  <S {...p}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </S>
);
export const CatFace = (p) => (
  <S {...p}>
    <path d="M4 9V5l4 2.2a9 9 0 0 1 8 0L20 5v4a8 8 0 1 1-16 0Z" />
    <path d="M9 12h.01M15 12h.01M10.5 16c.9.6 2.1.6 3 0" />
  </S>
);
export const Clipboard = (p) => (
  <S {...p}>
    <rect x="8" y="3" width="8" height="4" rx="1" />
    <path d="M16 5h2a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h2" />
    <path d="m9 14 2 2 4-4" />
  </S>
);
export const Calendar = (p) => (
  <S {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M8 3v4M16 3v4M3 11h18" />
    <path d="M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01" />
  </S>
);
export const Book = (p) => (
  <S {...p}>
    <path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2Z" />
    <path d="M9 3v18" />
  </S>
);
export const Search = (p) => (
  <S {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4.3-4.3" />
  </S>
);
export const Shield = (p) => (
  <S {...p}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" />
    <path d="m9 12 2 2 4-4" />
  </S>
);
export const Download = (p) => (
  <S {...p}>
    <path d="M12 3v12" />
    <path d="m7 10 5 5 5-5" />
    <path d="M5 21h14" />
  </S>
);
export const External = (p) => (
  <S {...p}>
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
  </S>
);
export const NotebookPen = (p) => (
  <S {...p}>
    <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
    <path d="M2 6h4M2 10h4M2 14h4M2 18h4" />
    <path d="M21.4 4.6a2 2 0 0 0-2.8-2.8L10 10.4V14h3.6Z" />
  </S>
);
export const Sparkle = ({ size = 16, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 2l1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6Z" />
  </svg>
);
export const Note = (p) => (
  <S {...p}>
    <path d="M15 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8l6-6V5a2 2 0 0 0-2-2Z" />
    <path d="M14 21v-4a2 2 0 0 1 2-2h4" />
    <path d="M8 8h7M8 12h5" />
  </S>
);
export const Info = (p) => (
  <S {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </S>
);