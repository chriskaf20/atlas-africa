"use client";

import { UserRoundPlus } from "lucide-react";
import { useState } from "react";

type EnregistrerContactProps = {
  href: string;
  telephone: string;
};

/** Ouvre la fiche de contact. Android la télécharge d'abord : on explique alors la suite. */
export function EnregistrerContact({ href, telephone }: EnregistrerContactProps) {
  const [aide, setAide] = useState(false);

  return (
    <div>
      <a
        href={href}
        onClick={() => setAide(/android/i.test(navigator.userAgent))}
        className="flex min-h-[4.5rem] items-center gap-4 rounded-2xl bg-navy-900 px-5 py-3.5 text-white transition-colors hover:bg-navy-800 active:bg-navy-950"
      >
        <UserRoundPlus aria-hidden="true" size={26} strokeWidth={1.75} className="shrink-0 text-gold-400" />
        <span className="min-w-0">
          <span className="block font-display text-[1.0625rem] font-semibold leading-snug">Enregistrer le numéro</span>
          <span className="block text-[0.9375rem] leading-snug text-white/80">{telephone}</span>
        </span>
      </a>
      <p role="status" className={aide ? "mt-2 px-1 text-[0.9375rem] leading-snug text-muted" : "sr-only"}>
        {aide ? "Ouvrez le fichier téléchargé, puis touchez «\u00A0Enregistrer\u00A0»." : ""}
      </p>
    </div>
  );
}
