import { testimonials } from "@/lib/testimonials";

/**
 * Customer testimonials. Renders nothing at all until genuine testimonials
 * have been added to lib/testimonials.ts.
 */
export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section className="section bg-surface" aria-labelledby="testimonials-title" data-testid="testimonials">
      <div className="container-page">
        <p className="eyebrow">Testimonials</p>
        <h2 id="testimonials-title" className="h2 mt-3">
          What our customers say
        </h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <li key={`${testimonial.name}-${testimonial.quote.slice(0, 24)}`} className="card p-6">
              <figure>
                <blockquote className="text-base leading-relaxed text-ink">“{testimonial.quote}”</blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-muted">{testimonial.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
