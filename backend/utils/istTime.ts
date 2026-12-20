export function formatIST(dateInput?: Date | string | null): string {
  if (!dateInput) return '—';
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) return '—';

  return (
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date) + ' IST'
  );
}

export function calculateResponseMinutes(
  submittedAt?: Date | string | null,
  firstContactedAt?: Date | string | null
): number | null {
  if (!submittedAt || !firstContactedAt) return null;
  const start = new Date(submittedAt).getTime();
  const end = new Date(firstContactedAt).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return null;
  return Math.round((end - start) / 60000);
}
