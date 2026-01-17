export const isValidName = (name: string): boolean => {
  if (!name) return false;
  const trimmed = name.trim();
  return trimmed.length > 0 && trimmed.length <= 100; // Reasonable max length
};

export const sanitizeForFilename = (name: string): string => {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '_') // Replace non-alphanumeric with underscore
    .replace(/_+/g, '_'); // Replace multiple underscores with single one
};

export const ValidationErrors = {
  EMPTY_NAME: 'Please enter a guest name.',
  NAME_TOO_LONG: 'Guest name is too long (max 100 characters).',
};
