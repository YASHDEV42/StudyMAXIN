import "server-only";
import { cache } from "react";
import type { Content } from "./schema";
import { loadContent } from "./load";

// React's cache() only lasts for one render, so a static export used to reload
// and re-validate every Markdown document once per generated page. Keep one
// load per build worker in production; development still reloads so edits show.
let productionContent: Promise<Content> | undefined;

function loadOnce(): Promise<Content> {
  if (process.env.NODE_ENV !== "production") return loadContent();
  productionContent ??= loadContent().catch((error: unknown) => {
    productionContent = undefined;
    throw error;
  });
  return productionContent;
}

// Shared by static generation and Server Components; never import into a Client Component.
export const getContent = cache(() => loadOnce());
