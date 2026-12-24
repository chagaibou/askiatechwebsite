import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import { servicesFormulaire } from '@/lib/catalogue';

// CETTE LIGNE EST LA CLÉ : Elle empêche l'erreur "Failed to collect page data"
export const dynamic = 'force-dynamic';

const FENETRE_MS = 10 * 60 * 1000;
const MAX_ENVOIS = 5;
// Limite approximative : cette mémoire est propre à chaque instance du serveur.
const envois = new Map<string, number[]>();

function tropDEnvois(ip: string) {
  const maintenant = Date.now();
  for (const [cle, dates] of envois) {
    if (maintenant - dates[dates.length - 1] > FENETRE_MS) envois.delete(cle);
  }
  const recents = (envois.get(ip) ?? []).filter((d) => maintenant - d < FENETRE_MS);
  if (recents.length >= MAX_ENVOIS) return true;
  envois.set(ip, [...recents, maintenant]);
  return false;
}

const texte = (valeur: unknown) => (typeof valeur === 'string' ? valeur.trim() : '');

const echapper = (valeur: string) =>
  valeur
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const erreur = (message: string, status: number) => NextResponse.json({ error: message }, { status });

export async function POST(req: Request) {
  const corps = await req.json().catch(() => null);
  if (!corps || typeof corps !== 'object') return erreur('Demande invalide.', 400);

  // Champ piège rempli : c'est un robot, on ignore sans le signaler.
  if (texte(corps.site_web)) return NextResponse.json({ success: true });

  const name = texte(corps.name);
  const email = texte(corps.email);
  const service = texte(corps.service);
  const message = texte(corps.message);

  if (!name || name.length > 100) return erreur('Indiquez votre nom (100 caractères maximum).', 400);
  if (email.length > 200 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) {
    return erreur('Indiquez une adresse e-mail valide.', 400);
  }
  if (!servicesFormulaire.includes(service)) return erreur('Choisissez un service dans la liste.', 400);
  if (!message || message.length > 5000) {
    return erreur('Décrivez votre besoin (5 000 caractères maximum).', 400);
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'inconnue';
  if (tropDEnvois(ip)) return erreur('Trop de demandes envoyées. Réessayez dans quelques minutes.', 429);

  // On vérifie la clé seulement au moment de l'exécution
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('Formulaire de contact : RESEND_API_KEY est absente.');
    return erreur("Erreur d'envoi", 500);
  }

  try {
    // Resend ne lève pas d'exception en cas d'échec : il faut lire `error`.
    const { error } = await new Resend(apiKey).emails.send({
      from: 'ASKIA-Tech Contact <onboarding@resend.dev>',
      to: ['askiatech3301@gmail.com'],
      replyTo: email,
      subject: `Nouveau Besoin Client : ${service}`,
      html: `
        <div style="font-family: sans-serif; color: #003366; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #008080;">Nouvelle demande de projet - ASKIA-Tech</h2>
          <p><strong>Nom :</strong> ${echapper(name)}</p>
          <p><strong>Email :</strong> ${echapper(email)}</p>
          <p><strong>Service :</strong> ${echapper(service)}</p>
          <hr />
          <p><strong>Message :</strong></p>
          <p style="white-space: pre-wrap;">${echapper(message)}</p>
        </div>
      `,
    });

    if (error) {
      console.error('Formulaire de contact : échec Resend', error.name, error.message);
      return erreur("Erreur d'envoi", 502);
    }
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error('Formulaire de contact : échec inattendu', e);
    return erreur("Erreur d'envoi", 500);
  }
}
