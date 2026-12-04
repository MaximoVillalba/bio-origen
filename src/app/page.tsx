"use client";

import React, { useState } from "react";
import {
  BIBLIOTECA_CATEGORIES,
  CABALLOS_EXPERIENCES,
  COMUNIDADES,
  DURATIONS,
  SITE_CONFIG,
  VIRTUAL_SERVICES,
} from "@/data/siteData";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { Navbar } from "@/components/Navbar";
import {
  FiguresIllustration,
  HeroIllustration,
  TreeLogo,
} from "@/components/Icons";
import { ActionModal, ModalState } from "@/components/ActionModal";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  const [modal, setModal] = useState<ModalState>(null);

  return (
    <>
      <Navbar />

      <main id="inicio">
        {/* HERO */}
        <section className="py-12 md:py-16">
          <div className="max-w-[1160px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-10 items-center">
            <div>
              <div className="text-[0.69rem] font-bold tracking-[0.19em] uppercase text-gold mb-3">
                Autoconocimiento · Presencia · Transformación
              </div>
              <h1 className="text-[3.3rem] sm:text-[4.5rem] lg:text-[5.8rem] tracking-[-0.06em] text-[#524a37]">
                Todo comienza
                <br />
                <em className="not-italic text-gold">en vos.</em>
              </h1>
              <p className="mt-5 mb-7 max-w-[490px] text-[1.08rem] text-muted">
                BIO ORIGEN es un espacio para mirar tu historia con una nueva
                perspectiva, reconocer tus raíces y abrirte a nuevas
                posibilidades. Cada camino es único. Elegí la experiencia que hoy
                resuene con vos.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="#comunidades"
                  className="inline-flex items-center justify-center border border-gold bg-gold hover:bg-gold-dark text-white rounded-[3px] px-5 py-3 text-[0.86rem] font-semibold transition-colors"
                >
                  Descubrí BIO ORIGEN
                </a>
                <a
                  href="#caballos"
                  className="inline-flex items-center justify-center border border-gold bg-transparent hover:bg-[#eee5d1] text-[#786234] rounded-[3px] px-5 py-3 text-[0.86rem] font-semibold transition-colors"
                >
                  Experiencias con caballos
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden bg-[#e5e7d8] rounded-t-[48%] rounded-b-[3px] min-h-[340px] sm:min-h-[450px] flex items-center justify-center">
              {SITE_CONFIG.images.hero ? (
                <img
                  src={SITE_CONFIG.images.hero}
                  alt="Silvina Caparrós junto a los caballos en la naturaleza"
                  className="absolute inset-0 w-full h-full object-cover object-[50%_18%]"
                />
              ) : (
                <>
                  <HeroIllustration />
                  <div className="absolute bottom-3 left-3 right-3 text-center text-[#5c5846] text-[0.67rem] tracking-[0.04em] bg-cream/85 p-2 rounded-[3px]">
                    Espacio reservado para fotografía en la naturaleza
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* RIBBON */}
        <div className="border-y border-line py-5 px-4 text-center font-serif text-[#8c7443] text-base sm:text-[1.15rem] tracking-[0.05em]">
          Reconocer tus raíces &nbsp; · &nbsp; Honrar tu historia &nbsp; ·
          &nbsp; Transformar tu presente
        </div>

        {/* COMUNIDADES */}
        <section id="comunidades" className="py-16 md:py-20">
          <div className="max-w-[1160px] mx-auto px-5 md:px-8">
            <div className="max-w-[750px] mb-9">
              <div className="text-[0.69rem] font-bold tracking-[0.19em] uppercase text-gold mb-3">
                Tres maneras de ser parte
              </div>
              <h2 className="text-[2.3rem] sm:text-[3.4rem] tracking-[-0.04em]">
                Encontrá tu lugar en BIO ORIGEN.
              </h2>
              <p className="mt-3.5 max-w-[630px] text-muted">
                Desde un primer acercamiento gratuito hasta un espacio de
                acompañamiento más profundo. Vos elegís cómo y cuándo comenzar.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {COMUNIDADES.map((item) => {
                const bgClass =
                  item.variant === "sage"
                    ? "bg-sage border-[#d6ddce]"
                    : item.variant === "lav"
                    ? "bg-lav border-[#e0d6e3]"
                    : "bg-paper border-line";

                return (
                  <article
                    key={item.id}
                    className={`border ${bgClass} p-7 flex flex-col items-start gap-3.5 rounded-[4px]`}
                  >
                    <div className="font-serif text-gold text-[2.1rem] leading-none">
                      {item.num}
                    </div>
                    <div className="text-[0.69rem] tracking-[0.1em] uppercase font-bold text-green">
                      {item.tag}
                    </div>
                    <h3 className="text-[1.75rem] tracking-[-0.025em]">
                      {item.title}
                    </h3>
                    <p className="text-[0.94rem] text-muted">
                      {item.description}
                    </p>
                    <div
                      className={`font-serif text-[1.75rem] leading-tight ${
                        item.variant === "lav" ? "text-violet" : "text-green"
                      }`}
                    >
                      {item.price}
                    </div>
                    {item.meta && (
                      <div className="text-[0.8rem] text-muted">{item.meta}</div>
                    )}

                    {(item.actionType === "modal-comunidad" || item.actionType === "modal-membresia") ? (
                      <button
                        type="button"
                        onClick={() => setModal({ type: item.actionType === "modal-membresia" ? "membresia" : "comunidad" })}
                        className="mt-auto inline-flex items-center justify-center border border-gold bg-gold hover:bg-gold-dark text-white rounded-[3px] px-4 py-3 text-[0.86rem] font-semibold transition-colors cursor-pointer"
                      >
                        {item.cta}
                      </button>
                    ) : (
                      <a
                        href={
                          item.id === "gratuita" &&
                          SITE_CONFIG.paymentLinks.grupoGratuitoWhatsapp
                            ? SITE_CONFIG.paymentLinks.grupoGratuitoWhatsapp
                            : getWhatsAppUrl(item.whatsappMessage)
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center justify-center border border-gold bg-transparent hover:bg-[#eee5d1] text-[#786234] rounded-[3px] px-4 py-3 text-[0.86rem] font-semibold transition-colors"
                      >
                        {item.cta}
                      </a>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONSTELACIONES VIRTUALES */}
        <section id="virtual" className="py-16 md:py-20 bg-tinted">
          <div className="max-w-[1160px] mx-auto px-5 md:px-8">
            <div className="max-w-[750px] mb-9">
              <div className="text-[0.69rem] font-bold tracking-[0.19em] uppercase text-gold mb-3">
                Encuentros individuales · Desde cualquier lugar
              </div>
              <h2 className="text-[2.3rem] sm:text-[3.4rem] tracking-[-0.04em]">
                Constelaciones virtuales.
              </h2>
              <p className="mt-3.5 max-w-[630px] text-muted">
                Una invitación a observar tus vínculos y tu historia desde una
                mirada sistémica, con herramientas de representación simbólica y
                un espacio de escucha.
              </p>
            </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
              <article className="border border-[#d8cadb] bg-[#faf6fa] p-7 rounded-[4px] flex flex-col gap-3">
                <span className="font-serif text-[3.2rem] leading-[0.75] text-[#a78bab]">
                  “
                </span>
                <h4 className="text-[1.35rem]">Experiencia presencial con caballos</h4>
                <div className="text-[0.94rem] text-muted space-y-2.5">
                  <p>
                    Hola Sil! Perdón que no mandé antes el mensaje. Constelar con vos fue increíble! Lo dije ahí en el lugar: es algo inexplicable de expresar con palabras cómo lográs que cada uno de nosotros se libere y lográs describir cada situación en los caballos.
                  </p>
                  <p>
                    Es una locura la paciencia, el amor y el tiempo que te tomás con cada persona y cómo ayudás a que no quede nada sin resolver en el interior de nosotros!
                  </p>
                  <p>
                    Fue una experiencia para mí inolvidable, lo voy a volver a hacer para tratar otros temas, pero quedé 100% satisfecha! Antes de iniciar vos aclarás que nadie tenga expectativas de nada pero yo creo que esas expectativas se superan. Muchas gracias.
                  </p>
                </div>
                <small className="text-[#806d84] text-[0.74rem] font-semibold mt-auto pt-2">
                  Participante de encuentro presencial
                </small>
              </article>

              <article className="border border-[#d8cadb] bg-[#faf6fa] p-7 rounded-[4px] flex flex-col gap-3">
                <span className="font-serif text-[3.2rem] leading-[0.75] text-[#a78bab]">
                  “
                </span>
                <h4 className="text-[1.35rem]">Acompañamiento a distancia</h4>
                <div className="text-[0.94rem] text-muted space-y-2.5">
                  <p>
                    Buen día, mi nombre es Marianela Osorio, vivo en Caracas, Venezuela. Conocí a Silvia en un momento de mi vida bastante difícil: baja autoestima, depresión y muchas carencias. La comencé a escuchar seguido, me transmitió confianza y seguridad en su don de ayudar a las personas que van a ella buscando herramientas para sanar.
                  </p>
                  <p>
                    Luego de varias semanas tomé la decisión de constelar, tenía mucha curiosidad y la expectativa de qué me iba a suceder. Fue una experiencia única: reviví una experiencia muy triste en mi infancia, el abandono emocional por parte de mis padres en la escuela.
                  </p>
                  <p>
                    He seguido de la mano con Silvia y ella me ha dado herramientas, rituales, baños, oraciones del merecimiento y mucho más. También me leí el tarot, ¡fue maravilloso! ¡Sigo adelante y mi vida ha dado un giro de 100 grados! Gracias Silvia. Abrazos desde la distancia.
                  </p>
                </div>
                <small className="text-[#806d84] text-[0.74rem] font-semibold mt-auto pt-2">
                  Marianela Osorio · Caracas, Venezuela
                </small>
              </article>

              <article className="border border-[#d8cadb] bg-[#faf6fa] p-7 rounded-[4px] flex flex-col gap-3">
                <span className="font-serif text-[3.2rem] leading-[0.75] text-[#a78bab]">
                  “
                </span>
                <h4 className="text-[1.35rem]">Proceso de sanación en Membresía Origen</h4>
                <div className="text-[0.94rem] text-muted space-y-2.5">
                  <p>
                    Hoy quiero compartir mi proceso de sanación en la Membresía Origen. Ingresé sin entender demasiado, sin saber si iba a poder acomodar y trabajar mis cuestiones personales. Pero, poco a poco, con cada meditación y cada constelación, fui logrando cambios muy grandes en muy poco tiempo.
                  </p>
                  <p>
                    Llevo 5 meses en el grupo y ha sido un proceso de mucha movilización, incluso dentro de mi propio grupo familiar. Aprendí a poner límites, a devolver cargas y responsabilidades que no me correspondían y a recuperar mi lugar. Todavía sigo trabajando en mí, porque sé que sanar es un camino que continúa.
                  </p>
                  <p>
                    Sanar el vínculo con papá y mamá me ayudó muchísimo. Fue un trabajo intenso, profundo y transformador. Solo tengo palabras de agradecimiento para vos, Silvi, por tu tiempo, tu dedicación y por acompañarnos para que cada una de nosotras pueda sanar sus heridas y recuperar su lugar en la vida cotidiana.
                  </p>
                  <p>
                    En mi caso, algo muy importante: ¡que se respete el lugar de la mujer! Te quiero, mi querida Silvi. Gracias, gracias, gracias.
                  </p>
                </div>
                <small className="text-[#806d84] text-[0.74rem] font-semibold mt-auto pt-2">
                  Con cariño, Pame · Membresía Origen
                </small>
              </article>
            </div>
          </div>
        </section>

        {/* EXPERIENCIAS CON CABALLOS */}
        <section id="caballos" className="py-16 md:py-20 bg-green text-paper">
          <div className="max-w-[1160px] mx-auto px-5 md:px-8">
            <div className="max-w-[800px] mb-9">
              <div className="text-[0.69rem] font-bold tracking-[0.19em] uppercase text-[#ead7ac] mb-3">
                Presencial · San Rafael, Mendoza
              </div>
              <h2 className="text-[2.3rem] sm:text-[3.4rem] tracking-[-0.04em]">
                Experiencias con caballos.
              </h2>
              <p className="mt-3.5 max-w-[630px] text-[#e4e9dc]">
                En la naturaleza, la presencia de los caballos nos invita a
                cultivar la escucha, la observación y el contacto con nuestras
                emociones. Cada encuentro es una oportunidad de exploración
                personal.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7">
              <div className="overflow-hidden rounded-[4px] border border-white/15 h-[260px]">
                <img
                  src="/images/encuentro-campo.jpg"
                  alt="Encuentro presencial en el campo con caballos"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-[4px] border border-white/15 h-[260px]">
                <img
                  src="/images/grupo-caballos.jpg" style={{ objectPosition: "center 72%" }}
                  alt="Grupo participante en experiencia con caballos"
                  className="w-full h-full object-cover object-[center_72%] object-[center_72%] object-top"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CABALLOS_EXPERIENCES.map((exp) => (
                <article
                  key={exp.tag}
                  className="border border-white/15 bg-white/5 p-6 rounded-[4px] flex flex-col gap-2.5"
                >
                  <div className="text-[0.69rem] tracking-[0.1em] uppercase font-bold text-[#e5cfa0]">
                    {exp.tag}
                  </div>
                  <h3 className="text-[1.65rem] tracking-[-0.025em]">
                    {exp.title}
                  </h3>
                  <p className="text-[0.94rem] text-[#e4e9dc]">
                    {exp.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-7">
              <a
                href={getWhatsAppUrl(
                  "Hola Silvina, quiero consultar por un encuentro presencial con caballos en San Rafael, Mendoza."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#f0e4c9] hover:bg-[#e4d2a8] text-[#514c36] rounded-[3px] px-5 py-3 text-[0.86rem] font-semibold transition-colors"
              >
                Consultá por tu encuentro presencial
              </a>
            </div>
          </div>
        </section>

        {/* BIBLIOTECA */}
        <section id="biblioteca" className="py-16 md:py-20">
          <div className="max-w-[1160px] mx-auto px-5 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center mb-9">
              <div>
                <div className="text-[0.69rem] font-bold tracking-[0.19em] uppercase text-gold mb-3">
                  Recursos digitales · A tu propio ritmo
                </div>
                <h2 className="text-[2.3rem] sm:text-[3.4rem] tracking-[-0.04em]">
                  Biblioteca BIO ORIGEN.
                </h2>
                <p className="mt-3.5 text-muted">
                  Cada página, una oportunidad para transformar tu historia.
                  Encontrá ebooks, cuadernos de trabajo y prácticas de
                  introspección para acompañarte en tus propios tiempos.
                </p>
              </div>

              <div className="flex justify-center items-center gap-3 min-h-[230px] bg-[#eae0ce] rounded-[3px] p-5">
                <div className="h-[160px] w-[105px] shadow-[6px_8px_0_#b7a78770] bg-cream border border-[#b99f68] p-3 flex flex-col items-center justify-center text-center -rotate-6 text-[#8d743e] font-serif text-base leading-tight">
                  <TreeLogo className="w-6 h-6 mb-2" />
                  Tomar la fuerza<br />de mamá
                  <small className="font-sans text-[0.5rem] tracking-[0.1em] mt-3">
                    BIO ORIGEN
                  </small>
                </div>
                <div className="h-[160px] w-[105px] shadow-[6px_8px_0_#b7a78770] bg-[#dce3d4] border border-[#b99f68] p-3 flex flex-col items-center justify-center text-center rotate-3 -translate-y-2 text-green font-serif text-base leading-tight">
                  <TreeLogo className="w-6 h-6 mb-2" />
                  Tomar la fuerza<br />de papá
                  <small className="font-sans text-[0.5rem] tracking-[0.1em] mt-3">
                    BIO ORIGEN
                  </small>
                </div>
                <div className="h-[160px] w-[105px] shadow-[6px_8px_0_#b7a78770] bg-[#e8dce9] border border-[#b99f68] p-3 flex flex-col items-center justify-center text-center rotate-6 text-violet font-serif text-base leading-tight">
                  <TreeLogo className="w-6 h-6 mb-2" />
                  62 días de<br />abundancia
                  <small className="font-sans text-[0.5rem] tracking-[0.1em] mt-3">
                    BIO ORIGEN
                  </small>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BIBLIOTECA_CATEGORIES.map((ebook) => (
                <article
                  key={ebook.id}
                  onClick={() => setModal({ type: "ebook", ebook })}
                  className="border border-line p-4 sm:p-5 bg-paper hover:border-gold transition-colors rounded-[3px] cursor-pointer flex gap-4 items-stretch group"
                >
                  <div className="w-24 sm:w-28 shrink-0 aspect-[2/3] rounded-[2px] overflow-hidden border border-[#d1bf96] bg-[#f7f0e2] shadow-sm">
                    {ebook.coverImage ? (
                      <img
                        src={ebook.coverImage}
                        alt={ebook.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full p-2.5 flex flex-col items-center justify-center text-center text-ink font-serif text-xs leading-snug">
                        <TreeLogo className="w-5 h-5 mb-1.5 text-gold" />
                        <span>{ebook.title}</span>
                        <small className="font-sans text-[0.45rem] tracking-[0.12em] uppercase text-muted mt-2">
                          BIO ORIGEN
                        </small>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between gap-3 flex-1 min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h4 className="text-[1.25rem] leading-tight">{ebook.title}</h4>
                        <span className="text-[0.7rem] px-2 py-0.5 bg-[#f7f0e2] border border-[#d1bf96] text-[#846a36] rounded-[2px] whitespace-nowrap shrink-0">
                          {ebook.duration}
                        </span>
                      </div>
                      <p className="text-[0.86rem] text-muted">
                        {ebook.description}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-gold">
                      {ebook.mercadoPagoLink || ebook.paypalLink
                        ? "Ver detalle y adquirir →"
                        : "Ver detalle y solicitar →"}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-6 items-center">
              <span className="text-[0.69rem] tracking-[0.1em] uppercase font-bold text-green">
                Recorridos de trabajo diario:
              </span>
              {DURATIONS.map((d) => (
                <span
                  key={d}
                  className="border border-[#d1bf96] text-[#846a36] px-3 py-1.5 text-[0.83rem] rounded-[2px] bg-[#f7f0e2]"
                >
                  {d}
                </span>
              ))}
            </div>

            <div className="mt-6">
              <a
                href={getWhatsAppUrl(
                  "Hola Silvina, quiero consultar por los ebooks y cuadernos de la Biblioteca BIO ORIGEN."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-gold bg-gold hover:bg-gold-dark text-white rounded-[3px] px-5 py-3 text-[0.86rem] font-semibold transition-colors"
              >
                Consultar por la biblioteca
              </a>
            </div>
          </div>
        </section>

        {/* TESTIMONIOS */}
        <section id="testimonios" className="py-16 md:py-20 bg-[#f0e9f0]">
          <div className="max-w-[1160px] mx-auto px-5 md:px-8">
            <div className="max-w-[750px] mb-9">
              <div className="text-[0.69rem] font-bold tracking-[0.19em] uppercase text-violet mb-3">
                Historias reales · Experiencias compartidas
              </div>
              <h2 className="text-[2.3rem] sm:text-[3.4rem] tracking-[-0.04em]">
                Voces de quienes ya transitaron este camino.
              </h2>
              <p className="mt-3.5 max-w-[630px] text-muted">
                Cada experiencia es única. Este espacio está dedicado a las
                personas que ya constelaron conmigo y desean compartir, con sus
                propias palabras, lo que vivieron durante sus encuentros.
              </p>
            </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
              <article className="border border-[#d8cadb] bg-[#faf6fa] p-7 rounded-[4px] flex flex-col gap-3">
                <span className="font-serif text-[3.2rem] leading-[0.75] text-[#a78bab]">
                  “
                </span>
                <h4 className="text-[1.35rem]">Experiencia presencial con caballos</h4>
                <div className="text-[0.94rem] text-muted space-y-2.5">
                  <p>
                    Hola Sil! Perdón que no mandé antes el mensaje. Constelar con vos fue increíble! Lo dije ahí en el lugar: es algo inexplicable de expresar con palabras cómo lográs que cada uno de nosotros se libere y lográs describir cada situación en los caballos.
                  </p>
                  <p>
                    Es una locura la paciencia, el amor y el tiempo que te tomás con cada persona y cómo ayudás a que no quede nada sin resolver en el interior de nosotros!
                  </p>
                  <p>
                    Fue una experiencia para mí inolvidable, lo voy a volver a hacer para tratar otros temas, pero quedé 100% satisfecha! Antes de iniciar vos aclarás que nadie tenga expectativas de nada pero yo creo que esas expectativas se superan. Muchas gracias.
                  </p>
                </div>
                <small className="text-[#806d84] text-[0.74rem] font-semibold mt-auto pt-2">
                  Participante de encuentro presencial
                </small>
              </article>

              <article className="border border-[#d8cadb] bg-[#faf6fa] p-7 rounded-[4px] flex flex-col gap-3">
                <span className="font-serif text-[3.2rem] leading-[0.75] text-[#a78bab]">
                  “
                </span>
                <h4 className="text-[1.35rem]">Acompañamiento a distancia</h4>
                <div className="text-[0.94rem] text-muted space-y-2.5">
                  <p>
                    Buen día, mi nombre es Marianela Osorio, vivo en Caracas, Venezuela. Conocí a Silvia en un momento de mi vida bastante difícil: baja autoestima, depresión y muchas carencias. La comencé a escuchar seguido, me transmitió confianza y seguridad en su don de ayudar a las personas que van a ella buscando herramientas para sanar.
                  </p>
                  <p>
                    Luego de varias semanas tomé la decisión de constelar, tenía mucha curiosidad y la expectativa de qué me iba a suceder. Fue una experiencia única: reviví una experiencia muy triste en mi infancia, el abandono emocional por parte de mis padres en la escuela.
                  </p>
                  <p>
                    He seguido de la mano con Silvia y ella me ha dado herramientas, rituales, baños, oraciones del merecimiento y mucho más. También me leí el tarot, ¡fue maravilloso! ¡Sigo adelante y mi vida ha dado un giro de 100 grados! Gracias Silvia. Abrazos desde la distancia.
                  </p>
                </div>
                <small className="text-[#806d84] text-[0.74rem] font-semibold mt-auto pt-2">
                  Marianela Osorio · Caracas, Venezuela
                </small>
              </article>

              <article className="border border-[#d8cadb] bg-[#faf6fa] p-7 rounded-[4px] flex flex-col gap-3">
                <span className="font-serif text-[3.2rem] leading-[0.75] text-[#a78bab]">
                  “
                </span>
                <h4 className="text-[1.35rem]">Proceso de sanación en Membresía Origen</h4>
                <div className="text-[0.94rem] text-muted space-y-2.5">
                  <p>
                    Hoy quiero compartir mi proceso de sanación en la Membresía Origen. Ingresé sin entender demasiado, sin saber si iba a poder acomodar y trabajar mis cuestiones personales. Pero, poco a poco, con cada meditación y cada constelación, fui logrando cambios muy grandes en muy poco tiempo.
                  </p>
                  <p>
                    Llevo 5 meses en el grupo y ha sido un proceso de mucha movilización, incluso dentro de mi propio grupo familiar. Aprendí a poner límites, a devolver cargas y responsabilidades que no me correspondían y a recuperar mi lugar. Todavía sigo trabajando en mí, porque sé que sanar es un camino que continúa.
                  </p>
                  <p>
                    Sanar el vínculo con papá y mamá me ayudó muchísimo. Fue un trabajo intenso, profundo y transformador. Solo tengo palabras de agradecimiento para vos, Silvi, por tu tiempo, tu dedicación y por acompañarnos para que cada una de nosotras pueda sanar sus heridas y recuperar su lugar en la vida cotidiana.
                  </p>
                  <p>
                    En mi caso, algo muy importante: ¡que se respete el lugar de la mujer! Te quiero, mi querida Silvi. Gracias, gracias, gracias.
                  </p>
                </div>
                <small className="text-[#806d84] text-[0.74rem] font-semibold mt-auto pt-2">
                  Con cariño, Pame · Membresía Origen
                </small>
              </article>
            </div>
          </div>
        </section>

        {/* SOBRE MI */}
        <section id="sobre-mi" className="py-16 md:py-20">
          <div className="max-w-[1160px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-[0.78fr_1.22fr] gap-10 items-center">
            <div className="min-h-[340px] bg-[#e6e4d6] relative overflow-hidden grid place-items-center text-center rounded-t-[48%] rounded-b-[3px] p-8 text-[#7a765e]">
              {SITE_CONFIG.images.sobreMi ? (
                <img
                  src={SITE_CONFIG.images.sobreMi}
                  alt="Silvina Caparrós"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center">
                  <TreeLogo className="w-24 h-24 text-[#a68b50] mb-3" />
                  <p className="text-[0.8rem]">
                    Espacio para tu fotografía personal
                    <br />
                    en el campo o junto a tus caballos.
                  </p>
                </div>
              )}
            </div>

            <div>
              <div className="text-[0.69rem] font-bold tracking-[0.19em] uppercase text-gold mb-3">
                La persona detrás de BIO ORIGEN
              </div>
              <h2 className="text-[2.3rem] sm:text-[3.4rem] tracking-[-0.04em] mb-5">
                Soy Silvina Caparrós.
              </h2>
              <div className="space-y-3 text-muted">
                <p>
                  Creé BIO ORIGEN como un espacio de encuentro con nuestra
                  propia historia. A través de distintas herramientas de
                  autoconocimiento, la mirada sistémica y el acompañamiento de
                  los caballos, te invito a explorar lo que hoy necesita ser
                  mirado.
                </p>
                <p>
                  Mi propuesta es acompañarte con respeto por tu proceso, tus
                  tiempos y tu manera de transitar cada experiencia.
                </p>
                <p>
                  Creo en el valor de volver a nuestras raíces, reconocer lo
                  vivido y abrirnos a nuevas maneras de estar presentes en
                  nuestra vida.
                </p>
              </div>
              <a
                href="#comunidades"
                className="inline-flex items-center justify-center border border-gold bg-transparent hover:bg-[#eee5d1] text-[#786234] rounded-[3px] px-5 py-3 text-[0.86rem] font-semibold transition-colors mt-6"
              >
                Conocé mis propuestas
              </a>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="py-16 md:py-20 bg-[#eee5d3] text-center">
          <div className="max-w-[780px] mx-auto px-5 md:px-8">
            <div className="text-[0.69rem] font-bold tracking-[0.19em] uppercase text-gold mb-3">
              Tu próximo paso
            </div>
            <h2 className="text-[2.3rem] sm:text-[3.4rem] tracking-[-0.04em]">
              Cuando lo sientas, comenzamos.
            </h2>
            <p className="mt-4 mb-6 mx-auto max-w-[590px] text-muted">
              Si querés sumarte a la comunidad, reservar una constelación, vivir
              una experiencia con caballos o conocer los materiales de la
              biblioteca, este será nuestro espacio de contacto.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              <a
                href={getWhatsAppUrl(
                  "Hola Silvina, me gustaría hacerte una consulta sobre las propuestas de BIO ORIGEN."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-gold bg-gold hover:bg-gold-dark text-white rounded-[3px] px-5 py-3 text-[0.86rem] font-semibold transition-colors"
              >
                Escribir por WhatsApp
              </a>
              <a
                href="#comunidades"
                className="inline-flex items-center justify-center border border-gold bg-transparent hover:bg-[#eee5d1] text-[#786234] rounded-[3px] px-5 py-3 text-[0.86rem] font-semibold transition-colors"
              >
                Volver a las propuestas
              </a>
            </div>
            <p className="text-[0.76rem] leading-[1.55] text-[#756e60]">
              San Rafael, Mendoza, Argentina · Encuentros virtuales y
              presenciales.
              <br />
              Las prácticas propuestas son de autoconocimiento y bienestar
              emocional; no sustituyen atención médica o psicológica.
            </p>
          </div>
        </section>
      </main>

      <footer className="py-7 border-t border-line text-[0.8rem]">
        <div className="max-w-[1160px] mx-auto px-5 md:px-8 flex flex-col gap-3">
          <div className="flex flex-wrap justify-between gap-3">
            <span>© BIO ORIGEN · Silvina Caparrós</span>
            <span>Volver a tu origen es volver a vos.</span>
          </div>
          <div className="pt-2 border-t border-line/60 text-center text-[0.72rem] text-[#756e60]">
            Diseño y desarrollo web por{" "}
            <a
              href="https://github.com/MaximoVillalba"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-gold/60 hover:text-[#786234] transition-colors"
            >
              Maximo Villalba
            </a>
          </div>
        </div>
      </footer>

      <WhatsAppFloat />
      <ActionModal modal={modal} onClose={() => setModal(null)} />
    </>
  );
}





















