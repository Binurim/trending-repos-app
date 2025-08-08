export const getFormattedDate = (daysAgo = 10) => {
  const pastDate = new Date();
  pastDate.setDate(pastDate.getDate() - daysAgo);

  // Format: YYYY-MM-DD
  const year = pastDate.getFullYear();
  const month = String(pastDate.getMonth() + 1).padStart(2, '0');
  const day = String(pastDate.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};
