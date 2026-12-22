/** Keys for the editable text blocks on a few pages (home hero, about, policies). */
export type PageKey = "home.hero" | "about.story" | "policy.privacy" | "policy.terms" | "policy.cancellation";

export type PageContent = { fields: Record<string, string>; seoTitle?: string; seoDescription?: string };
