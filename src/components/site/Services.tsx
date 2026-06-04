import { motion } from "framer-motion";
import {
  HardHat, DraftingCompass, Wrench, Hammer, ClipboardCheck, Eye,
  Factory, Layers3, Building2, ArrowUpRight
} from "lucide-react";

const SERVICES = [
  { icon: HardHat, title: "Obras Civiles", text: "Cimentaciones, edificaciones y obras de infraestructura industrial." },
  { icon: DraftingCompass, title: "Ingeniería y Arquitectura", text: "Diseño técnico, arquitectónico y desarrollo de ingeniería de detalle." },
  { icon: Wrench, title: "Mantenimiento Industrial", text: "Mantenimiento preventivo, predictivo y correctivo para planta operativa." },
  { icon: Hammer, title: "Estructuras Metálicas", text: "Fabricación y montaje de estructuras metálicas certificadas." },
  { icon: ClipboardCheck, title: "Gestión de Proyectos", text: "Planeación, control de costos, plazos y gestión integral de proyectos." },
  { icon: Eye, title: "Supervisión de Obras", text: "Supervisión técnica y aseguramiento de calidad en obra." },
  { icon: Factory, title: "Proyectos EPC", text: "Ingeniería, procura y construcción bajo modalidad llave en mano." },
  { icon: Layers3, title: "Proyectos EPCM", text: "Gerenciamiento integral de construcción y procura para grandes proyectos." },
  { icon: Building2, title: "Remodelaciones Corporativas", text: "Acondicionamiento y remodelación de oficinas y plantas corporativas." },
];

export function Services() {
  return (
    <section id="servicios" className="py-24 lg:py-32 bg-surface">
      <div className="container-x">
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-bold tracking-widest text-accent uppercase">Nuestros Servicios</span>
          <h2 className="mt-3 font-display font-bold text-3xl lg:text-5xl text-primary leading-tight">
            Soluciones integrales en ingeniería y construcción industrial
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            Cubrimos todo el ciclo de vida del proyecto: desde el diseño y la ingeniería hasta
            la ejecución, supervisión, entrega y mantenimiento posterior.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative p-7 rounded-lg bg-card border border-border hover:border-accent transition-all duration-300 hover:shadow-xl hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute top-0 left-0 h-1 w-0 bg-accent group-hover:w-full transition-all duration-500" />
              <div className="w-14 h-14 rounded-md bg-primary text-white flex items-center justify-center group-hover:bg-accent transition-colors">
                <s.icon size={26} />
              </div>
              <h3 className="mt-5 font-display font-bold text-xl text-primary">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              <ArrowUpRight className="absolute top-6 right-6 text-muted-foreground/40 group-hover:text-accent group-hover:rotate-12 transition" size={20} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
