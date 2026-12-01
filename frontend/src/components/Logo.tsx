'use client';

import { useTheme } from './ThemeProvider';

interface Props {
  height?: number;
  className?: string;
  /** render both variants; CSS picks one from <html data-tone> while the home hero is showing */
  adaptive?: boolean;
}

export default function Logo({ height = 44, className = '', adaptive = false }: Props) {
  const { theme } = useTheme();
  const imgH = height * 2;
  const top  = -Math.round(height / 2);
  const src  = theme === 'dark' ? '/logo-dark.png' : '/logo-light.png';

  if (adaptive) {
    const style = { height: imgH, width: 'auto', marginTop: top } as const;
    return (
      <div className={`logo-adapt flex-shrink-0 select-none overflow-hidden ${className}`} style={{ height }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="l-dark" src="/logo-dark.png" alt="Podversal Studio" style={style} draggable={false} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="l-light" src="/logo-light.png" alt="Podversal Studio" style={style} draggable={false} />
      </div>
    );
  }

  return (
    <div
      className={`flex-shrink-0 select-none overflow-hidden ${className}`}
      style={{ height }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="Podversal Studio"
        style={{ height: imgH, width: 'auto', marginTop: top, display: 'block' }}
        draggable={false}
      />
    </div>
  );
}
