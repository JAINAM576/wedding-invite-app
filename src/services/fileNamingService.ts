import { sanitizeForFilename } from '../utils/validations';

export const generateFileName = (guestName: string): string => {
  //const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const sanitized = sanitizeForFilename(guestName);
  
  // Format: wedding_invite_[guest_name]_[timestamp].pdf
  return `${sanitized}.pdf`;
};
