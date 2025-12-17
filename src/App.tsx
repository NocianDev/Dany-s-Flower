import React, { useState, type JSX } from "react";

/*
  Archivo: App.tsx (TypeScript + React)
  Proyecto: Vite + React + TailwindCSS (recomendado)

  Correcciones TypeScript incluidas:
  - Tipado de estados (`active`, `modal`) para evitar `never` o `null` solamente.
  - Tipado de eventos (form submit, select change, click) para evitar `implicit any`.
  - Uso de unión `Flower | null` para el modal y correctas comprobaciones de nulidad.
*/

type ActiveTab = "inicio" | "flores" | "contacto";

type Flower = {
  id: number;
  name: string;
  desc: string;
  price: string;
  img: string;
};

export default function App(): JSX.Element {
  const [active, setActive] = useState<ActiveTab>("inicio");
  const [modal, setModal] = useState<Flower | null>(null);

  const flowers: Flower[] = [
    { id: 1, name: "Ramo Primavera", price: "$450", img: "/image/Flor1.png", desc: "Mezcla de rosas y gypsophila, perfecto para cumpleaños." },
    { id: 2, name: "Rosas Clásicas", price: "$550", img: "/image/Flor2.png", desc: "Rosas rojas premium — un clásico para decir 'te quiero'." },
    { id: 3, name: "Ramos Decorados", price: "$480", img: "/image/Flor3.png", desc: "Diferentes ramos con decoraciones elegantes." },
    { id: 4, name: "Ramos de Propuesta", price: "$680", img: "/image/Flor4.png", desc: "Ramos para todo tipo de propuestas" },
    { id: 5, name: "Ramos de girasoles", price: "$300", img: "/image/Flor5.png", desc: "Girasoles decorados y armados a tu gusto" },
    { id: 6, name: "Ramo Pastel", price: "$520", img: "/image/Flor6.png", desc: "Tonos suaves para bautizos o baby showers." }
  ];

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement)?.value ?? "";
    const message = encodeURIComponent((form.elements.namedItem("message") as HTMLTextAreaElement)?.value ?? "");
    const mail = `mailto:contacto@danysflowers.com?subject=${encodeURIComponent("Contacto desde web: " + name)}&body=${message}`;
    window.location.href = mail;
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setActive(e.target.value as ActiveTab);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-yellow-50 to-green-50 text-gray-800">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Logo: reemplaza /logo.png con tu imagen en public */}
          <img src="/image/Logo1.jpg" alt="Danys Flowers Logo" className="w-16 h-16 object-contain rounded-full shadow-md" />
          <div>
            <h1 className="text-2xl font-extrabold">Florería <span className="text-rose-600">Danys</span> <span className="text-emerald-700">Flowers</span></h1>
            <p className="text-sm text-gray-600">Detalles florales y arreglos con amor</p>
          </div>
        </div>

        <nav className="hidden md:flex gap-2 bg-white/50 p-2 rounded-2xl shadow-sm">
          <button onClick={() => setActive("inicio")} className={`px-4 py-2 rounded-xl font-medium ${active === 'inicio' ? 'bg-rose-600 text-white' : 'hover:bg-rose-100'}`}>Inicio</button>
          <button onClick={() => setActive("flores")} className={`px-4 py-2 rounded-xl font-medium ${active === 'flores' ? 'bg-rose-600 text-white' : 'hover:bg-rose-100'}`}>Flores</button>
          <button onClick={() => setActive("contacto")} className={`px-4 py-2 rounded-xl font-medium ${active === 'contacto' ? 'bg-rose-600 text-white' : 'hover:bg-rose-100'}`}>Contacto</button>
        </nav>

        {/* Mobile tabs */}
        <div className="md:hidden">
          <select className="rounded-md p-2" value={active} onChange={handleSelectChange}>
            <option value="inicio">Inicio</option>
            <option value="flores">Flores</option>
            <option value="contacto">Contacto</option>
          </select>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        {active === 'inicio' && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="bg-white/80 p-6 rounded-2xl shadow-md">
              <h2 className="text-3xl font-bold mb-2">Bienvenido a <span className="text-rose-600">Danys Flowers</span></h2>
              <p className="text-gray-700 mb-4">Somos una florería boutique dedicada a crear arreglos con materiales frescos y diseño personalizado. Entregas locales y pedidos para eventos.</p>

              <ul className="space-y-2 text-gray-700">
                <li>🌼 Pedidos por WhatsApp o correo</li>
                <li>🚚 Entrega en la ciudad</li>
                <li>🎁 Envíos para regalos y eventos</li>
              </ul>

              <div className="mt-4 flex gap-3">
                <a href="#flores" onClick={() => setActive('flores')} className="px-4 py-2 rounded-lg bg-rose-600 text-white font-semibold shadow">Ver Flores</a>
                <a href="#contacto" onClick={() => setActive('contacto')} className="px-4 py-2 rounded-lg border border-rose-600 text-rose-600 font-semibold">Contacto</a>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-md">
              {/* Banner: usa tu imagen si quieres */}
              <img src="/image/Hero.png" alt="Flores - Danys Flowers" className="w-full h-80 object-cover" />
            </div>

            <div className="col-span-1 md:col-span-2 bg-white/80 p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold mb-3">Ubicación</h3>
              <p className="text-gray-700 mb-4">Estamos en tu ciudad — coloca aquí la dirección exacta para que tus clientes te encuentren fácilmente.</p>
              {/* Reemplaza el src del iframe con la URL de Google Maps de tu dirección */}
              <div className="w-full rounded-lg overflow-hidden">
                <iframe className="w-full h-64" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3595.80842623513!2d-100.33127472514686!3d25.67764451207437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8662950032833d55%3A0x6ad7a628fb975be5!2sFLORERIA%20DANY&#39;S%20FLOWER&#39;S!5e0!3m2!1ses-419!2smx!4v1765929407312!5m2!1ses-419!2smx" 
                  loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
              </div>
            </div>
          </section>
        )}

        {active === 'flores' && (
          <section>
            <h2 className="text-3xl font-bold mb-4">Nuestras Flores</h2>
            <p className="text-gray-700 mb-6">Explora algunos de nuestros arreglos. Haz clic en una flor para verla más grande y pedirla.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {flowers.map((f) => (
                <article key={f.id} className="bg-white rounded-2xl overflow-hidden shadow-md">
                  <button onClick={() => setModal(f)} className="w-full text-left">
                    <img src={f.img} alt={f.name} className="w-full h-48 object-cover" />
                    <div className="p-4">
                      <h4 className="font-semibold text-lg">{f.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{f.desc}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="font-bold text-rose-600">{f.price}</span>
                        <button
                          onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                            e.stopPropagation();
                            window.location.href = `https://wa.me/521XXXXXXXXXXX?text=${encodeURIComponent("Hola, quiero pedir: " + f.name)}`;
                          }}
                          className="px-3 py-1 rounded-md bg-rose-600 text-white text-sm"
                        >
                          Pedir
                        </button>
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {active === 'contacto' && (
          <section>
            <h2 className="text-3xl font-bold mb-4">Contacto</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-md">
                <h3 className="font-semibold text-xl mb-2">Escríbenos</h3>
                <form onSubmit={handleContactSubmit} className="space-y-3">
                  <input name="name" placeholder="Tu nombre" required className="w-full p-3 border rounded-lg" />
                  <input name="email" placeholder="Tu email" type="email" required className="w-full p-3 border rounded-lg" />
                  <textarea name="message" placeholder="Tu mensaje" required className="w-full p-3 border rounded-lg h-32" />
                  <div className="flex gap-3">
                    <button type="submit" className="px-4 py-2 rounded-lg bg-rose-600 text-white font-semibold">Enviar</button>
                    <a href="mailto:contacto@danysflowers.com" className="px-4 py-2 rounded-lg border border-rose-600 text-rose-600">Enviar por email</a>
                  </div>
                </form>

                <div className="mt-6 text-sm text-gray-700 space-y-2">
                  <p>📱 WhatsApp: <a className="text-rose-600 font-medium" href="https://wa.me/5217226040574">+52 722 6040574</a></p>
                  <p>✉️ Correo: <a className="text-rose-600 font-medium" href="mailto:contacto@danysflowers.com">contacto@danysflowers.com</a></p>
                  <p>🕒 Horario: Lun - Dom 9:00 - 20:00</p>
                </div>

                <div className="mt-6 flex gap-3">
                  {/* Iconos sencillos */}
                  <a aria-label="Instagram" href="#" className="p-2 rounded-full bg-white shadow"><svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><path d="M17.5 6.5h.01"/><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></a>
                  <a aria-label="Facebook" href="#" className="p-2 rounded-full bg-white shadow"><svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 2h-3a4 4 0 00-4 4v3H8v4h3v8h4v-8h3l1-4h-4V6a1 1 0 011-1h3z"/></svg></a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-md">
                <h3 className="font-semibold text-xl mb-2">Horario y ubicación</h3>
                <p className="text-gray-700 mb-4">Pasa a visitarnos o solicita entrega a domicilio.</p>
                <ul className="text-gray-700">
                  <li className="mb-1">📍 Dirección: C. Aramberri 1602, Centro, 64000 Monterrey, N.L.</li>
                  <li className="mb-1">📞 Tel: +52 722 6040574</li>
                </ul>
                <div className="mt-4 rounded-lg overflow-hidden">
                  <iframe className="w-full h-48" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3595.80842623513!2d-100.33127472514686!3d25.67764451207437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8662950032833d55%3A0x6ad7a628fb975be5!2sFLORERIA%20DANY&#39;S%20FLOWER&#39;S!5e0!3m2!1ses-419!2smx!4v1765929407312!5m2!1ses-419!2smx"  loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="mt-12 p-6 bg-white/70">
        <div className="max-w-6xl mx-auto text-center text-sm text-gray-600">© {new Date().getFullYear()} Florería Danys Flowers — Diseñado con cariño</div>
      </footer>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6" onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl overflow-hidden max-w-3xl w-full shadow-lg" onClick={(e) => e.stopPropagation()}>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <img src={modal.img} alt={modal.name} className="w-full h-96 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-bold">{modal.name}</h3>
                <p className="text-rose-600 font-bold mt-2">{modal.price}</p>
                <p className="mt-4 text-gray-700">{modal.desc}</p>
                <div className="mt-6 flex gap-3">
                  <a href={`https://wa.me/521XXXXXXXXXXX?text=${encodeURIComponent('Hola, quisiera pedir: ' + modal.name)}`} className="px-4 py-2 rounded-lg bg-rose-600 text-white">Pedir por WhatsApp</a>
                  <button onClick={() => setModal(null)} className="px-4 py-2 rounded-lg border">Cerrar</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
