/**
 * Customer testimonials.
 *
 * This list is intentionally empty, and the Testimonials section of the
 * homepage stays hidden while it is. Only add genuine reviews from real
 * customers who have agreed to be quoted. Never add invented reviews or names.
 *
 * Example:
 *   { name: "First name and initial", quote: "What the customer wrote." }
 */
export interface Testimonial {
  name: string;
  quote: string;
}

export const testimonials: Testimonial[] = [];
