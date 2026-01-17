// Configuration for where the text should appear on the PDF
// These values are placeholders and should be adjusted based on the actual PDF template

export interface TextPosition {
  x: number;
  y: number; // PDF coordinates start from bottom-left usually in pdf-lib, but we can configure
  maxWidth: number;
  direction?: 'center' | 'left' | 'right';
  fontSize?: number;
}

export interface PageLayout {
  pageIndex: number; // 0-indexed
  textPositions: TextPosition[];
}

export const PDF_LAYOUT_CONFIG: Record<string, PageLayout> = {
  mainParams: {
    pageIndex: 0, // Page 1
    textPositions: [
      // 3 lines for the name on the first page
      // { x: 320, y: 355, maxWidth: 150, direction: 'center', fontSize: 20}, // Line 1
      { x: 300, y: 328, maxWidth: 170, direction: 'center', fontSize: 18}, // Line 2
      { x: 320, y: 300, maxWidth: 170, direction: 'center', fontSize: 18}, // Line 3
    ]
  },
  envelope: {
    pageIndex: 1, // Page 2
    textPositions: [
      // 1 line for the name on the second page
      { x: 200, y: 620, maxWidth: 350, direction: 'left', fontSize: 10 }
    ]
  }
};
