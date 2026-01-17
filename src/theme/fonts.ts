export const fonts = {
  titles: 'PlayfairDisplay-Bold',
  names: 'GreatVibes-Regular',
  decorative: 'Samarkan',
  body: 'System', // Fallback
  
  weights: {
    regular: '400',
    medium: '500',
    bold: '700',
  },
  
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
    xxxl: 48,
    jumbo: 64,
  }
};

// Font file mapping for loading
export const fontAssets = {
  'PlayfairDisplay-Bold': require('../../assets/fonts/PlayfairDisplay-Bold.ttf'),
  'GreatVibes-Regular': require('../../assets/fonts/GreatVibes-Regular.ttf'),
  'Samarkan': require('../../assets/fonts/Samarkan.ttf'),
};
