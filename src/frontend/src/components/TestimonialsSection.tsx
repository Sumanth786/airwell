import { Star } from "lucide-react";
import { motion } from "motion/react";

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    quote:
      "Super quiet and perfect for my home! My kids sleep through the night without being disturbed. Best purchase this year.",
    rating: 5,
    initials: "PS",
  },
  {
    name: "Rahul Mehta",
    location: "Bangalore",
    quote:
      "Love the design and clean air feature. The HEPA filter has made a huge difference for my allergies. Totally worth it.",
    rating: 5,
    initials: "RM",
  },
  {
    name: "Anita Patel",
    location: "Delhi",
    quote:
      "Best upgrade from traditional fans. No noise, no dust, and the app control is brilliant. It looks stunning in my living room.",
    rating: 5,
    initials: "AP",
  },
  {
    name: "Vikram Nair",
    location: "Chennai",
    quote:
      "My energy bill dropped noticeably after switching. The auto mode is genuinely smart — it adjusts perfectly on its own.",
    rating: 5,
    initials: "VN",
  },
  {
    name: "Deepa Krishnan",
    location: "Hyderabad",
    quote:
      "Finally a fan that's safe to have around my toddler. The design is gorgeous and it fits beautifully in every room.",
    rating: 5,
    initials: "DK",
  },
  {
    name: "Arjun Gupta",
    location: "Pune",
    quote:
      "I was skeptical about the price but now I understand. The quality, silence, and air purity are on a completely different level.",
    rating: 5,
    initials: "AG",
  },
];

const STARS = ["s1", "s2", "s3", "s4", "s5"] as const;

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {STARS.slice(0, count).map((k) => (
        <Star key={k} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      data-ocid="testimonials.section"
      className="bg-background py-24"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-display font-semibold tracking-widest uppercase text-primary mb-3 block">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground tracking-tight">
            Loved by Families Across India
          </h2>
          <p className="mt-4 text-muted-foreground font-body italic text-lg max-w-xl mx-auto">
            Real people, real homes, real comfort.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              data-ocid={`testimonials.item.${i + 1}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-card rounded-2xl p-6 border border-border shadow-subtle hover:shadow-card-hover transition-smooth"
            >
              <StarRating count={t.rating} />
              <blockquote className="mt-4 text-sm text-foreground font-body italic leading-relaxed">
                "{t.quote}"
              </blockquote>
              <div className="flex items-center gap-3 mt-5 pt-4 border-t border-border">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-display font-bold text-primary">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-display font-semibold text-foreground">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
