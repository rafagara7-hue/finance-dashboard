import { create } from "zustand";
import { notifications as seed } from "@/data/records";
import { Notification } from "@/lib/types";

interface NotificationsState {
  items: Notification[];
  markAllRead: () => void;
  toggleRead: (id: string) => void;
  unreadCount: () => number;
}

export const useNotifications = create<NotificationsState>((set, get) => ({
  items: seed,
  markAllRead: () =>
    set((s) => ({ items: s.items.map((n) => ({ ...n, read: true })) })),
  toggleRead: (id) =>
    set((s) => ({
      items: s.items.map((n) =>
        n.id === id ? { ...n, read: !n.read } : n
      ),
    })),
  unreadCount: () => get().items.filter((n) => !n.read).length,
}));
