import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: FormEvent) => {
  e.preventDefault();

  const form = e.target as HTMLFormElement;
  const data = new FormData(form);

  const nombre = data.get("nombre");
  const empresa = data.get("empresa");
  const correo = data.get("correo");
  const telefono = data.get("telefono");
  const servicio = data.get("servicio");
  const mensaje = data.get("mensaje");

  const numeroWhatsapp = "51923270325"; // cambia aquí el número real

  const texto = `
Hola, deseo solicitar información sobre los servicios de OYSSA PERÚ.

*Nombre:* ${nombre}
*Empresa:* ${empresa}
*Correo:* ${correo}
*Teléfono:* ${telefono || "No indicado"}
*Servicio requerido:* ${servicio}

*Mensaje:*
${mensaje}
  `;

  const url = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(texto)}`;

  window.open(url, "_blank");

  form.reset();
};

  return (
    <section id="contacto" className="py-24 lg:py-32 bg-surface">
      <div className="container-x grid lg:grid-cols-5 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2"
        >
          <span className="text-xs font-bold tracking-widest text-accent uppercase">Contacto</span>
          <h2 className="mt-3 font-display font-bold text-3xl lg:text-5xl text-primary leading-tight">
            Hablemos de su próximo proyecto
          </h2>
          <p className="mt-5 text-muted-foreground">
            Cuéntenos los requerimientos de su proyecto. Le responderemos con una propuesta técnica
            y comercial detallada.
          </p>

          <div className="mt-10 space-y-5">
            <a href="mailto:comercial@oyssaperu.com" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-md bg-primary text-white flex items-center justify-center group-hover:bg-accent transition"><Mail size={20} /></div>
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Correo</div>
                <div className="font-semibold text-primary">comercial@oyssaperu.com</div>
              </div>
            </a>
            <a href="tel:+51923270235" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-md bg-primary text-white flex items-center justify-center group-hover:bg-accent transition"><Phone size={20} /></div>
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Teléfono</div>
                <div className="font-semibold text-primary">+51 923 270 235</div>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-md bg-primary text-white flex items-center justify-center"><MapPin size={20} /></div>
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Oficina</div>
                <div className="font-semibold text-primary">Lima, Perú</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={onSubmit}
          className="lg:col-span-3 bg-card p-8 lg:p-10 rounded-lg border border-border shadow-lg"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Nombre" name="nombre" required />
            <Field label="Empresa" name="empresa" required />
            <Field label="Correo" name="correo" type="email" required />
            <Field label="Teléfono" name="telefono" type="tel" />
          </div>

          <div className="mt-5">
            <label className="text-sm font-semibold text-primary">Servicio requerido</label>
            <select required name="servicio" className="mt-2 w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-accent text-sm">
              <option value="">Seleccione un servicio</option>
              <option>Obras Civiles</option>
              <option>Ingeniería y Arquitectura</option>
              <option>Mantenimiento Industrial</option>
              <option>Estructuras Metálicas</option>
              <option>Gestión de Proyectos</option>
              <option>Supervisión de Obras</option>
              <option>Proyectos EPC</option>
              <option>Proyectos EPCM</option>
              <option>Remodelaciones Corporativas</option>
            </select>
          </div>

          <div className="mt-5">
            <label className="text-sm font-semibold text-primary">Mensaje</label>
            <textarea required name="mensaje" rows={5} className="mt-2 w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-accent text-sm" placeholder="Describa brevemente el proyecto, ubicación y plazos estimados..." />
          </div>

          <button
            type="submit"
            disabled={loading || sent}
            className="mt-7 w-full inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground font-semibold px-6 py-3.5 rounded-md hover:opacity-90 transition shadow-md disabled:opacity-60"
          >
            {sent ? (<><CheckCircle2 size={20} /> Mensaje enviado con éxito</>) : (<>{loading ? "Enviando..." : (<><Send size={18} /> Enviar por WhatsApp</>)}</>)}
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-sm font-semibold text-primary">{label}{required && " *"}</label>
      <input type={type} name={name} required={required} className="mt-2 w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-accent text-sm" />
    </div>
  );
}
