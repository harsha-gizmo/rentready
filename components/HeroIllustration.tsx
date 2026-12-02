"use client";

export function HeroIllustration({ style }: { style?: React.CSSProperties }) {
  return (
    <div style={{ position: "relative", display: "inline-block", lineHeight: 0, ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-illustration.png"
        alt="Real estate team illustration"
        width={277}
        height={190}
        style={{ display: "block", objectFit: "contain" }}
      />
    </div>
  );
}
