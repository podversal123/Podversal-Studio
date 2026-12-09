'use client';

import { useTheme } from './ThemeProvider';

interface Props {
  height?: number;
  className?: string;
  /** render both variants; CSS picks one from <html data-tone> while the home hero is showing */
  adaptive?: boolean;
}

const ALT = 'Podversal Media Tech';

export default function Logo({ height = 44, className = '', adaptive = false }: Props) {
  const { theme } = useTheme();
  const src = theme === 'dark' ? '/logo-dark.png' : '/logo-light.png';
  const style = { height, width: 'auto' } as const;

  if (adaptive) {
    return (
      <div className={`logo-adapt flex-shrink-0 select-none ${className}`} style={{ height }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="l-dark" src="/logo-dark.png" alt={ALT} style={style} draggable={false} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="l-light" src="/logo-light.png" alt={ALT} style={style} draggable={false} />
      </div>
    );
  }

  return (
    <div className={`flex-shrink-0 select-none ${className}`} style={{ height }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={ALT} style={{ ...style, display: 'block' }} draggable={false} />
    </div>
  );
}
