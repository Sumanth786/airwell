import { motion } from "motion/react";

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      data-ocid="hero.section"
      className="gradient-hero min-h-screen flex items-center pt-16 overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-6xl py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-secondary text-primary text-xs font-display font-semibold tracking-widest uppercase mb-6 border border-primary/20">
                Blade-Free Smart Cooling
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-foreground leading-[1.05] tracking-tight mb-6"
            >
              Safe. <span className="text-gradient-blue">Silent.</span>
              <br />
              Smart Cooling.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground font-body italic leading-relaxed mb-10 max-w-md"
            >
              Experience bladeless cooling with cleaner air and intelligent
              comfort — designed for modern homes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap gap-4"
            >
              <button
                type="button"
                data-ocid="hero.buynow.primary_button"
                onClick={() => scrollTo("#pricing")}
                className="px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-display font-semibold text-base transition-smooth hover:opacity-90 shadow-elevated"
              >
                Buy Now
              </button>
              <button
                type="button"
                data-ocid="hero.learnmore.secondary_button"
                onClick={() => scrollTo("#features")}
                className="px-8 py-3.5 rounded-full bg-secondary text-foreground font-display font-semibold text-base transition-smooth hover:bg-primary/10 border border-border"
              >
                Learn More
              </button>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center gap-6 mt-10"
            >
              {["28 dB Silent", "HEPA Filtered", "App Controlled"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="flex items-center gap-2 text-sm text-muted-foreground font-display"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {badge}
                  </span>
                ),
              )}
            </motion.div>
          </div>

          {/* Right: Product Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-primary/8 blur-3xl scale-110" />
              <motion.img
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                src="/assets/generated/airwell-hero.dim_600x700.png"
                alt="AirWell Bladeless Smart Fan"
                className="relative w-72 sm:w-80 lg:w-96 object-contain drop-shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
