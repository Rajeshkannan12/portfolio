import { useState, useEffect } from 'react';

export interface AccentColor {
  name: string;
  hue: number;
  saturation: number;
  lightness: number;
}

export const accentColors: AccentColor[] = [
  { name: 'Cyan', hue: 180, saturation: 70, lightness: 45 },
  { name: 'Purple', hue: 270, saturation: 70, lightness: 55 },
  { name: 'Green', hue: 145, saturation: 65, lightness: 45 },
  { name: 'Orange', hue: 25, saturation: 90, lightness: 55 },
  { name: 'Pink', hue: 330, saturation: 70, lightness: 55 },
  { name: 'Blue', hue: 220, saturation: 80, lightness: 55 },
];

export const useAccentColor = () => {
  const [accentColor, setAccentColor] = useState<AccentColor>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio-accent');
      if (saved) {
        return JSON.parse(saved);
      }
    }
    return accentColors[0];
  });

  useEffect(() => {
    const root = document.documentElement;
    const hsl = `${accentColor.hue} ${accentColor.saturation}% ${accentColor.lightness}%`;
    root.style.setProperty('--accent', hsl);
    root.style.setProperty('--ring', hsl);
    root.style.setProperty('--glow-color', hsl);
    root.style.setProperty('--gradient-start', hsl);
    root.style.setProperty('--gradient-end', `${(accentColor.hue + 20) % 360} ${accentColor.saturation + 10}% ${accentColor.lightness + 5}%`);
    localStorage.setItem('portfolio-accent', JSON.stringify(accentColor));
  }, [accentColor]);

  return { accentColor, setAccentColor, accentColors };
};
