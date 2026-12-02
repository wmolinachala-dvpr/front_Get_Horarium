import ClockLogo from "../componentes/ClockLogo";
import { useNavigate } from 'react-router-dom';


function HomePage() {
    const navigate = useNavigate();

    return(
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-6 py-24">
      <div className="absolute left-6 top-6 flex items-center gap-3 sm:left-10">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2A5C] text-white">
          <ClockLogo/>
        </div>
        <p className="font-serif text-lg font-semibold text-[#0E2A5C]">
          Get - Horarium
        </p>
      </div>
      <div className="absolute right-6 top-8 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 sm:flex sm:right-10">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        Portal universitario
      </div>

      <section className="w-full max-w-3xl text-center">
        <div className="mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-[28px] border border-slate-200 bg-slate-50 text-[#0E2A5C] shadow-[0_18px_50px_rgba(14,42,92,0.12)]">
          <ClockLogo className="h-14 w-14" />
        </div>
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-[#9A7A29]">
          Tu tiempo, mejor organizado
        </p>
        <h1 className="font-serif text-5xl font-semibold tracking-[-0.03em] text-[#0E2A5C] sm:text-6xl">
          Get - Horarium
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
          Sistema de Gestión de Horarios Universitarios
        </p>
        <button
          onClick={() => navigate('login')}
          className="mt-9 rounded-xl bg-[#0E2A5C] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(14,42,92,0.22)] transition-transform hover:-translate-y-0.5"
        >
          Iniciar sesión
        </button>
        <p className="mt-5 text-sm text-slate-500">
          ¿Aún no tienes cuenta? Solicítala a la administración.
        </p>
      </section>
    </main>
    )
    
}

export default HomePage;