import { fonts } from '../theme/fonts';

interface TextLayoutOptions {
  maxWidth: number;
  maxLines?: number;
  fontSize: number;
  fontName: string;
}

interface LayoutResult {
  lines: string[];
  fontSize: number;
  totalHeight: number;
}

// Approximation of text width since we don't have canvas measurement in pure JS logic without native context
// In a real app, we might check actual PDF font width, but here we estimate
const AVERAGE_CHAR_WIDTH_RATIOS: Record<string, number> = {
  [fonts.titles]: 0.6,
  [fonts.names]: 0.5, 
  [fonts.decorative]: 0.55,
  [fonts.body]: 0.5,
};

const estimateTextWidth = (text: string, fontSize: number, fontName: string): number => {
  const ratio = AVERAGE_CHAR_WIDTH_RATIOS[fontName] || 0.5;
  return text.length * fontSize * ratio;
};

export const layoutText = (text: string, options: TextLayoutOptions): LayoutResult => {
  const { maxWidth, maxLines = 1, fontSize, fontName } = options;
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let currentLine = words[0];

  for (let i = 1; i < words.length; i++) {
    const word = words[i];
    const testLine = `${currentLine} ${word}`;
    const width = estimateTextWidth(testLine, fontSize, fontName);

    if (width < maxWidth) {
      currentLine = testLine;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }
  lines.push(currentLine);

  // If we exceeded max lines, we might need to truncate or scale down
  // For now, simpler logic: just return what we have, the PDF service can handle overflow or we scale down there
  
  return {
    lines: lines, // might exceed maxLines, caller decision
    fontSize,
    totalHeight: lines.length * fontSize * 1.2 // 1.2 line height
  };
};

export const getOptimalFontSize = (text: string, maxWidth: number, maxFontSize: number, fontName: string): number => {
  let currentSize = maxFontSize;
  const minSize = 12;
  
  while (currentSize > minSize) {
    const width = estimateTextWidth(text, currentSize, fontName);
    if (width <= maxWidth) {
      return currentSize;
    }
    currentSize -= 2;
  }
  
  return minSize;
};
