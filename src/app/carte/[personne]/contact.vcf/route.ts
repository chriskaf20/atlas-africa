import { equipe, trouverMembre, vcard } from "@/content/equipe";

export function generateStaticParams() {
  return Object.keys(equipe).map((personne) => ({ personne }));
}

/** Fiche de contact : l'iPhone l'ouvre directement, Android la télécharge. */
export async function GET(_requete: Request, { params }: { params: Promise<{ personne: string }> }) {
  const { personne } = await params;
  const membre = trouverMembre(personne);
  if (!membre) return new Response("Contact introuvable", { status: 404 });

  return new Response(vcard(membre), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `inline; filename="${personne.toLowerCase()}-atlas-africa-group.vcf"`,
    },
  });
}
