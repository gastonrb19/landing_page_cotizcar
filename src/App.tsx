import { motion } from "motion/react";
import { useState } from "react";
import {
  Bolt,
  ShieldCheck,
  MousePointer2,
  Timer,
  CheckCircle2,
  Mail,
  Phone,
  Headset,
  Wrench,
  MousePointerClick,
  Megaphone,
} from "lucide-react";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl rounded-2xl border border-white/10 bg-white/40 backdrop-blur-xl flex justify-between items-center px-6 md:px-8 py-4 z-50 shadow-lg"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 kinetic-gradient rounded-lg flex items-center justify-center">
          <Bolt className="text-white w-5 h-5" />
        </div>
        <span className="text-2xl font-bold tracking-tighter text-primary font-display">
          Cotizcar
        </span>
      </div>

      <div className="hidden md:flex gap-8">
        {["¿Qué es?", "¿Por qué?", "¿Cómo?", "Costos", "Contacto"].map(
          (item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace("¿", "").replace("?", "").replace(" ", "-")}`}
              className="font-display uppercase tracking-widest text-[10px] font-bold text-slate-600 hover:text-primary transition-colors"
            >
              {item}
            </a>
          ),
        )}
      </div>

      <a
        href="https://wa.me/+56942151261"
        target="_blank"
        className="kinetic-gradient text-white px-5 py-2 rounded-xl font-display uppercase text-[10px] font-bold tracking-widest hover:scale-105 transition-transform shadow-lg shadow-primary/20"
      >
        Contactarme
      </a>
    </motion.nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,_rgba(123,44,191,0.08),transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full md:w-3/4 h-3/4 opacity-40 md:opacity-100">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1920"
            alt="Luxury Car"
            className="w-full h-full object-contain object-right-bottom mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:col-span-7 lg:col-span-6"
        >
          <h2 className="font-display text-primary text-sm tracking-[0.4em] uppercase mb-4 font-bold">
            servicio integral
          </h2>
          <h1 className="font-display text-6xl md:text-8xl font-bold leading-none tracking-tighter mb-6 text-on-surface">
            Crece con
            <br />
            <span className="bg-clip-text text-primary">Cotizcar</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-xl mb-10 leading-relaxed">
            El servicio de gestión digital definitivo. Realizamos la presencia
            digital para tu negocio y la conectamos con las diferentes
            plataformas disponibles.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://wa.me/+56942151261"
              target="_blank"
              className="kinetic-gradient text-white px-8 py-4 rounded-xl font-display tracking-widest text-xs font-bold uppercase hover:shadow-xl hover:shadow-primary/30 transition-all"
            >
              Escribir al Whatsapp
            </a>
            <a
              href="#como"
              className="bg-white border border-slate-200 text-slate-600 px-8 py-4 rounded-xl font-display tracking-widest text-xs font-bold uppercase hover:bg-slate-50 transition-all"
            >
              Ver más
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="md:col-span-5 lg:col-span-6 hidden md:block"
        >
          <div className="glass-dark p-8 rounded-[2rem] border border-white/20 shadow-2xl space-y-6 max-w-sm ml-auto">
            <div className="flex justify-between items-end">
              <span className="font-display text-primary text-3xl font-bold">
                90%
              </span>
              <span className="font-display text-[10px] text-slate-500 tracking-widest uppercase font-bold">
                Venta digital
              </span>
            </div>
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "85%" }}
                transition={{ duration: 1.5, delay: 0.8 }}
                className="h-full kinetic-gradient"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/60 p-4 rounded-2xl">
                <span className="block font-display text-[10px] text-slate-500 mb-1 uppercase font-bold">
                  PRESIÓN
                </span>
                <span className="font-display text-lg font-bold">32 PSI</span>
              </div>
              <div className="bg-white/60 p-4 rounded-2xl">
                <span className="block font-display text-[10px] text-slate-500 mb-1 uppercase font-bold">
                  TEMP
                </span>
                <span className="font-display text-lg font-bold">92°C</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Definition = () => {
  return (
    <section id="qué-es" className="py-32 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000"
                alt="Dashboard"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 glass-hud p-8 rounded-3xl border border-white/40 shadow-xl hidden lg:block max-w-xs bg-white/80">
              <p className="font-display text-primary text-3xl font-bold mb-2">
                Mínimo
              </p>
              <p className="text-sm font-medium text-white">
                El esfuerzo realizado por los proveedores al utilizar Cotizcar
                es mínimo, aún así este genera un gran impacto gracias a la
                gestión realizado por Cotizcar.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-primary text-sm tracking-[0.5em] uppercase mb-6 font-bold">
              Definición
            </h2>
            <h3 className="font-display text-5xl font-bold tracking-tight mb-8">
              ¿Qué es Cotizcar?
            </h3>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                Cotizcar es un servicio integral que alivia y aumenta las ventas
                digitales de los proveedores relacionados al área automotriz.
              </p>
              <p>
                Realizamos la gestión digital necesaria para que tu presencia
                digital sea mayor y que tus ventas online aumenten con el mínimo
                esfuerzo requerido.
              </p>
            </div>
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`w-12 h-12 rounded-full border-4 border-white ${i === 1 ? "bg-primary" : i === 2 ? "bg-slate-400" : "bg-slate-800"}`}
                  ></div>
                ))}
              </div>
              <p className="text-sm font-medium text-slate-500 max-w-[240px]">
                Ofrecemos + de 10 servicios integrados que potencian tus ventas
                en el mundo digital.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Strengths = () => {
  return (
    <section id="por-qué" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <h2 className="font-display text-primary text-sm tracking-[0.5em] uppercase mb-6 font-bold">
            FORTALEZAS DE NUESTRO SERVICIO
          </h2>
          <h3 className="font-display text-5xl font-bold tracking-tight">
            Fácil y rápido.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <motion.div
            whileHover={{ y: -5 }}
            className="md:col-span-2 md:row-span-2 bg-slate-100 rounded-[2.5rem] p-10 flex flex-col justify-between group hover:bg-primary transition-all duration-500 overflow-hidden relative min-h-[400px]"
          >
            <div className="relative z-10">
              <Bolt className="text-primary group-hover:text-white w-12 h-12 mb-8 transition-colors" />
              <h4 className="font-display text-3xl font-bold mb-4 group-hover:text-white transition-colors">
                Una plataforma para todo
              </h4>
              <p className="text-slate-600 group-hover:text-white/80 transition-colors max-w-xs leading-relaxed">
                Ya no te preocupes más de las diferentes redes sociales,
                plataformas y trabajo relacionado a la venta digital. Con los
                datos que entregas integramos un conjunto amplio de plataformas
                que aumenten la venta digital de tu empresa.
              </p>
            </div>
            <div className="absolute right-[-20px] bottom-[-20px] opacity-5 group-hover:opacity-10 transition-opacity">
              <Timer
                size={240}
                className="text-slate-900 group-hover:text-white"
              />
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="md:col-span-2 bg-white rounded-[2rem] p-8 border border-slate-100 flex items-center gap-8 hover:shadow-xl transition-all"
          >
            <div className="w-16 h-16 rounded-2xl kinetic-gradient flex items-center justify-center shrink-0">
              <ShieldCheck className="text-white w-8 h-8" />
            </div>
            <div>
              <h4 className="font-display text-xl font-bold mb-2">
                Bajo costo
              </h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                No somos un servicio convencional. Solamente pagaras por lo que
                ganes, si tu creces nosotros también.
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="md:col-span-2 bg-white rounded-[2rem] p-8 border border-slate-100 flex items-center gap-8 hover:shadow-xl transition-all"
          >
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0">
              <MousePointer2 className="text-slate-600 w-8 h-8" />
            </div>
            <div>
              <h4 className="font-display text-xl font-bold mb-2">
                Control Intuitivo
              </h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                No te agobiamos con millones de módulos. Solamente lo necesario
                para el buen funcionamiento y lo más fácil posible.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    {
      id: "01",
      title: "carga información",
      desc: "En esta etapa el proveedor deberá realizar la carga de los productos a la plataforma cotizcar.",
    },
    {
      id: "02",
      title: "revisión información",
      desc: "Chequeamos que la información cargada sea fidedigna.",
    },
    {
      id: "03",
      title: "publicitación digital",
      desc: "Realizamos la publicación de tus productos en diferentes plataformas y publicitamos estas.",
    },
    {
      id: "04",
      title: "ventas y comunicación",
      desc: "Realizamos el seguimiento y acompañamiento digital a tus clientes. Una vez concretada la venta te comunicaremos lo más pronto posible.",
    },
    {
      id: "05",
      title: "mejorar y repetir",
      desc: "Analizamos los datos y el proceso empleado para concretar las ventas. Te entregamos el feedback y mejoramos gradualmente.",
    },
  ];

  return (
    <section
      id="cómo"
      className="py-32 bg-on-surface text-white relative overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-primary-light text-sm tracking-[0.5em] uppercase mb-6 font-bold">
              EL PROCESO
            </h2>
            <h3 className="font-display text-5xl font-bold tracking-tight">
              5 pasos simples para el éxito.
            </h3>
          </div>
          <div className="font-display text-primary-light text-6xl opacity-30 font-bold">
            #01-05
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">
          {steps.map((step) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="mb-8 flex items-baseline gap-4">
                <span className="font-display text-6xl text-primary-light opacity-20 group-hover:opacity-100 transition-opacity font-bold">
                  {step.id}
                </span>
                <div className="h-[1px] grow bg-white/10"></div>
              </div>
              <h4 className="font-display text-lg mb-4 tracking-wider uppercase font-bold">
                {step.title}
              </h4>
              <p className="text-white/50 text-sm leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Costs = () => {
  const plans = [
    {
      title: "PUBLICIDAD FÍSICA (opcional)",
      price: "15.900",
      features: ["Stickers", "Panfletos"],
      icon: <Megaphone className="w-5 h-5" />,
      featured: false,
    },
    {
      title: "Cobro por comisión",
      price: "10%",
      features: [
        "Solo pagas si vendes",
        "Comisión sobre el valor neto",
        "Facturación incluida",
      ],
      icon: <Wrench className="w-5 h-5" />,
      featured: true,
      tag: "SERVICIO INICIAL",
    },
    {
      title: "PUBLICIDAD DIGITAL (opcional)",
      price: "19.900",
      features: [
        "Publicidad en redes sociales",
        "Publicidad en google",
        "Publicidad web",
      ],
      icon: <MousePointerClick className="w-5 h-5" />,
      featured: false,
    },
  ];

  return (
    <section id="costos" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-display text-primary text-sm tracking-[0.5em] uppercase mb-6 font-bold">
            BAJO COSTO
          </h2>
          <h3 className="font-display text-5xl font-bold tracking-tight">
            Costos asociados
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {plans.map((plan) => (
            <motion.div
              key={plan.title}
              whileHover={{ y: -10 }}
              className={`p-10 rounded-[2.5rem] border transition-all ${
                plan.featured
                  ? "bg-white shadow-2xl border-primary relative z-10 scale-105"
                  : "bg-slate-50 border-transparent hover:border-slate-200"
              }`}
            >
              {plan.featured && (
                <div className="absolute top-0 right-8 -translate-y-1/2 kinetic-gradient text-white px-4 py-1 rounded-full font-display text-[10px] tracking-widest font-bold">
                  {plan.tag}
                </div>
              )}
              <h4
                className={`font-display text-sm mb-8 font-bold ${plan.featured ? "text-primary" : "text-slate-400"}`}
              >
                {plan.title}
              </h4>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="font-display text-3xl font-bold">$</span>
                <span className="font-display text-3xl font-bold">
                  {plan.price}
                </span>
                <span className="text-slate-400 font-medium">/mes</span>
              </div>
              <ul className="space-y-4 mb-12">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-slate-600 font-medium"
                  >
                    <CheckCircle2 className="text-primary w-4 h-4" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-4 rounded-xl flex items-center justify-center transition-all ${
                  plan.featured
                    ? "kinetic-gradient text-white shadow-lg shadow-primary/20"
                    : "border border-slate-300 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {plan.icon}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    empresa: "",
    descripcion: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const { nombre, empresa, descripcion } = formData;

    // Construimos el mensaje base
    const texto = `Hola me llamo ${nombre} de la empresa ${empresa} me gusta cotizcar porque ${descripcion}, necesito información al respecto.`;

    // Codificamos el mensaje para que sea válido en una URL
    const mensajeCodificado = encodeURIComponent(texto);
    const whatsappUrl = `https://wa.me/56942151261?text=${mensajeCodificado}`;

    // Abrimos en una nueva pestaña
    window.open(whatsappUrl, "_blank");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contacto" className="py-32 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto bg-white rounded-[3rem] overflow-hidden shadow-2xl grid md:grid-cols-2">
          <div className="p-12 md:p-16 kinetic-gradient text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-10">
              <Headset size={300} />
            </div>
            <div className="relative z-10">
              <h2 className="font-display text-white/60 text-sm tracking-[0.5em] uppercase mb-6 font-bold">
                PONTE EN CONTACTO
              </h2>
              <h3 className="font-display text-5xl font-bold mb-8 leading-tight">
                ¿Listo para el siguiente nivel?
              </h3>
              <p className="text-white/70 text-lg max-w-sm mb-12">
                Estas a un paso de crear presencia digital para tu negocio y
                aumentar tus ventas online.
              </p>
            </div>
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="font-display font-bold">
                  <a href="mailto:tienda@cotizcar.cl">tienda@cotizcar.cl</a>
                </span>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <a target="_blank" href="https://wa.me/+56942151261">
                  <span className="font-display font-bold">+56 942151261</span>
                </a>
              </div>
            </div>
          </div>

          <div className="p-12 md:p-16">
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="block font-display text-[10px] text-slate-400 tracking-widest uppercase font-bold">
                  Nombre
                </label>
                <input
                  type="text"
                  name="nombre"
                  required
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-transparent border-0 border-b border-slate-200 py-3 focus:ring-0 focus:border-primary transition-all placeholder:text-slate-300"
                />
              </div>

              <div className="space-y-2">
                <label className="block font-display text-[10px] text-slate-400 tracking-widest uppercase font-bold">
                  Empresa
                </label>
                <input
                  type="text"
                  name="empresa"
                  required
                  value={formData.empresa}
                  onChange={handleChange}
                  placeholder="Cotizcar"
                  className="w-full bg-transparent border-0 border-b border-slate-200 py-3 focus:ring-0 focus:border-primary transition-all placeholder:text-slate-300"
                />
              </div>

              <div className="space-y-2">
                <label className="block font-display text-[10px] text-slate-400 tracking-widest uppercase font-bold">
                  Mensaje
                </label>
                <textarea
                  rows={3}
                  name="descripcion"
                  required
                  value={formData.descripcion}
                  onChange={handleChange}
                  placeholder="Cuéntanos que te intereso del servicio.."
                  className="w-full bg-transparent border-0 border-b border-slate-200 py-3 focus:ring-0 focus:border-primary transition-all placeholder:text-slate-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-5 kinetic-gradient text-white rounded-2xl font-display tracking-[0.2em] text-xs font-bold uppercase hover:shadow-xl hover:shadow-primary/30 transition-all"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white py-16 border-t border-slate-100">
      <div className="container mx-auto px-6 flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-2">
          <span className="font-display font-bold text-2xl text-primary">
            Cotizcar
          </span>
          <p className="text-slate-400 text-sm">© 2026 Cotizcar</p>
        </div>
        <div className="flex gap-8">
          {["Instagram", "Facebook"].map((social) => (
            <a
              key={social}
              href="#"
              className="text-primary font-bold hover:opacity-70 transition-opacity"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary/10 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <Definition />
        <Strengths />
        <Process />
        <Costs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
