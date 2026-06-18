import { useEffect } from 'react';
import { FONT_PRESETS } from '../data/defaultPosts';

interface Props {
  fontId: string;
}

export default function DynamicFontLoader({ fontId }: Props) {
  const selectedFont = FONT_PRESETS[fontId] || FONT_PRESETS['clean-modern'];

  useEffect(() => {
    // Check if style tag already exists
    let styleTag = document.getElementById('dynamic-font-loader') as HTMLStyleElement | null;
    if (!styleTag) {
      styleTag = document.createElement('style');
      styleTag.id = 'dynamic-font-loader';
      document.head.appendChild(styleTag);
    }

    // Set styling
    let cssText = selectedFont.googleImport;
    
    // Apply styling to variables or HTML tag directly
    if (fontId === 'clean-modern') {
      cssText += `
        :root {
          --font-heading: 'Outfit', 'Inter', sans-serif;
          --font-body: 'Inter', sans-serif;
        }
      `;
    } else if (fontId === 'editorial-serif') {
      cssText += `
        :root {
          --font-heading: 'Playfair Display', Georgia, serif;
          --font-body: 'Inter', sans-serif;
        }
      `;
    } else if (fontId === 'tech-geometric') {
      cssText += `
        :root {
          --font-heading: 'Space Grotesk', sans-serif;
          --font-body: 'JetBrains Mono', monospace;
        }
      `;
    }

    // Direct override selectors to match presets perfectly
    cssText += `
      .heading-font {
        font-family: var(--font-heading) !important;
      }
      .body-font {
        font-family: var(--font-body) !important;
      }
    `;

    styleTag.textContent = cssText;
  }, [fontId, selectedFont]);

  return null;
}
