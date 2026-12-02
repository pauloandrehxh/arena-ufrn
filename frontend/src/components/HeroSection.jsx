import { Link } from 'react-router';
import { ArrowRight, CalendarCheck2, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function HeroSection() {
    const { autenticado, ehGestor } = useAuth();

    return (
        <section
            id="inicio"
            className="relative overflow-hidden bg-ufrn-950 text-white border-b border-ufrn-900"
        >
            <img
                src="/images/hero-volei.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-[350px] sm:h-[420px] md:inset-0 md:h-full w-full object-cover object-[84%_18%] sm:object-[76%_22%] md:object-[66%_32%] lg:object-center opacity-90 md:opacity-55 md:scale-[1.02] select-none"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-[354px] sm:h-[424px] md:hidden bg-gradient-to-b from-ufrn-950/15 via-ufrn-950/55 via-52% to-ufrn-950"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none hidden md:block absolute inset-0 bg-gradient-to-r from-ufrn-950/92 via-ufrn-950/72 to-ufrn-900/35"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none hidden md:block absolute inset-0 bg-gradient-to-t from-ufrn-950/90 via-transparent to-ufrn-950/35"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-amber-400/15 md:bg-amber-400/20 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-sky-400/15 blur-3xl"
            />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 pb-12 sm:pt-48 sm:pb-16 md:py-22 lg:py-28">
                <div className="max-w-3xl">
                    <span className="inline-flex items-center gap-2 bg-ufrn-950/75 md:bg-ufrn-950/60 backdrop-blur-md border border-amber-300/35 text-amber-200 text-[11px] sm:text-xs font-bold px-3 sm:px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-4 sm:mb-6 shadow-sm">
                        <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                        UFRN • Esporte &amp; Lazer na Areia
                    </span>

                    <h1 className="text-[2.1rem] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] drop-shadow-md">
                        Reserve sua{' '}
                        <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-yellow-100 bg-clip-text text-transparent">
                            Quadra de Areia
                        </span>
                    </h1>

                    <p className="mt-4 sm:mt-5 text-[0.95rem] sm:text-lg text-blue-50/90 leading-relaxed max-w-2xl drop-shadow-xs">
                        Consulte horários livres em tempo real e agende suas partidas de{' '}
                        <strong className="text-white">Vôlei de Praia</strong>,{' '}
                        <strong className="text-white">Futevôlei</strong> e{' '}
                        <strong className="text-white">Beach Tennis</strong> na estrutura esportiva da UFRN.
                    </p>

                    <div className="mt-7 sm:mt-8 flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3 sm:gap-3.5">
                        <a
                            href="#quadras"
                            className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-ufrn-950 font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg shadow-amber-500/20 hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ufrn-900"
                        >
                            Ver Quadras
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </a>

                        {autenticado ? (
                            <Link
                                to={ehGestor ? '/admin' : '/minhas-reservas'}
                                className="inline-flex items-center justify-center gap-2 bg-ufrn-950/65 hover:bg-ufrn-950/80 backdrop-blur-md text-white border border-white/25 font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all"
                            >
                                {ehGestor ? (
                                    <>
                                        <ShieldCheck className="w-4 h-4 text-amber-300" />
                                        Abrir Painel Gestor
                                    </>
                                ) : (
                                    <>
                                        <CalendarCheck2 className="w-4 h-4 text-amber-300" />
                                        Minhas Reservas
                                    </>
                                )}
                            </Link>
                        ) : (
                            <a
                                href="#como-funciona"
                                className="inline-flex items-center justify-center gap-2 bg-ufrn-950/65 hover:bg-ufrn-950/80 backdrop-blur-md text-white border border-white/25 font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all"
                            >
                                Como Funciona
                            </a>
                        )}
                    </div>
                </div>

                <div className="mt-9 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                    <div className="bg-ufrn-950/60 hover:bg-ufrn-950/75 backdrop-blur-md border border-white/15 hover:border-amber-300/35 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3.5 transition-all">
                        <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                            <Clock className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-medium text-blue-200">Funcionamento</p>
                            <p className="text-sm font-bold text-white tabular-nums">08:00 às 22:00 • Blocos de 1h</p>
                        </div>
                    </div>

                    <div className="bg-ufrn-950/60 hover:bg-ufrn-950/75 backdrop-blur-md border border-white/15 hover:border-emerald-300/35 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3.5 transition-all">
                        <div className="w-10 h-10 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center shrink-0">
                            <CalendarCheck2 className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-medium text-blue-200">Agenda sem conflitos</p>
                            <p className="text-sm font-bold text-white">Disponibilidade em tempo real</p>
                        </div>
                    </div>

                    <div className="bg-ufrn-950/60 hover:bg-ufrn-950/75 backdrop-blur-md border border-white/15 hover:border-sky-300/35 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3.5 transition-all">
                        <div className="w-10 h-10 rounded-xl bg-sky-400/20 text-sky-200 flex items-center justify-center shrink-0">
                            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-medium text-blue-200">Uso equitativo</p>
                            <p className="text-sm font-bold text-white">Até 2 horários/semana • Reagende livremente</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
