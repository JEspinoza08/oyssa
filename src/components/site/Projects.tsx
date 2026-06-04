import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, X, ArrowRight } from "lucide-react";
import steel from "@/assets/proj-steel.jpg";
import corp from "@/assets/proj-corporate.jpg";
import maint from "@/assets/proj-maintenance.jpg";
import civil from "@/assets/proj-civil.jpg";
import plant from "@/assets/portfolio-plant.jpg";
import supervision from "@/assets/portfolio-supervision.jpg";

type Cat = "Todos" | "Industrial" | "Construcción" | "Mantenimiento" | "Arquitectura";

const PROJECTS = [
  { img: plant, title: "Ampliación de Planta Industrial", location: "Arequipa", cat: "Industrial", desc: "Montaje electromecánico y obras civiles para expansión productiva.", scope: "Ingeniería de detalle, procura, construcción y comisionamiento.", result: "Entrega a tiempo con cero accidentes registrables." },
  { img: steel, title: "Estructura Metálica Logística", location: "Callao", cat: "Construcción", desc: "Fabricación y montaje de estructura metálica para centro de distribución.", scope: "1,200 toneladas de acero estructural certificado.", result: "Reducción del 18% en plazo de obra programado." },
  { img: maint, title: "Mantenimiento de Turbinas", location: "Cusco", cat: "Mantenimiento", desc: "Mantenimiento mayor de turbinas industriales en planta minera.", scope: "Overhaul completo y pruebas de eficiencia.", result: "Disponibilidad operativa del 99.2%." },
  { img: corp, title: "Remodelación Sede Corporativa", location: "Lima", cat: "Arquitectura", desc: "Diseño y construcción de oficinas corporativas industriales.", scope: "2,800 m² intervenidos, diseño y obra.", result: "Entrega en 90 días con certificación de calidad." },
  { img: civil, title: "Cimentación Planta Manufactura", location: "Ica", cat: "Construcción", desc: "Obras civiles y cimentación profunda para nueva planta.", scope: "Excavación, encofrado, concreto armado.", result: "Cumplimiento de plazos y especificaciones técnicas." },
  { img: supervision, title: "Supervisión Proyecto EPCM", location: "La Libertad", cat: "Industrial", desc: "Gerenciamiento de construcción para complejo industrial.", scope: "Control de avance, calidad y seguridad.", result: "Ahorro del 12% sobre presupuesto inicial." },
];

const CATS: Cat[] = ["Todos", "Industrial", "Construcción", "Mantenimiento", "Arquitectura"];

export function Projects() {
  const [cat, setCat] = useState<Cat>("Todos");
  const [open, setOpen] = useState<typeof PROJECTS[0] | null>(null);
  const list = cat === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.cat === cat);

  return (
    <section id="proyectos" className="py-24 lg:py-32 bg-background">
      <div className="container-x">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-accent uppercase">Portafolio</span>
            <h2 className="mt-3 font-display font-bold text-3xl lg:text-5xl text-primary leading-tight">
              Proyectos que demuestran nuestra capacidad
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-md text-sm font-semibold transition ${
                  cat === c ? "bg-primary text-white" : "bg-muted text-primary hover:bg-primary hover:text-white"
                }`}
              >{c}</button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group rounded-lg overflow-hidden bg-card border border-border hover:shadow-2xl transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={p.img} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wide">{p.cat}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-xl text-primary">{p.title}</h3>
                  <div className="flex items-center gap-1.5 mt-2 text-sm text-muted-foreground">
                    <MapPin size={14} /> {p.location}
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                  <button
                    onClick={() => setOpen(p)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:gap-3 transition-all"
                  >
                    Ver Proyecto <ArrowRight size={16} />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-[100] p-4 flex items-center justify-center overflow-y-auto"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-background rounded-lg max-w-4xl w-full overflow-hidden my-8 relative"
            >
              <button onClick={() => setOpen(null)} className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-accent">
                <X size={20} />
              </button>
              <img src={open.img} alt={open.title} className="w-full h-80 object-cover" />
              <div className="p-8">
                <span className="text-xs font-bold tracking-widest text-accent uppercase">{open.cat}</span>
                <h3 className="font-display font-bold text-3xl text-primary mt-2">{open.title}</h3>
                <div className="flex items-center gap-1.5 mt-2 text-sm text-muted-foreground"><MapPin size={14} /> {open.location}</div>
                <p className="mt-5 text-muted-foreground leading-relaxed">{open.desc}</p>
                <div className="grid sm:grid-cols-2 gap-6 mt-8">
                  <div>
                    <h4 className="font-display font-bold text-primary uppercase text-sm tracking-wide">Alcance</h4>
                    <p className="mt-2 text-sm text-muted-foreground">{open.scope}</p>
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-primary uppercase text-sm tracking-wide">Resultados</h4>
                    <p className="mt-2 text-sm text-muted-foreground">{open.result}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
