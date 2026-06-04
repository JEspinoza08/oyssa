import welding from "@/assets/portfolio-welding.jpg";
import plant from "@/assets/portfolio-plant.jpg";
import supervision from "@/assets/portfolio-supervision.jpg";
import team from "@/assets/portfolio-team.jpg";
import steel from "@/assets/proj-steel.jpg";
import { motion } from "framer-motion";

export function Portfolio() {
  return (
    <section className="py-24 lg:py-32 bg-secondary text-white">
      <div className="container-x">
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-bold tracking-widest text-accent uppercase">Portafolio Visual</span>
          <h2 className="mt-3 font-display font-bold text-3xl lg:text-5xl leading-tight">
            Proyectos que <span className="text-accent">Construyen Confianza</span>
          </h2>
          <p className="mt-5 text-white/70 text-lg">
            Personal en campo, soldadura especializada, supervisión técnica y obras terminadas:
            así trabajamos cada día para garantizar resultados de clase mundial.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-4 lg:gap-5">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="col-span-12 lg:col-span-8 row-span-2 group relative overflow-hidden rounded-lg h-[400px] lg:h-[620px]">
            <img src={plant} alt="Planta industrial OYSSA" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-accent text-xs font-bold tracking-widest uppercase">Obras Terminadas</div>
              <div className="font-display font-bold text-2xl lg:text-3xl mt-2">Complejo industrial entregado</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="col-span-6 lg:col-span-4 group relative overflow-hidden rounded-lg h-[300px]">
            <img src={welding} alt="Soldadura especializada" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <div className="text-accent text-xs font-bold tracking-widest uppercase">Soldadura</div>
              <div className="font-display font-bold text-xl mt-1">Estructuras certificadas</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="col-span-6 lg:col-span-4 group relative overflow-hidden rounded-lg h-[300px]">
            <img src={supervision} alt="Supervisión de obra" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <div className="text-accent text-xs font-bold tracking-widest uppercase">Supervisión</div>
              <div className="font-display font-bold text-xl mt-1">Control en campo</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="col-span-12 lg:col-span-6 group relative overflow-hidden rounded-lg h-[300px]">
            <img src={team} alt="Equipo OYSSA en campo" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <div className="text-accent text-xs font-bold tracking-widest uppercase">Equipos de Trabajo</div>
              <div className="font-display font-bold text-xl mt-1">Personal calificado en obra</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }} className="col-span-12 lg:col-span-6 group relative overflow-hidden rounded-lg h-[300px]">
            <img src={steel} alt="Estructuras metálicas" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <div className="text-accent text-xs font-bold tracking-widest uppercase">Estructuras Metálicas</div>
              <div className="font-display font-bold text-xl mt-1">Montaje a gran escala</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
