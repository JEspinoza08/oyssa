import { motion } from "framer-motion";
import { Search, PencilRuler, CalendarCheck, HardHat, Eye, PackageCheck } from "lucide-react";

const STEPS = [
  { icon: Search, title: "Diagnóstico", text: "Análisis técnico inicial y levantamiento de requerimientos." },
  { icon: PencilRuler, title: "Ingeniería", text: "Desarrollo de ingeniería conceptual, básica y de detalle." },
  { icon: CalendarCheck, title: "Planificación", text: "Cronograma, presupuesto y plan de seguridad y calidad." },
  { icon: HardHat, title: "Ejecución", text: "Construcción y montaje con personal y equipos calificados." },
  { icon: Eye, title: "Supervisión", text: "Control de calidad, avance y cumplimiento normativo." },
  { icon: PackageCheck, title: "Entrega", text: "Pruebas, comisionamiento y transferencia operativa." },
];

export function Process() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="container-x">
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-bold tracking-widest text-accent uppercase">Metodología</span>
          <h2 className="mt-3 font-display font-bold text-3xl lg:text-5xl text-primary leading-tight">
            Nuestro proceso de trabajo
          </h2>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-10 left-[8%] right-[8%] h-0.5 bg-border" />
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-4 relative">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center relative z-10 border-4 border-background shadow-lg">
                  <s.icon size={28} />
                </div>
                <div className="mt-1 font-display font-black text-accent text-xs tracking-widest">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="mt-2 font-display font-bold text-primary text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
