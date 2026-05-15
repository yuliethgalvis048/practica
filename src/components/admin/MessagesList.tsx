"use client";

import { useEffect, useState } from "react";
import { getMessages, markMessageRead } from "@/lib/contact-store";
import type { ContactMessage } from "@/lib/data";

export function MessagesList() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  useEffect(() => {
    setMessages(getMessages());
  }, []);

  function handleMarkRead(id: string) {
    markMessageRead(id);
    setMessages(getMessages());
  }

  if (messages.length === 0) {
    return (
      <p className="rounded-2xl bg-white p-8 text-center text-brand-muted shadow-sm">
        No hay mensajes todavía.
      </p>
    );
  }

  return (
    <ul className="space-y-4">
      {messages.map((msg) => (
        <li
          key={msg.id}
          className={`rounded-2xl bg-white p-6 shadow-sm ${
            !msg.read ? "ring-2 ring-brand-200" : ""
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="font-bold">{msg.name}</p>
              <p className="text-sm text-brand-muted">{msg.email}</p>
            </div>
            <time className="text-xs text-brand-muted">
              {new Date(msg.createdAt).toLocaleString("es-ES")}
            </time>
          </div>
          <p className="mt-2 text-sm font-semibold text-brand-500">{msg.subject}</p>
          <p className="mt-2 text-brand-text leading-relaxed">{msg.message}</p>
          {!msg.read && (
            <button
              type="button"
              onClick={() => handleMarkRead(msg.id)}
              className="mt-4 text-sm font-semibold text-brand-500 hover:text-brand-600"
            >
              Marcar como leído
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
