import { create } from "zustand";
import type { TopicId } from "@/data/topics";

interface ContactTopicState {
  topic: TopicId | null;
  setTopic: (topic: TopicId) => void;
}

/** Comparte el tema elegido en la página con el formulario de contacto. */
export const useContactTopic = create<ContactTopicState>()((set) => ({
  topic: null,
  setTopic: (topic) => set({ topic }),
}));
