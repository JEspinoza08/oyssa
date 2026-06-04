import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import heroImg from "@/assets/hero-construction.jpg";

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={heroImg}
        alt="Construcción industrial OYSSA Perú"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.75) 100%)" }} />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-transparent to-transparent" />

      <div className="container-x relative z-10 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 border border-accent/30 backdrop-blur-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-accent uppercase">OYSSA Perú · EPC / EPCM</span>
          </div>

          <h1 className="font-display font-black text-white text-balance text-4xl sm:text-5xl lg:text-7xl leading-[1.05] uppercase">
            Ingeniería y Construcción para <span className="text-accent">Proyectos de Alto Impacto</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg lg:text-xl text-white/85 leading-relaxed">
            Desarrollamos soluciones integrales en ingeniería, construcción, arquitectura y mantenimiento
            industrial con altos estándares de calidad, seguridad y cumplimiento.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contacto"
              className="group inline-flex items-center gap-2 rounded-md bg-accent text-accent-foreground px-7 py-3.5 font-semibold shadow-lg hover:shadow-xl hover:translate-y-[-2px] transition-all"
            >
              Solicitar Cotización
              <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
            </a>
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-white/5 backdrop-blur-sm px-7 py-3.5 font-semibold text-white hover:bg-white/15 transition"
            >
              <Play size={16} /> Ver Proyectos
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 max-w-2xl border-t border-white/15 pt-8">
            {[
              { v: "+100", l: "Proyectos ejecutados" },
              { v: "+10", l: "Años de experiencia" },
              { v: "100%", l: "Cobertura nacional" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display font-bold text-3xl lg:text-4xl text-white">{s.v}</div>
                <div className="text-xs lg:text-sm text-white/70 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:block">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-1.5"
        >
          <div className="w-1 h-2 bg-white/70 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
