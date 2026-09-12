import { NextRequest, NextResponse } from "next/server";

/**
 * Liens courts pour les partenariats créateurs.
 *
 *   veasy.pro/p/manu  ->  /telecharger?utm_source=tiktok&utm_medium=creator&utm_campaign=manu
 *
 * Le slug est vérifié en base : seuls les partenaires déclarés dans
 * `partenaires_codes`, actifs et non expirés, déclenchent une attribution.
 * Un slug inconnu redirige quand même vers la page de téléchargement — un
 * lien ne doit jamais casser — mais sans campagne et sans clic enregistré,
 * pour ne pas polluer les statistiques avec des créateurs fantômes.
 *
 * Ajouter un partenaire ne demande donc aucun déploiement : une ligne en base
 * suffit.
 *
 * Les UTM sont posés côté serveur, donc ni un raccourcisseur ni un Linktree
 * ne peuvent casser l'attribution PostHog. Le clic sert à rapprocher les
 * inscriptions du créateur (voir `reclamer_clic` et `hook_attribuer_createur`).
 * L'IP n'est jamais stockée : elle est hachée avec un sel qui ne quitte pas
 * la base.
 */

// Clé publiable Supabase : conçue pour être exposée, protégée par RLS.
const SUPABASE_URL = "https://gtvjqhdjeuwrntqvyabv.supabase.co";
const SUPABASE_KEY = "sb_publishable_dLLoAQn0AWwRS7a-VshljA_zVDPThMH";

function visitorIp(req: NextRequest): string | null {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip");
}

/**
 * Enregistre le clic et indique si le créateur est réellement déclaré.
 *
 * En cas d'indisponibilité, on répond `true` : mieux vaut une campagne posée
 * sans clic enregistré — les statistiques PostHog restent justes — qu'un
 * partenaire réel traité comme inconnu le temps d'un incident.
 */
async function enregistrerClic(creator: string, ip: string): Promise<boolean> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/enregistrer_clic`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ p_creator: creator, p_ip: ip }),
      signal: AbortSignal.timeout(2000),
    });
    if (!res.ok) return true;
    return (await res.json()) === true;
  } catch {
    // L'attribution est un bonus : jamais au prix de la redirection.
    return true;
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ creator: string }> },
) {
  const { creator } = await params;
  const slug = creator.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);

  const ip = visitorIp(req);
  const connu = slug && ip ? await enregistrerClic(slug, ip) : false;

  const url = new URL("/telecharger", req.url);
  if (connu) {
    url.searchParams.set("utm_source", "tiktok");
    url.searchParams.set("utm_medium", "creator");
    url.searchParams.set("utm_campaign", slug);
  }

  return NextResponse.redirect(url, 302);
}
