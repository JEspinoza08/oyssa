import { motion } from "framer-motion";
import { Factory, Pickaxe, Truck, Warehouse, Cog, ShoppingBag, Building, Construction } from "lucide-react";

const SECTORS = [
  { icon: Factory, name: "Industria" },
  { icon: Pickaxe, name: "Minería" },
  { icon: Truck, name: "Logística" },
  { icon: Warehouse, name: "Almacenes" },
  { icon: Cog, name: "Manufactura" },
  { icon: ShoppingBag, name: "Retail" },
  { icon: Building, name: "Corporativo" },
  { icon: Construction, name: "Infraestructura" },
];

export function Sectors() {
  return (
    <section id="sectores" className="py-24 lg:py-32 bg-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />
      <div className="container-x relative">
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-bold tracking-widest text-accent uppercase">Sectores</span>
          <h2 className="mt-3 font-display font-bold text-3xl lg:text-5xl text-white leading-tight">
            Sectores que atendemos
          </h2>
          <p className="mt-5 text-white/70 text-lg">
            Trabajamos con clientes en sectores industriales exigentes que requieren rigor técnico,
            seguridad y cumplimiento estricto de plazos.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {SECTORS.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative p-8 rounded-lg bg-secondary/60 border border-white/10 hover:border-accent hover:bg-secondary transition-all cursor-default"
            >
              <s.icon size={36} className="text-accent mb-4 group-hover:scale-110 transition-transform" />
              <div className="font-display font-bold text-lg">{s.name}</div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 rounded-b-lg" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
