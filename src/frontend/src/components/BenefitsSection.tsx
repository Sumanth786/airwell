import { HeartPulse, Moon, Sparkles, TrendingDown, Users } from "lucide-react";
import { motion } from "motion/react";

const BENEFITS = [
  {
    icon: Users,
    value: "100%",
    label: "Safer for Families",
    description:
      "No blades means zero accident risk for children and pets — peace of mind built in.",
  },
  {
    icon: HeartPulse,
    value: "99.97%",
    label: "Particle Capture",
    description:
      "HEPA filtration removes allergens, dust, and bacteria for genuinely healthier indoor air.",
  },
  {
    icon: Moon,
    value: "28 dB",
    label: "Better Sleep & Focus",
    description:
      "Library-quiet operation that won't interrupt your sleep, work, or relaxation.",
  },
  {
    icon: TrendingDown,
    value: "40%",
    label: "Lower Energy Bills",
    description:
      "Smart auto mode uses up to 40% less energy than conventional fans running on high.",
  },
  {
    icon: Sparkles,
    value: "Award",
    label: "Modern Aesthetic",
    description:
      "Sculptural design that elevates any space — looks as premium as it performs.",
  },
];

export default function BenefitsSection() {
  return (
    <section
      id="benefits"
      data-ocid="benefits.section"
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
            Benefits
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground tracking-tight">
            A Better Way to Live
          </h2>
          <p className="mt-4 text-muted-foreground font-body italic text-lg max-w-xl mx-auto">
            Real improvements you'll feel every day.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {BENEFITS.map((benefit, i) => (
            <BenefitCard key={benefit.label} benefit={benefit} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

type Benefit = {
  icon: React.ElementType;
  value: string;
  label: string;
  description: string;
};

function BenefitCard({ benefit, index }: { benefit: Benefit; index: number }) {
  return (
    <motion.div
      data-ocid={`benefits.item.${index + 1}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.09 }}
      className="bg-card rounded-2xl p-6 border border-border shadow-subtle hover:shadow-card-hover transition-smooth group text-center"
    >
      <div className="w-11 h-11 rounded-2xl bg-primary/8 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/15 transition-smooth">
        <benefit.icon className="w-5 h-5 text-primary" />
      </div>
      <div className="text-2xl font-display font-bold text-gradient-blue mb-1">
        {benefit.value}
      </div>
      <div className="text-sm font-display font-semibold text-foreground mb-2">
        {benefit.label}
      </div>
      <p className="text-xs text-muted-foreground font-body leading-relaxed">
        {benefit.description}
      </p>
    </motion.div>
  );
}
