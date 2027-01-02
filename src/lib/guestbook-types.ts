export interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  /** ISO 시각 */
  at: string;
}

export const GUESTBOOK_NAME_MAX = 20;
export const GUESTBOOK_MESSAGE_MAX = 120;
