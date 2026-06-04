import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Award, ShieldCheck, Handshake, Target } from "lucide-react";
import teamImg from "@/assets/team-engineers.jpg";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1500;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.floor(p * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

const PILLARS = [
  { icon: Award, title: "Experiencia", text: "Más de una década ejecutando proyectos industriales complejos en todo el Perú." },
  { icon: Target, title: "Calidad", text: "Cumplimos con los más altos estándares técnicos y normativos de la industria." },
  { icon: ShieldCheck, title: "Seguridad", text: "Cultura de seguridad ocupacional aplicada en cada etapa del proyecto." },
  { icon: Handshake, title: "Compromiso", text: "Equipos comprometidos con plazos, presupuesto y resultados verificables." },
];

export function About() {
  return (
    <section id="nosotros" className="py-24 lg:py-32 bg-background">
      <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative rounded-lg overflow-hidden shadow-2xl">
            <img src={teamImg} alt="Equipo de ingeniería OYSSA" className="w-full h-[520px] object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent" />
          </div>
          <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-accent text-accent-foreground p-6 rounded-lg shadow-xl max-w-[220px]">
            <div className="font-display font-black text-4xl"><Counter to={10} suffix="+" /></div>
            <div className="text-sm font-medium mt-1">Años construyendo industria peruana</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs font-bold tracking-widest text-accent uppercase">Quiénes Somos</span>
          <h2 className="mt-3 font-display font-bold text-3xl lg:text-5xl text-primary leading-tight">
            Socios estratégicos para proyectos industriales <span className="text-accent">de gran escala</span>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
            OYSSA PERÚ es una empresa especializada en ingeniería, construcción, arquitectura
            y mantenimiento industrial. Acompañamos a operadores y contratistas en la ejecución
            de proyectos EPC y EPCM con un enfoque integral, seguro y orientado a resultados.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {PILLARS.map((p) => (
              <div key={p.title} className="p-5 rounded-lg border border-border bg-card hover:border-accent hover:shadow-md transition-all">
                <p.icon className="text-accent" size={28} />
                <div className="mt-3 font-display font-bold text-primary">{p.title}</div>
                <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6">
            <div>
              <div className="font-display font-black text-3xl text-primary"><Counter to={100} suffix="+" /></div>
              <div className="text-xs text-muted-foreground mt-1">Proyectos</div>
            </div>
            <div>
              <div className="font-display font-black text-3xl text-primary"><Counter to={50} suffix="+" /></div>
              <div className="text-xs text-muted-foreground mt-1">Clientes corporativos</div>
            </div>
            <div>
              <div className="font-display font-black text-3xl text-primary"><Counter to={24} suffix="/7" /></div>
              <div className="text-xs text-muted-foreground mt-1">Soporte en campo</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
