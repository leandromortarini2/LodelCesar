import type { ReactNode } from "react";
import { useCallback, useEffect, useState } from "react";
import { IoLogoWhatsapp } from "react-icons/io5";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import {
  ClocheIllustration,
  EventTableIllustration,
} from "./CateringIllustrations";
import CustomeButton from "../../components/CustomeButton";

interface Props {
  handleConsult: () => void;
  handleConsultCatering: () => void;
  handleConsultPrepizzas: () => void;
  redirectProducts: () => void;
}

interface Slide {
  key: string;
  badge: string;
  title: string;
  highlight: string;
  text: string;
  images: string[];
  art?: [ReactNode, ReactNode];
  buttonText: string;
  onClick: () => void;
  secondary?: { text: string; onClick: () => void };
}

const AUTOPLAY_MS = 6000;

export default function HomeCarousel({
  handleConsult,
  handleConsultCatering,
  handleConsultPrepizzas,
  redirectProducts,
}: Props) {
  const slides: Slide[] = [
    {
      key: "plato-del-dia",
      badge: "¡Nuevo Hoy!",
      title: "¿No sabes qué elegir?",
      highlight: "Consulta el Plato del Día",
      text: "Todos los días preparamos un plato especial. Productos frescos, sabores caseros y un precio increíble.",
      images: [
        "https://i.imgur.com/4ZmdTxF.jpeg",
        "https://i.imgur.com/uR7F4w7.jpeg",
      ],
      buttonText: "Consultar por WhatsApp",
      onClick: handleConsult,
    },
    {
      key: "catering",
      badge: "Catering",
      title: "¿Tenés un evento?",
      highlight: "¡Servicio de Catering!",
      text: "Hacé tus eventos especiales con nosotros. Consultanos para más info.",
      images: [],
      art: [<ClocheIllustration />, <EventTableIllustration />],
      buttonText: "Consultar Catering",
      onClick: handleConsultCatering,
    },
    {
      key: "prepizzas",
      badge: "$1.500 c/u",
      title: "Nuevo: Prepizzas del César",
      highlight: "$1.500 c/u",
      text: "Consultá el precio por mayor. También las encontrás en Nuestros Platos.",
      images: [
        "https://i.ibb.co/hQwCHDr/Whats-App-Image-2026-12-06-at-12-10-04.jpg",
        "https://i.ibb.co/fVWPJM4z/Whats-App-Image-2026-12-06-at-12-10-24.jpg",
      ],
      buttonText: "Consultar precio por mayor",
      onClick: handleConsultPrepizzas,
      secondary: { text: "Ver en Nuestros Platos", onClick: redirectProducts },
    },
  ];

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = slides.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + total) % total),
    [total],
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [next, paused, index]);

  return (
    <section
      className="w-full py-12 px-4 bg-white-secondary"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-6xl mx-auto relative">
        <div className="overflow-hidden py-10 -my-4">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((s) => (
              <div
                key={s.key}
                className="w-full shrink-0 px-6 lg:px-14"
                aria-hidden={slides[index].key !== s.key}
              >
                <div className="flex flex-col lg:flex-row items-center gap-12">
                  <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4 relative">
                    <div className="overflow-hidden rounded-2xl shadow-xl rotate-[-3deg] hover:rotate-0 transition-transform duration-500">
                      {s.art ? s.art[0] : (
                        <img
                          src={s.images[0]}
                          alt={`${s.highlight} 1`}
                          className="w-full h-64 object-cover"
                        />
                      )}
                    </div>
                    <div className="overflow-hidden rounded-2xl shadow-xl rotate-[3deg] mt-8 hover:rotate-0 transition-transform duration-500">
                      {s.art ? s.art[1] : (
                        <img
                          src={s.images[1]}
                          alt={`${s.highlight} 2`}
                          className="w-full h-64 object-cover"
                        />
                      )}
                    </div>
                    <div className="absolute -top-4 -right-2 bg-colorUno text-colorTres font-black px-4 py-2 rounded-full shadow-lg text-sm uppercase tracking-wider">
                      {s.badge}
                    </div>
                  </div>

                  <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6">
                    <h2 className="text-2xl lg:text-4xl font-bold text-colorTres leading-tight">
                      {s.title} <br />
                      <span className="text-colorCuatro">{s.highlight}</span>
                    </h2>
                    <p className="text-gray-600 text-lg">{s.text}</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                      <CustomeButton
                        claseButton="primary"
                        text={s.buttonText}
                        Icon={IoLogoWhatsapp}
                        color="bg-btn-wp"
                        hover="hover:bg-btn-wp/90"
                        width="w-full sm:w-auto"
                        height={s.secondary ? "h-11" : "h-14"}
                        sizeText={
                          s.secondary ? "text-sm font-bold" : "text-lg font-bold"
                        }
                        onClick={s.onClick}
                      />
                      {s.secondary && (
                        <button
                          type="button"
                          onClick={s.secondary.onClick}
                          className="h-11 px-4 rounded border-2 border-colorTres text-colorTres font-bold text-sm hover:bg-colorTres hover:text-white transition-colors"
                        >
                          {s.secondary.text}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label="Anterior"
          onClick={prev}
          className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-colorTres p-2 text-white shadow-md hover:scale-110 transition-transform"
        >
          <IoChevronBack className="text-xl" />
        </button>
        <button
          type="button"
          aria-label="Siguiente"
          onClick={next}
          className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-colorTres p-2 text-white shadow-md hover:scale-110 transition-transform"
        >
          <IoChevronForward className="text-xl" />
        </button>

        <div className="flex justify-center gap-2 mt-8">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              aria-label={`Ir a ${s.highlight}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? "w-8 bg-colorTres" : "w-2.5 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
