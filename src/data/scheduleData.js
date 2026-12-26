export const PROVIDERS = [
  'Dr. Maria Santos (General Medicine)',
  'Dr. Jose Reyes (Dentistry)',
  'Dr. Ana Cruz (Pediatrics)',
];

export const TIMES = [
  { label: '9:00 AM', hour: 9 },
  { label: '10:00 AM', hour: 10 },
  { label: '1:00 PM', hour: 13 },
  { label: '3:00 PM', hour: 15 },
];

export const SAMPLE_MEDICATIONS = [
  { id: '1', name: 'Sample Vitamin A', instructions: 'Follow the instructions on the sample record.', prescriber: 'Dr. Maria Santos' },
];

export const SAMPLE_APPOINTMENTS = [
  { id: '1', provider: PROVIDERS[0], date: '2027-01-28', time: TIMES[1], status: 'Booked' },
  { id: '2', provider: PROVIDERS[1], date: '2026-09-12', time: TIMES[0], status: 'Booked' },
];

const toDate = (date, hour = 0) => {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d, hour);
};

export const formatDate = (date) => toDate(date).toDateString();
export const isUpcoming = (a) => a.status === 'Booked' && toDate(a.date, a.time.hour) > new Date();
export const byDate = (a, b) => toDate(a.date, a.time.hour) - toDate(b.date, b.time.hour);

export function nextDays(count = 7) {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  });
}