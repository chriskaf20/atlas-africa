import { Mail } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { EnregistrerContact } from "@/components/carte/EnregistrerContact";
import { equipe, nomComplet, trouverMembre, whatsappMembre } from "@/content/equipe";
import { site } from "@/content/site";
import { defaultLocale } from "@/i18n/config";
import { href, routes } from "@/lib/routes";

type CarteParams = { params: Promise<{ personne: string }> };

export function generateStaticParams() {
  return Object.keys(equipe).map((personne) => ({ personne }));
}

export async function generateMetadata({ params }: CarteParams): Promise<Metadata> {
  const membre = trouverMembre((await params).personne);
  if (!membre) return {};
  const titre = `${nomComplet(membre)} | ${site.name}`;
  const description = `${membre.fonction}. Enregistrer le numéro, écrire sur WhatsApp ou envoyer un mail.`;
  return { title: titre, description, openGraph: { title: titre, description, siteName: site.name } };
}

/** Page ouverte par le QR code d'une carte de visite. */
export default async function CartePage({ params }: CarteParams) {
  const { personne } = await params;
  const membre = trouverMembre(personne);
  // Une carte dont la page n'existe plus mène toujours à Atlas.
  if (!membre) redirect(href(defaultLocale, routes.contact));

  const [compte, domaine] = membre.email.split("@");
  const nom = <span className="block font-bold">{membre.nom}</span>;
  const prenom = <span className="block font-medium">{membre.prenom}</span>;

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-6 pb-10 pt-[calc(2rem+env(safe-area-inset-top))] sm:justify-center">
        <Image
          src="/logo-site.png"
          alt={site.legalName}
          width={site.logo.width}
          height={site.logo.height}
          priority
          sizes="136px"
          className="h-auto w-[8.5rem]"
        />

        <h1 className="mt-9 text-[2.125rem] leading-[1.12] tracking-tight text-navy-900">
          {membre.nomPremier ? (
            <>
              {nom} {prenom}
            </>
          ) : (
            <>
              {prenom} {nom}
            </>
          )}
        </h1>
        <p className="mt-3 text-lg font-semibold leading-snug text-gold-700">{membre.fonction}</p>
        {membre.titre ? <p className="leading-snug text-muted">{membre.titre}</p> : null}

        <div className="mt-9 grid gap-3">
          <EnregistrerContact href={`/carte/${personne.toLowerCase()}/contact.vcf`} telephone={membre.telephone} />

          <a
            href={whatsappMembre(membre)}
            className="flex min-h-[4.5rem] items-center gap-4 rounded-2xl bg-[#12783b] px-5 py-3.5 text-white transition-colors hover:bg-[#0f6532] active:bg-[#0c5228]"
          >
            <WhatsAppIcon className="h-[1.625rem] w-[1.625rem] shrink-0" />
            <span className="font-display text-[1.0625rem] font-semibold leading-snug">Écrire sur WhatsApp</span>
          </a>

          <a
            href={`mailto:${membre.email}`}
            className="flex min-h-[4.5rem] items-center gap-4 rounded-2xl border border-navy-900/30 px-5 py-3.5 text-navy-900 transition-colors hover:border-navy-900 active:bg-mist"
          >
            <Mail aria-hidden="true" size={26} strokeWidth={1.75} className="shrink-0 text-gold-700" />
            <span className="min-w-0">
              <span className="block font-display text-[1.0625rem] font-semibold leading-snug">Envoyer un mail</span>
              <span className="block text-[0.9375rem] leading-snug text-muted">
                {compte}
                <wbr />@{domaine}
              </span>
            </span>
          </a>
        </div>
      </main>

      {/* La bande de la carte imprimée, avec le même angle que le « A » du logo. */}
      <footer className="flex">
        <a
          href={href(defaultLocale, routes.home)}
          className="on-dark block w-[68%] bg-navy-900 pb-[calc(1.125rem+env(safe-area-inset-bottom))] pl-6 pt-[1.125rem] font-display font-semibold text-white [clip-path:polygon(0_0,100%_0,calc(100%-2rem)_100%,0_100%)] sm:pl-[max(1.5rem,calc(50vw-12.5rem))]"
        >
          atlasafricagroup.com
        </a>
        <span
          aria-hidden="true"
          className="-ml-6 w-16 bg-gold-500 [clip-path:polygon(2rem_0,100%_0,calc(100%-2rem)_100%,0_100%)]"
        />
      </footer>
    </div>
  );
}
