"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { WindowBar } from "@/components/AppWindow";

type Shot = { src: string; alt: string; caption: string };

/* Real captures in dark app windows, cropped on their useful top-left part.
   A click opens the full capture in a native dialog (Escape or click closes it). */
export function ShotGallery({
  shots,
  zoom,
  close,
}: {
  shots: Shot[];
  zoom: string;
  close: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Shot | null>(null);

  const show = (s: Shot) => {
    setOpen(s);
    dialog.current?.showModal();
  };

  return (
    <>
      <div className="grid gap-7 md:grid-cols-3">
        {shots.map((s) => (
          <figure key={s.src} className="m-0">
            <button
              type="button"
              onClick={() => show(s)}
              aria-label={`${zoom} : ${s.caption}`}
              className="group block w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#3a4552] bg-[#1a212a] text-left shadow-[0_24px_50px_-24px_rgba(20,60,100,.7)] transition-colors hover:border-primary/60"
            >
              <WindowBar size="sm">
                <span className="ml-auto text-[11px] text-muted-foreground transition-colors group-hover:text-primary">
                  {zoom} ↗
                </span>
              </WindowBar>
              <div className="h-[250px] overflow-hidden bg-[#f4f5f7]">
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={1440}
                  height={900}
                  sizes="(max-width: 768px) 170vw, 680px"
                  className="block w-[170%] max-w-none"
                />
              </div>
            </button>
            <figcaption className="mt-2.5 text-sm text-muted-foreground">{s.caption}</figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={() => dialog.current?.close()}
        className="m-auto max-h-[92vh] w-[min(1200px,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-black/80"
      >
        {open && (
          <figure className="m-0">
            <Image
              src={open.src}
              alt={open.alt}
              width={1440}
              height={900}
              sizes="94vw"
              className="h-auto max-h-[84vh] w-full rounded-xl border border-[#3a4552] object-contain"
            />
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-foreground">
              {open.caption}
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-[#3a4552] bg-surface px-3 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" /> {close}
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
