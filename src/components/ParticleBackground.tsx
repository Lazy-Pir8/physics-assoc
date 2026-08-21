'use client';

import { useEffect, useMemo, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { type Container, type ISourceOptions } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';
import { useTheme } from './ThemeProvider';

export default function ParticleBackground() {
  const [init, setInit] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const particlesLoaded = async (_container?: Container): Promise<void> => {};

  const isDark = theme === 'dark';

  const options: ISourceOptions = useMemo(
    () => ({
      background: {
        color: { value: 'transparent' },
      },
      fpsLimit: 60,
      interactivity: {
        events: {
          onClick: { enable: true, mode: 'push' },
          onHover: { enable: true, mode: 'repulse' },
        },
        modes: {
          push: { quantity: 3 },
          repulse: { distance: 150, duration: 0.4 },
        },
      },
      particles: {
        color: {
          value: isDark
            ? ['#fca311', '#4cc9f0', '#7b2fff', '#ffffff']
            : ['#fb8500', '#0077b5', '#7b2fff', '#0f172a'],
        },
        links: {
          color: isDark ? '#14213d' : '#cbd5e1',
          distance: 140,
          enable: true,
          opacity: isDark ? 0.3 : 0.2,
          width: 1,
        },
        move: {
          direction: 'none',
          enable: true,
          outModes: { default: 'bounce' },
          random: true,
          speed: 0.8,
          straight: false,
        },
        number: {
          density: { enable: true },
          value: 60,
        },
        opacity: {
          value: isDark ? 0.4 : 0.25,
          animation: {
            enable: true,
            speed: 0.5,
            minimumValue: 0.1,
          },
        },
        shape: { type: 'circle' },
        size: {
          value: { min: 1, max: 3 },
        },
      },
      detectRetina: true,
    }),
    [isDark],
  );

  if (init) {
    return (
      <Particles
        id="tsparticles"
        key={theme}
        particlesLoaded={particlesLoaded}
        options={options}
        className="fixed inset-0 -z-10 pointer-events-none"
      />
    );
  }

  return null;
}
