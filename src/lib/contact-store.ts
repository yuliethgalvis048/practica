import { ContactMessage, mockMessages } from "./data";

const STORAGE_KEY = "sweet-candy-messages";

function loadMessages(): ContactMessage[] {
  if (typeof window === "undefined") return mockMessages;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockMessages));
      return mockMessages;
    }
    return JSON.parse(raw) as ContactMessage[];
  } catch {
    return mockMessages;
  }
}

function saveMessages(messages: ContactMessage[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
}

export function getMessages(): ContactMessage[] {
  return loadMessages();
}

export function addMessage(
  data: Omit<ContactMessage, "id" | "createdAt" | "read">
): ContactMessage {
  const message: ContactMessage = {
    ...data,
    id: `m-${Date.now()}`,
    createdAt: new Date().toISOString(),
    read: false,
  };

  const messages = [message, ...loadMessages()];
  saveMessages(messages);
  return message;
}

export function markMessageRead(id: string): void {
  const messages = loadMessages().map((m) =>
    m.id === id ? { ...m, read: true } : m
  );
  saveMessages(messages);
}
