// Shape of a document in the MongoDB `rsvps` collection.
// The backend should add `_id` and `createdAt` on insert.

export interface RsvpPayload {
  fullName: string;
  email: string;
  attending: boolean;
  guestCount: number; // 1–4 including the person responding; 0 when not attending
  guestNames?: string;
  dietaryRestrictions?: string;
  songRequest?: string;
  message?: string;
}

export interface RsvpRecord extends RsvpPayload {
  _id: string;
  createdAt: string;
}
