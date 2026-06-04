import { ShieldCheck, Award, FileCheck, HardHat } from "lucide-react";
import { motion } from "framer-motion";

const CERTS = [
  { icon: ShieldCheck, title: "ISO 45001", text: "Sistema de gestión de seguridad y salud ocupacional." },
  { icon: Award, title: "ISO 9001", text: "Sistema de gestión de calidad certificado." },
  { icon: FileCheck, title: "ISO 14001", text: "Gestión ambiental responsable en obra." },
  { icon: HardHat, title: "Homologaciones", text: "Empresas homologadas SGS y proveedores corporativos." },
];

export function Certifications() {
  return (
    <section className="py-24 lg:py-32 bg-surface border-y border-border">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest text-accent uppercase">Certificaciones</span>
          <h2 className="mt-3 font-display font-bold text-3xl lg:text-5xl text-primary leading-tight">
            Estándares que respaldan nuestro trabajo
          </h2>
          <p className="mt-4 text-muted-foreground">
            Cumplimos con las certificaciones, homologaciones y protocolos exigidos por la industria y minería peruana.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CERTS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center p-7 rounded-lg bg-card border border-border hover:border-accent hover:shadow-md transition-all"
            >
              <div className="w-16 h-16 rounded-full bg-primary text-white mx-auto flex items-center justify-center mb-4">
                <c.icon size={28} />
              </div>
              <h3 className="font-display font-bold text-primary">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
