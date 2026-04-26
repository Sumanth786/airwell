import { motion } from "motion/react";

const SHOWCASE_ITEMS = [
  {
    image: "/assets/generated/airwell-hero.dim_600x700.png",
    label: "Front View",
    caption: "Clean oval profile — iconic, timeless.",
  },
  {
    image: "/assets/generated/airwell-angle.dim_500x600.png",
    label: "Side Angle",
    caption: "Aerodynamic form meets flawless function.",
  },
  {
    image: "/assets/generated/airwell-top.dim_500x500.png",
    label: "Top Detail",
    caption: "Precision-engineered air intake.",
  },
];

export default function ShowcaseSection() {
  return (
    <section
      id="showcase"
      data-ocid="showcase.section"
      className="bg-muted/30 py-24 border-y border-border overflow-hidden"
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
            Product Showcase
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground tracking-tight">
            Design Without Compromise
          </h2>
          <p className="mt-4 text-muted-foreground font-body italic text-lg max-w-xl mx-auto">
            Every angle tells a story of craft and precision.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {SHOWCASE_ITEMS.map((item, i) => (
            <motion.div
              key={item.label}
              data-ocid={`showcase.item.${i + 1}`}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="bg-card rounded-3xl overflow-hidden border border-border shadow-subtle hover:shadow-elevated transition-smooth group"
            >
              <div className="h-64 sm:h-72 bg-secondary flex items-center justify-center p-6 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.label}
                  className="h-full w-auto object-contain group-hover:scale-105 transition-smooth duration-500"
                />
              </div>
              <div className="px-6 py-5">
                <span className="text-xs font-display font-semibold tracking-wider uppercase text-primary mb-1 block">
                  {item.label}
                </span>
                <p className="text-sm text-muted-foreground font-body italic">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
