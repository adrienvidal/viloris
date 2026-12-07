"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";

type Shot = { src: string; alt: string; caption: string };

/* The real captures, behind a link: they open large in a native dialog, one after the other.
   Escape or a click on the backdrop closes it. */
export function ShotGallery({
  shots,
  label,
  close,
  next,
}: {
  shots: Shot[];
  label: string;
  close: string;
  next: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const s = shots[i];

  const open = () => {
    setI(0);
    dialog.current?.showModal();
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="cursor-pointer text-[13px] text-primary underline-offset-4 hover:underline"
      >
        {label} ↗
      </button>

      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        aria-label={label}
        className="zoom-dialog m-auto max-h-[92vh] w-[min(1200px,94vw)] overflow-visible bg-transparent p-0"
      >
        <figure className="m-0">
          <Image
            src={s.src}
            alt={s.alt}
            width={1440}
            height={900}
            sizes="94vw"
            className="h-auto max-h-[80vh] w-full rounded-xl border border-tool-line object-contain"
          />
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-foreground">
            <span>
              <span className="mr-2 text-muted-foreground tabular-nums">
                {i + 1} / {shots.length}
              </span>
              {s.caption}
            </span>
            <span className="flex gap-2">
              <button
                type="button"
                onClick={() => setI((i + 1) % shots.length)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-foreground hover:border-primary/60"
              >
                {next} <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" /> {close}
              </button>
            </span>
          </figcaption>
        </figure>
      </dialog>
    </>
  );
}
