import type { RsvpPayload, RsvpRecord } from '../types/rsvp';

const API_URL = import.meta.env.VITE_API_URL ?? '';
const USE_MOCK = import.meta.env.VITE_USE_MOCK_API === 'true';

export async function submitRsvp(payload: RsvpPayload): Promise<RsvpRecord> {
  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    const record = { ...payload, _id: crypto.randomUUID(), createdAt: new Date().toISOString() };
    console.info('[mock] RSVP submitted', record);
    return record;
  }

  const res = await fetch(`${API_URL}/api/rsvp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.message ?? 'Something went wrong. Please try again.');
  }
  return res.json();
}
