import { motion } from "motion/react";

export default function CTASection() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="cta" data-ocid="cta.section" className="bg-background py-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-secondary rounded-3xl px-8 py-16 sm:px-16 text-center border border-primary/20 shadow-elevated relative overflow-hidden"
        >
          {/* Background accent */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/3 pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative"
          >
            <span className="text-xs font-display font-semibold tracking-widest uppercase text-primary mb-4 block">
              Get Started Today
            </span>
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground tracking-tight mb-4">
              Upgrade Your Comfort Today
            </h2>
            <p className="text-lg text-muted-foreground font-body italic max-w-lg mx-auto mb-10">
              Join thousands of Indian families who've already made the switch
              to cleaner, quieter, smarter cooling with AirWell.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <button
                type="button"
                data-ocid="cta.buynow.primary_button"
                onClick={() => scrollTo("#pricing")}
                className="px-10 py-4 rounded-full bg-primary text-primary-foreground font-display font-semibold text-base transition-smooth hover:opacity-90 shadow-elevated"
              >
                Buy Now — ₹9,500
              </button>
              <button
                type="button"
                data-ocid="cta.requestdemo.secondary_button"
                onClick={() => scrollTo("#features")}
                className="px-10 py-4 rounded-full bg-card text-foreground font-display font-semibold text-base transition-smooth hover:shadow-subtle border border-border"
              >
                Request Demo
              </button>
            </div>

            <p className="text-xs text-muted-foreground mt-6 font-body">
              Free delivery · 30-day returns · 1-year warranty
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
