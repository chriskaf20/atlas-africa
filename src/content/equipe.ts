import { site } from "@/content/site";

/**
 * Pages de contact ouvertes par le QR code des cartes de visite.
 *
 * La clé est l'adresse imprimée sur la carte : « charck » → /carte/charck.
 * Ne la changez pas et ne la supprimez pas une fois les cartes imprimées.
 * Le reste (téléphone, fonction, e-mail…) peut être modifié à tout moment, sans réimprimer.
 */
export type Membre = {
  prenom: string;
  nom: string;
  /** true : « NOM Prénom » ; false : « Prénom NOM ». */
  nomPremier?: boolean;
  fonction: string;
  /** Titre complet, sous la fonction (facultatif). */
  titre?: string;
  /** Numéro affiché, au format international. */
  telephone: string;
  email: string;
};

export const equipe: Record<string, Membre> = {
  charck: {
    prenom: "Naana Isaac",
    nom: "CHARCK",
    nomPremier: true,
    fonction: "CEO",
    titre: "Chief Executive Officer",
    telephone: "+243 897 500 994",
    email: "charck@atlasafricagroup.com",
  },
  chris: {
    prenom: "Christophe",
    nom: "KAFWIMBI",
    fonction: "Responsable IT",
    telephone: "+243 803 783 465",
    email: "chris@atlasafricagroup.com",
  },
  maan: {
    prenom: "Maan",
    nom: "OLEN NGOOPOS",
    fonction: "PCA",
    titre: "Président du Conseil d’Administration",
    telephone: "+243 810 901 007",
    email: "maan@atlasafricagroup.com",
  },
};

/** Cherche une personne par son adresse, sans tenir compte des majuscules. */
export function trouverMembre(cle: string): Membre | undefined {
  const normale = cle.toLowerCase();
  return Object.hasOwn(equipe, normale) ? equipe[normale] : undefined;
}

export function nomComplet({ prenom, nom, nomPremier }: Membre): string {
  return nomPremier ? `${nom} ${prenom}` : `${prenom} ${nom}`;
}

const chiffres = (telephone: string) => telephone.replace(/\D/g, "");

export function whatsappMembre(membre: Membre): string {
  const message = `Bonjour, j’ai reçu votre carte de visite ${site.name}.`;
  return `https://wa.me/${chiffres(membre.telephone)}?text=${encodeURIComponent(message)}`;
}

/** Fiche de contact lue par l'iPhone et par Android (vCard 3.0). */
export function vcard(membre: Membre): string {
  const texte = (valeur: string) => valeur.replace(/([\\;,])/g, "\\$1");
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${texte(membre.nom)};${texte(membre.prenom)};;;`,
    `FN:${texte(nomComplet(membre))}`,
    `ORG:${texte("Atlas Africa Group")}`,
    `TITLE:${texte(membre.fonction)}`,
    `TEL;TYPE=CELL,VOICE:+${chiffres(membre.telephone)}`,
    `EMAIL;TYPE=INTERNET,WORK:${membre.email}`,
    `URL:${site.url}`,
    "END:VCARD",
    "",
  ].join("\r\n");
}
