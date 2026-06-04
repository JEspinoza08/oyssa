import { Facebook, Linkedin, Instagram, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container-x py-16 grid lg:grid-cols-4 gap-10">
        <div>
          <div className="h-12 px-4 rounded bg-white inline-flex items-center justify-center font-display font-black text-primary tracking-tight">OYSSA</div>
          <p className="mt-5 text-sm text-white/70 leading-relaxed">
            Empresa peruana especializada en ingeniería, construcción, arquitectura,
            mantenimiento industrial y proyectos EPC/EPCM.
          </p>
          <div className="flex gap-3 mt-6">
            {[Facebook, Linkedin, Instagram].map((Icon, i) => (
              <a key={i} href="#" aria-label="Red social" className="w-10 h-10 rounded-md border border-white/15 flex items-center justify-center hover:bg-accent hover:border-accent transition"><Icon size={18} /></a>
            ))}
          </div>
        </div>

        <div>
          <div className="font-display font-bold uppercase text-sm tracking-widest text-accent">Servicios</div>
          <ul className="mt-5 space-y-2 text-sm text-white/75">
            <li><a href="#servicios" className="hover:text-accent transition">Obras Civiles</a></li>
            <li><a href="#servicios" className="hover:text-accent transition">Ingeniería y Arquitectura</a></li>
            <li><a href="#servicios" className="hover:text-accent transition">Mantenimiento Industrial</a></li>
            <li><a href="#servicios" className="hover:text-accent transition">Estructuras Metálicas</a></li>
            <li><a href="#servicios" className="hover:text-accent transition">Proyectos EPC / EPCM</a></li>
          </ul>
        </div>

        <div>
          <div className="font-display font-bold uppercase text-sm tracking-widest text-accent">Empresa</div>
          <ul className="mt-5 space-y-2 text-sm text-white/75">
            <li><a href="#nosotros" className="hover:text-accent transition">Nosotros</a></li>
            <li><a href="#proyectos" className="hover:text-accent transition">Proyectos</a></li>
            <li><a href="#sectores" className="hover:text-accent transition">Sectores</a></li>
            <li><a href="#por-que" className="hover:text-accent transition">Por Qué OYSSA</a></li>
            <li><a href="#contacto" className="hover:text-accent transition">Contacto</a></li>
          </ul>
        </div>

        <div>
          <div className="font-display font-bold uppercase text-sm tracking-widest text-accent">Contacto</div>
          <ul className="mt-5 space-y-3 text-sm text-white/75">
            <li className="flex gap-2"><MapPin size={16} className="text-accent shrink-0 mt-0.5" /> Lima, Perú</li>
            <li className="flex gap-2"><Mail size={16} className="text-accent shrink-0 mt-0.5" /> comercial@oyssaperu.com</li>
            <li className="flex gap-2"><Phone size={16} className="text-accent shrink-0 mt-0.5" /> +51 923 270 235</li>
          </ul>
          <div className="mt-5 rounded-md overflow-hidden border border-white/10 h-32">
            <iframe
              title="Mapa OYSSA"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-77.1%2C-12.15%2C-76.95%2C-12.0&layer=mapnik"
              className="w-full h-full opacity-80"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-5 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/55">
          <div>© {new Date().getFullYear()} OYSSA PERÚ. Todos los derechos reservados.</div>
          <div>Ingeniería · Construcción · EPC · EPCM</div>
        </div>
      </div>
    </footer>
  );
}
