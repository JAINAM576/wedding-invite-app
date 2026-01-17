import { PDFDocument, rgb, StandardFonts, PDFFont } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import * as FileSystem from 'expo-file-system/legacy';
import { Asset } from 'expo-asset';
import { fontAssets, fonts } from '../theme/fonts';
import { PDF_LAYOUT_CONFIG } from '../config/pdfLayout';
import { layoutText } from './textLayoutService';
import { generateFileName } from './fileNamingService';
import { colors } from '../theme/colors';

// Helper to load asset as base64
const loadAssetAsBase64 = async (assetModule: any): Promise<string> => {
  const asset = Asset.fromModule(assetModule);
  if (!asset.localUri) {
    await asset.downloadAsync();
  }
  if (!asset.localUri) throw new Error('Failed to download asset');
  
  return await FileSystem.readAsStringAsync(asset.localUri, {
    encoding: FileSystem.EncodingType.Base64,
  });
};

interface GeneratePDFOptions {
  guestName: string;
  fontName: string; // Key from fontAssets e.g., 'GreatVibes-Regular'
  color: string; // Hex color
}

export const generateInvitationPDF = async ({ guestName, fontName, color }: GeneratePDFOptions): Promise<string> => {
  try {
    // 1. Load the PDF Template
    // We assume the template is in assets/pdf/wedding_template.pdf
    // Since we don't have it yet, we'll try to load it, but for MVP without the file, 
    // we might need to create a blank PDF if it fails, or just throw.
    // Let's assume the user put a file there or we use a try-catch to create a blank one for testing.
    
    let pdfDoc: PDFDocument;
    try {
      const templateAsset = require('../../assets/pdf/wedding_template.pdf');
      const templateBase64 = await loadAssetAsBase64(templateAsset);
      pdfDoc = await PDFDocument.load(templateBase64);
    } catch (error) {
      console.warn('Could not load template, creating blank PDF', error);
      pdfDoc = await PDFDocument.create();
      pdfDoc.addPage([600, 800]); // Page 1
      pdfDoc.addPage([600, 800]); // Page 2
    }

    // Register fontkit to enable custom font embedding
    pdfDoc.registerFontkit(fontkit);

    // 2. Embed Custom Font
    let customFont: PDFFont;
    try {
      const fontModule = fontAssets[fontName as keyof typeof fontAssets] || fontAssets['GreatVibes-Regular'];
      const fontBase64 = await loadAssetAsBase64(fontModule);
      customFont = await pdfDoc.embedFont(fontBase64);
    } catch (e) {
      console.warn('Failed to load custom font, falling back to Helvetica', e);
      customFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    }

    // 3. Parse Color
    const r = parseInt(color.slice(1, 3), 16) / 255;
    const g = parseInt(color.slice(3, 5), 16) / 255;
    const b = parseInt(color.slice(5, 7), 16) / 255;
    const pdfColor = rgb(r, g, b);

    // 4. Draw Text on Page 1
    const page1 = pdfDoc.getPages()[0];
    const { width: p1Width } = page1.getSize();
    
    // Using layout config
    const page1Config = PDF_LAYOUT_CONFIG.mainParams;
    // We split name into max 3 lines for Page 1
    const layoutResult = layoutText(guestName, {
      maxWidth: page1Config.textPositions[0].maxWidth,
      fontSize: page1Config.textPositions[0].fontSize || 32,
      fontName: fontName,
    });
    
    layoutResult.lines.forEach((line, index) => {
      if (index >= page1Config.textPositions.length) return;
      
      const pos = page1Config.textPositions[index];
      const fontSize = pos.fontSize || 32;
      const textWidth = customFont.widthOfTextAtSize(line, fontSize);
      
      let x = pos.x;
      if (pos.direction === 'center') {
        x = pos.x - (textWidth / 2);
      }

      page1.drawText(line, {
        x: x,
        y: pos.y,
        size: fontSize,
        font: customFont,
        color: pdfColor,
      });
    });

    // 5. Draw Text on Page 2 (Envelope)
    if (pdfDoc.getPages().length > 1) {
      const page2 = pdfDoc.getPages()[1];
      const page2Config = PDF_LAYOUT_CONFIG.envelope;
      if (page2Config && page2Config.textPositions.length > 0) {
          const pos = page2Config.textPositions[0];
          const fontSize = pos.fontSize || 28;
          const envelopeName = guestName.replace(/\n/g, ' '); 
          
          const textWidth = customFont.widthOfTextAtSize(envelopeName, fontSize);
          let x = pos.x;
          if (pos.direction === 'center') x = pos.x - (textWidth / 2);

          page2.drawText(envelopeName, {
            x: x,
            y: pos.y,
            size: fontSize,
            font: customFont,
            color: pdfColor,
          });
      }
    }

    // 6. Save PDF
    const pdfBase64 = await pdfDoc.saveAsBase64();
    
    // 7. Write to file
    const filename = generateFileName(guestName);
    const fileUri = `${FileSystem.documentDirectory}${filename}`;
    
    await FileSystem.writeAsStringAsync(fileUri, pdfBase64, {
      encoding: FileSystem.EncodingType.Base64,
    });

    const { saveToHistory } = require('./historyService'); 
    await saveToHistory({
      guestName,
      fileUri,
    });

    return fileUri;

  } catch (error) {
    console.error('PDF Generation Error:', error);
    throw error;
  }
};
