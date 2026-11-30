/**
 * PLACEHOLDERS ONLY — replace with real client reviews (with their permission).
 * Never publish invented names or quotes. Set placeholder: false on real entries.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  placeholder: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote: "Client review goes here. Ask what changed for their business after working with you, in their own words.",
    name: "Client name",
    role: "Role",
    company: "Company",
    placeholder: true,
  },
  {
    quote: "Client review goes here. Keep it to two or three sentences and mention the service you delivered.",
    name: "Client name",
    role: "Role",
    company: "Company",
    placeholder: true,
  },
  {
    quote: "Client review goes here. A specific detail, like turnaround time or communication, is more convincing than praise.",
    name: "Client name",
    role: "Role",
    company: "Company",
    placeholder: true,
  },
];
