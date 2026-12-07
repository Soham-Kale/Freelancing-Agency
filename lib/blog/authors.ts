export type Author = {
  id: string;
  name: string;
  role: string;
  bio: string;
  /** "Organization" until named team members are added */
  kind: "Person" | "Organization";
  /** Optional profile link (LinkedIn etc.) used in structured data */
  url?: string;
};

/**
 * Article authors. Add real team members here (with kind "Person") and set `author` on their posts.
 * Showing real, named experts helps readers trust the advice.
 */
export const authors: Record<string, Author> = {
  team: {
    id: "team",
    name: "Freelancing Agency Editorial Team",
    role: "Designers, developers, editors and marketers",
    bio: "Written and reviewed by the Freelancing Agency team: the freelance designers, developers, video editors and marketers who deliver our client projects. We write about what we plan, build and fix every week.",
    kind: "Organization",
  },
};

export const getAuthor = (id: string) => authors[id] ?? authors.team;
