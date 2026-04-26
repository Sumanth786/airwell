import { CheckCircle2, Zap } from "lucide-react";
import { motion } from "motion/react";

const AIRWELL_FEATURES = [
  "Bladeless Technology — No injury risk",
  "HEPA Air Filtration — 99.97% particle removal",
  "Smart Sensors & Auto Mode",
  "28 dB Silent Operation",
  "App & Voice Control (Alexa, Google, Siri)",
  "1-Year Filter Warranty",
  "Free Home Delivery",
  "30-Day Returns",
];

const TRADITIONAL_DRAWBACKS = [
  "Dangerous spinning blades",
  "No air filtration",
  "Manual speed control only",
  "60–80 dB noise output",
  "No smart connectivity",
  "High maintenance costs",
  "No delivery included",
];

export default function PricingSection() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="pricing"
      data-ocid="pricing.section"
      className="bg-muted/30 py-24 border-y border-border"
    >
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-display font-semibold tracking-widest uppercase text-primary mb-3 block">
            Pricing
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground tracking-tight">
            Simple, Honest Pricing
          </h2>
          <p className="mt-4 text-muted-foreground font-body italic text-lg max-w-xl mx-auto">
            Premium technology at a price that makes sense.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* AirWell Card — featured */}
          <motion.div
            data-ocid="pricing.airwell.card"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card rounded-3xl p-8 border-2 border-primary shadow-elevated relative overflow-hidden"
          >
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-display font-semibold">
                Recommended
              </span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-display font-bold text-foreground">
                AirWell
              </h3>
            </div>
            <div className="flex items-baseline gap-1 mb-1">
              <span className="text-4xl font-display font-bold text-foreground">
                ₹9,500
              </span>
              <span className="text-sm text-muted-foreground font-body">
                / unit
              </span>
            </div>
            <p className="text-xs text-muted-foreground font-body mb-6">
              Includes free delivery + 30-day returns
            </p>

            <ul className="space-y-2.5 mb-8">
              {AIRWELL_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground font-body">{f}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              data-ocid="pricing.ordernow.primary_button"
              onClick={() => scrollTo("#cta")}
              className="w-full py-3.5 rounded-full bg-primary text-primary-foreground font-display font-semibold transition-smooth hover:opacity-90 shadow-subtle"
            >
              Order Now
            </button>
          </motion.div>

          {/* Traditional Fan Card */}
          <motion.div
            data-ocid="pricing.traditional.card"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-card rounded-3xl p-8 border border-border shadow-subtle"
          >
            <div className="mb-2">
              <h3 className="text-lg font-display font-semibold text-muted-foreground">
                Traditional Fan
              </h3>
            </div>
            <div className="flex items-baseline gap-1 mb-1">
              <span className="text-4xl font-display font-bold text-muted-foreground">
                ₹1,500
              </span>
              <span className="text-sm text-muted-foreground font-body">
                / unit
              </span>
            </div>
            <p className="text-xs text-muted-foreground font-body mb-6">
              + ongoing repair & maintenance costs
            </p>

            <ul className="space-y-2.5 mb-8">
              {TRADITIONAL_DRAWBACKS.map((f) => (
                <li key={f} className="flex items-start gap-2.5 opacity-60">
                  <span className="w-4 h-4 flex-shrink-0 mt-0.5 flex items-center justify-center">
                    <span className="w-3 h-0.5 rounded-full bg-destructive block" />
                  </span>
                  <span className="text-sm text-muted-foreground font-body line-through">
                    {f}
                  </span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              disabled
              className="w-full py-3.5 rounded-full bg-muted text-muted-foreground font-display font-semibold cursor-not-allowed opacity-50"
            >
              Not Recommended
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
