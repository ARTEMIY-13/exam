export function getPageRange(currentPage, totalPages, maxVisible = 5) {
  if (totalPages <= 0) return [];

  const half = Math.floor(maxVisible / 2);
  let start = Math.max(1, currentPage - half);
  let end = Math.min(totalPages, start + maxVisible - 1);

  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1);
  }

  const pages = [];
  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }

  return pages;
}