export interface Innovation {
  id: number;
  name: { en: string; kn: string };
  team: { en: string; kn: string };
  details: { en: string; kn: string };
  coordinates: { top: string; left: string };
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  parts: MessagePart[];
}

export type MessagePart =
  | { type: 'text'; content: string }
  | { type: 'image'; src: string; alt: string };