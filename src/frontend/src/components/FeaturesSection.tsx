import {
  Brain,
  Filter,
  Settings,
  Smartphone,
  Volume1,
  Wind,
} from "lucide-react";
import { motion } from "motion/react";

const FEATURES = [
  {
    icon: Wind,
    title: "Bladeless Technology",
    description:
      "Air Multiplier™ technology produces smooth, uninterrupted airflow without dangerous rotating blades.",
  },
  {
    icon: Filter,
    title: "HEPA Air Filtration",
    description:
      "360° sealed HEPA filter traps allergens, bacteria, and pollutants for clinically clean air.",
  },
  {
    icon: Brain,
    title: "Smart Sensors & Auto Mode",
    description:
      "Detects room temperature and air quality in real time, auto-adjusting speed for perfect comfort.",
  },
  {
    icon: Volume1,
    title: "Silent Operation",
    description:
      "28 dB ultra-quiet operation — quieter than a whisper, perfect for bedrooms and offices.",
  },
  {
    icon: Smartphone,
    title: "App & Voice Control",
    description:
      "Control from anywhere with the AirWell app. Works with Alexa, Google Home, and Siri.",
  },
  {
    icon: Settings,
    title: "Low Maintenance",
    description:
      "No blades to clean, no oil to apply. One filter replacement per year keeps it running like new.",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      data-ocid="features.section"
      className="bg-muted/30 py-24 border-y border-border"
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
            Features
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground tracking-tight">
            Built for Modern Living
          </h2>
          <p className="mt-4 text-muted-foreground font-body italic text-lg max-w-xl mx-auto">
            Every detail designed to improve your daily comfort and wellbeing.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              data-ocid={`features.item.${i + 1}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-card rounded-2xl p-7 border border-border shadow-subtle hover:shadow-card-hover transition-smooth group cursor-default"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/8 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-smooth">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-base font-display font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
