import { motion } from "framer-motion";
import { Users, Clock, Layers, ShieldCheck, BadgeCheck, Headphones } from "lucide-react";

const ITEMS = [
  { icon: Users, title: "Equipo Multidisciplinario", text: "Ingenieros civiles, mecánicos, eléctricos, arquitectos y supervisores certificados." },
  { icon: Clock, title: "Cumplimiento de Plazos", text: "Control estricto de cronogramas con métricas medibles." },
  { icon: Layers, title: "Gestión Integral", text: "Diseño, procura, construcción y entrega bajo un solo responsable." },
  { icon: ShieldCheck, title: "Seguridad Ocupacional", text: "Cultura HSE aplicada, indicadores LTIF y TRIFR en estándar internacional." },
  { icon: BadgeCheck, title: "Experiencia Comprobada", text: "Portafolio de proyectos industriales ejecutados en todo el Perú." },
  { icon: Headphones, title: "Atención Personalizada", text: "Comunicación directa con líderes de proyecto y reportes ejecutivos." },
];

export function WhyUs() {
  return (
    <section id="por-que" className="py-24 lg:py-32 bg-gradient-to-br from-primary via-secondary to-primary text-white relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container-x relative">
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-bold tracking-widest text-accent uppercase">Por Qué OYSSA</span>
          <h2 className="mt-3 font-display font-bold text-3xl lg:text-5xl leading-tight">
            La elección de gerentes y operadores que <span className="text-accent">no admiten errores</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ITEMS.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="p-7 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 hover:border-accent hover:bg-white/10 transition-all"
            >
              <it.icon className="text-accent" size={32} />
              <h3 className="mt-4 font-display font-bold text-xl">{it.title}</h3>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">{it.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
