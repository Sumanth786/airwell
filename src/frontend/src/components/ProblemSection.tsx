import { AlertTriangle, Volume2, Wind, Wrench } from "lucide-react";
import { motion } from "motion/react";

const PROBLEMS = [
  {
    icon: AlertTriangle,
    title: "Unsafe for Kids & Pets",
    description:
      "Spinning blades pose constant injury risks around children and animals — a daily household hazard.",
  },
  {
    icon: Volume2,
    title: "Noisy & Disruptive",
    description:
      "Traditional fans generate loud buzzing that disturbs sleep, focus, and peaceful family time.",
  },
  {
    icon: Wind,
    title: "Spreads Dust & Allergens",
    description:
      "Conventional fans push unfiltered air filled with dust, mold spores, and allergens throughout your home.",
  },
  {
    icon: Wrench,
    title: "High Maintenance",
    description:
      "Greasy blade cleaning, motor oiling, and frequent repairs add time, effort, and cost.",
  },
];

export default function ProblemSection() {
  return (
    <section
      id="problem"
      data-ocid="problem.section"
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
            The Problem
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground tracking-tight">
            Why Traditional Fans Fall Short
          </h2>
          <p className="mt-4 text-muted-foreground font-body italic text-lg max-w-xl mx-auto">
            Decades-old design, same old problems.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROBLEMS.map((item, i) => (
            <motion.div
              key={item.title}
              data-ocid={`problem.item.${i + 1}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-2xl p-6 border border-border shadow-subtle hover:shadow-elevated transition-smooth group"
            >
              <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center mb-4 group-hover:bg-destructive/15 transition-smooth">
                <item.icon className="w-5 h-5 text-destructive" />
              </div>
              <h3 className="text-base font-display font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
