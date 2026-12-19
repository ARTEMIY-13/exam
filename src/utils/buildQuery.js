export function buildQuery({ name = '', status = '', page = 1 } = {}) {
  const params = new URLSearchParams();

  if (name.trim()) params.append('name', name.trim());
  if (status) params.append('status', status);
  if (page > 1) params.append('page', page);

  const queryString = params.toString();
  return queryString ? `?${queryString}` : '';
}