"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowRight, Shield } from "lucide-react";
import { HERO } from "@/lib/data";
import { useContactModal } from "@/lib/contact-modal-context";

const BA = HERO.before_after;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

// Où chaque morceau du désordre file en se rangeant dans l'outil : décalage x, y, rotation de départ
const MESS = {
  sheet: { dx: 40, dy: 150, r: -9 },
  mail0: { dx: -120, dy: 190, r: 7 },
  mail1: { dx: -110, dy: 150, r: -5 },
  postit: { dx: 70, dy: 40, r: 5 },
};

/**
 * Avant → après : au défilement, le tableur, les e-mails et le post-it glissent dans un outil propre.
 * Immobile (état final) si le visiteur demande moins d'animations.
 */
function BeforeAfter() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const mess = [...stage.querySelectorAll<HTMLElement>("[data-mess]")];
    const rows = [...stage.querySelectorAll<HTMLElement>("[data-row]")];

    const render = (p: number) => {
      const k = clamp(p / 0.55);
      mess.forEach((el) => {
        const m = MESS[el.dataset.mess as keyof typeof MESS];
        el.style.transform = `translate(${m.dx * k}px,${m.dy * k}px) rotate(${m.r * (1 - k)}deg) scale(${1 - 0.5 * k})`;
        el.style.opacity = (0.85 * (1 - k)).toFixed(2);
      });
      rows.forEach((row, i) => row.toggleAttribute("data-off", p < 0.35 + i * 0.12));
      stage.style.setProperty("--live", p > 0.72 ? "1" : "0");
      stage.style.setProperty("--av", p > 0.8 ? "1" : "0");
    };

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      render(1);
      return;
    }

    // Sur grand écran le visuel est visible dès l'arrivée : il se range sur les 260 premiers pixels.
    // Sur mobile il est sous le titre : il se range en entrant dans l'écran.
    const startsVisible = stage.getBoundingClientRect().bottom <= innerHeight;
    const progress = () => {
      if (startsVisible) return clamp(scrollY / 260);
      const r = stage.getBoundingClientRect();
      return clamp((innerHeight - r.top - r.height * 0.3) / (innerHeight * 0.45));
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        render(progress());
        ticking = false;
      });
    };
    render(progress());
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  const messBase = "absolute z-10 will-change-transform";
  const mailCls =
    "w-[46%] rounded-lg border border-[#35302b] bg-[#1b1918] px-3 py-2.5 text-xs leading-snug text-muted-foreground";

  return (
    <div
      ref={stageRef}
      role="img"
      aria-label={BA.label}
      className="relative h-[320px] sm:h-[400px] md:h-[500px] [--av:0] [--live:0]"
    >
      <div
        data-mess="sheet"
        className={`${messBase} left-0 top-[4%] w-[52%] overflow-hidden rounded-lg border border-[#33352f] bg-[#1a1c1a]`}
      >
        <div className="flex h-6 items-center bg-[#1f2a20] pl-2.5 text-[11px] text-muted-foreground">
          {BA.sheet}
        </div>
        <div className="grid grid-cols-4 gap-px bg-[#33352f] p-px">
          {[0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0].map((red, i) => (
            <span key={i} className={`h-5 ${red ? "bg-[#3a2420]" : "bg-[#1a1c1a]"}`} />
          ))}
        </div>
      </div>
      {BA.mails.map((m, i) => (
        <div
          key={m.subject}
          data-mess={`mail${i}`}
          className={`${messBase} ${mailCls} ${i === 0 ? "right-0 top-0" : "right-[4%] top-[20%]"}`}
        >
          <b className="text-[#d8d1c9]">{m.subject}</b>
          <br />
          {m.body}
        </div>
      ))}
      <div
        data-mess="postit"
        className={`${messBase} left-[6%] top-[42%] rounded bg-[#3b3220] px-3 py-2 text-[13px] font-medium text-[#e9d9a8]`}
      >
        {BA.postit}
      </div>

      <div className="absolute left-0 top-[30%] w-[94%] sm:top-[36%] sm:left-[6%] sm:w-[70%] overflow-hidden rounded-xl border border-[#2b3036] bg-[#16191d] shadow-[0_40px_80px_-24px_rgba(0,0,0,.8),0_0_70px_-12px_rgba(96,167,214,.25)]">
        <div className="flex h-7 items-center justify-between border-b border-[#2b3036] bg-[#1d2126] px-3.5 text-xs">
          <span className="font-medium">{BA.tool.title}</span>
          <small className="text-[11px] text-[#9fd6bb] opacity-[var(--live)] transition-opacity duration-300">
            {BA.tool.live}
          </small>
        </div>
        {BA.tool.rows.map((row) => (
          <div
            key={row.name}
            data-row
            className="grid grid-cols-[1.6fr_1fr_auto] items-center gap-2.5 border-b border-[#22262b] px-3.5 py-2.5 text-xs sm:px-4 sm:text-[13px] transition-[opacity,transform] duration-300 data-[off]:-translate-x-2 data-[off]:opacity-10"
          >
            <span>{row.name}</span>
            <span className="text-muted-foreground">{row.detail}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] ${
                row.done ? "bg-[#7fc3a2]/20 text-[#9fd6bb]" : "bg-primary/20 text-[#8cc3e6]"
              }`}
            >
              {row.status}
            </span>
          </div>
        ))}
        <div className="flex justify-between px-4 py-2.5 text-xs text-muted-foreground">
          <span>{BA.tool.footer}</span>
          <b className="tabular-nums text-warm opacity-[var(--live)] transition-opacity duration-300">
            {BA.tool.result}
          </b>
        </div>
      </div>

      <Image
        src="/avatar-salut.webp"
        alt={BA.avatar_alt}
        width={425}
        height={640}
        priority
        sizes="140px"
        className="absolute bottom-0 right-[-2%] hidden h-[40%] sm:block w-auto opacity-[var(--av)] [transform:translateY(calc((1-var(--av))*20px))] transition-[opacity,transform] duration-300"
      />
    </div>
  );
}

export function Hero() {
  const { openModal } = useContactModal();
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_70%,transparent)] bg-[radial-gradient(60%_70%_at_80%_30%,rgba(240,144,79,.10),transparent_70%),radial-gradient(50%_60%_at_10%_90%,rgba(96,167,214,.07),transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <span className="inline-block rounded-full border border-border px-3 py-1 text-[13px] text-muted-foreground">
            {HERO.badge}
          </span>

          <h1 className="mt-5 mb-6 font-display text-[clamp(2.75rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.03em]">
            <span className="whitespace-nowrap">{HERO.headline}</span>
            <br />
            <span className="whitespace-nowrap text-warm">{HERO.headline_accent}</span>
          </h1>

          <p className="mb-7 max-w-[46ch] text-lg text-muted-foreground text-balance">
            {HERO.description}
          </p>

          <div className="mb-2 flex gap-10">
            {HERO.figures.map((f) => (
              <div key={f.label}>
                <b className="block font-display text-4xl leading-none tabular-nums text-warm">
                  {f.value}
                </b>
                <span className="text-[13px] text-muted-foreground">{f.label}</span>
              </div>
            ))}
          </div>
          <p className="mb-7 text-xs text-muted-foreground">{HERO.figures_note}</p>

          <button
            onClick={openModal}
            className="group inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-[10px] cta-btn px-6 py-3.5 text-[15px]"
          >
            {HERO.cta_primary}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <div className="mt-4 flex items-center gap-2 text-[13px] text-muted-foreground">
            <Shield className="h-3.5 w-3.5 shrink-0" />
            {HERO.gdpr}
          </div>
        </div>

        <BeforeAfter />
      </div>
    </section>
  );
}
