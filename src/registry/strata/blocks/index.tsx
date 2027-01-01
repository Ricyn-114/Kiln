import type * as React from "react";
import { LampStoreTemplate } from "./lamp-store";
import { PhotoJournalTemplate } from "./photo-journal";

export { LampStoreTemplate, PhotoJournalTemplate };

export const templateComponents: Record<string, React.ComponentType<{ className?: string; lang?: "zh" | "en" }>> = {
  "photo-journal": PhotoJournalTemplate,
  "lamp-store": LampStoreTemplate,
};
