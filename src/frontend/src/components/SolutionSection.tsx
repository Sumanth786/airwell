import { Leaf, ShieldCheck, Waves, Zap } from "lucide-react";
import { motion } from "motion/react";

const SOLUTIONS = [
  {
    icon: ShieldCheck,
    title: "Bladeless Design",
    description:
      "Zero exposed blades. Completely safe for children, pets, and curious hands.",
  },
  {
    icon: Waves,
    title: "Smooth & Silent Airflow",
    description:
      "Whisper-quiet operation at 28 dB — library-quiet for deep sleep and focus.",
  },
  {
    icon: Leaf,
    title: "Built-in Air Purification",
    description:
      "HEPA filtration captures 99.97% of particles, delivering clean, healthy air.",
  },
  {
    icon: Zap,
    title: "Smart & Energy-Efficient",
    description:
      "AI-driven auto mode optimizes speed for maximum comfort with minimal energy use.",
  },
];

export default function SolutionSection() {
  return (
    <section
      id="solution"
      data-ocid="solution.section"
      className="bg-background py-24"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column: heading */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-display font-semibold tracking-widest uppercase text-primary mb-3 block">
              The Solution
            </span>
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground tracking-tight leading-tight mb-6">
              Introducing <span className="text-gradient-blue">AirWell</span>
            </h2>
            <p className="text-lg text-muted-foreground font-body italic leading-relaxed mb-8 max-w-md">
              A complete reimagination of home cooling — safer, quieter,
              healthier, and smarter than anything that came before it.
            </p>
            <div className="w-16 h-1 rounded-full bg-primary" />
          </motion.div>

          {/* Right column: solution cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            {SOLUTIONS.map((item, i) => (
              <motion.div
                key={item.title}
                data-ocid={`solution.item.${i + 1}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-secondary rounded-2xl p-5 border border-border hover:shadow-card-hover transition-smooth group"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-smooth">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-sm font-display font-semibold text-foreground mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground font-body leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
