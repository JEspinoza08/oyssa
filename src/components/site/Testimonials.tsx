import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  { company: "Minera del Sur S.A.", project: "Mantenimiento de planta concentradora", name: "Carlos Rivas", role: "Gerente de Operaciones", text: "OYSSA demostró capacidad técnica, cumplimiento estricto de plazos y un nivel de seguridad alineado con nuestros estándares más altos." },
  { company: "Industrias Pacífico", project: "Ampliación de planta manufactura", name: "María Salazar", role: "Jefa de Proyectos", text: "Un equipo serio, profesional y con respuesta inmediata. Entregaron la obra antes del plazo previsto, sin observaciones críticas." },
  { company: "Logística Andina", project: "Centro de distribución 8,000 m²", name: "Jorge Quispe", role: "Director de Infraestructura", text: "Excelente gestión integral. La supervisión y los reportes ejecutivos nos dieron control total del avance del proyecto." },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  const next = () => setI((p) => (p + 1) % TESTIMONIALS.length);
  const prev = () => setI((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-accent uppercase">Testimonios</span>
          <h2 className="mt-3 font-display font-bold text-3xl lg:text-5xl text-primary">Lo que dicen nuestros clientes</h2>
        </div>

        <div className="max-w-4xl mx-auto relative bg-primary text-white rounded-lg p-10 lg:p-14 shadow-xl">
          <Quote className="absolute top-6 left-6 text-accent/30" size={64} />
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <p className="text-lg lg:text-2xl leading-relaxed font-light italic">"{t.text}"</p>
              <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap justify-between gap-4">
                <div>
                  <div className="font-display font-bold text-accent">{t.name}</div>
                  <div className="text-sm text-white/70">{t.role} · {t.company}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-white/50 uppercase tracking-widest">Proyecto</div>
                  <div className="text-sm font-medium">{t.project}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-2 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition"><ChevronLeft size={20} /></button>
            <button onClick={next} className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition"><ChevronRight size={20} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
