const STATUS_MAP = {
  alive: 'Живий',
  dead: 'Мертвий',
  unknown: 'Невідомо',
};

export function formatStatus(status) {
  if (!status) return 'Невідомо';
  return STATUS_MAP[status.toLowerCase()] || 'Невідомо';
}