import Link from 'next/link'
import { pageMeta } from '@/lib/seo'
import { CONTACT_EMAIL } from '@/data/site'
import CookieSettingsLink from '@/components/CookieSettingsLink'
import CompteurChoix from '@/components/CompteurChoix'

export const metadata = pageMeta({
  title: 'Mentions légales',
  description: 'Mentions légales du site Hurûf Paris : éditeur, hébergeur, données personnelles et cookies.',
  path: '/mentions-legales',
})

const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

export default function MentionsLegalesPage() {
  return (
    <div className="wrap page">
      <div className="page-head">
        <p className="cap">Informations légales</p>
        <h1>Mentions légales</h1>
      </div>
      <div className="prose">
        <section>
          <h2>1. Éditeur du site</h2>
          <p>Le site www.huruf-paris.fr est édité par :</p>
          <div className="dl">
            <p>
              <span>Raison sociale</span>Hurûf
            </p>
            <p>
              <span>SIRET</span>993 653 393 00013
            </p>
            <p>
              <span>Code APE</span>47.91B, vente à distance sur catalogue général
            </p>
            <p>
              <span>Adresse</span>60 Rue François Ier, 75008 Paris, France
            </p>
            <p>
              <span>Email</span>
              <Mail />
            </p>
          </div>
        </section>
        <section>
          <h2>2. Hébergeur</h2>
          <div className="dl">
            <p>
              <span>Société</span>Vercel Inc.
            </p>
            <p>
              <span>Adresse</span>340 Pine Street, Suite 701, San Francisco, CA 94104, États-Unis
            </p>
            <p>
              <span>Site web</span>
              <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">
                vercel.com
              </a>
            </p>
          </div>
        </section>
        <section>
          <h2>3. Propriété intellectuelle</h2>
          <p>
            L’ensemble des contenus présents sur ce site (textes, images, calligraphies, logos, éléments graphiques)
            sont la propriété exclusive de Hurûf ou font l’objet d’une autorisation d’utilisation.
          </p>
          <p>
            Toute reproduction, distribution, modification ou utilisation de ces contenus, en tout ou partie, sans
            autorisation écrite préalable, est strictement interdite et constitue une contrefaçon sanctionnée par le
            Code de la propriété intellectuelle.
          </p>
        </section>
        <section id="donnees">
          <h2>4. Données personnelles (RGPD)</h2>
          <p>
            Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez des droits suivants&nbsp;:
          </p>
          <ul>
            <li>Droit d’accès à vos données personnelles</li>
            <li>Droit de rectification des données inexactes</li>
            <li>Droit à l’effacement (droit à l’oubli)</li>
            <li>Droit d’opposition au traitement</li>
            <li>Droit à la portabilité des données</li>
          </ul>
          <p>
            Pour exercer ces droits : <Mail />
          </p>
          <p>
            Les données collectées (nom, adresse, email, téléphone) sont utilisées uniquement pour le traitement et l’expédition
            des commandes, et pour répondre aux messages envoyés depuis la page Nous écrire. Elles ne sont jamais
            revendues à des tiers. Le paiement est géré par Stripe : nous ne voyons jamais vos données bancaires.
          </p>
        </section>
        <section id="cookies">
          <h2>5. Cookies et mesure des visites</h2>
          <p>
            Le site enregistre dans votre navigateur ce qui est nécessaire à son fonctionnement : votre panier, vos choix
            ci-dessous et, sur les pages du Ramadan, l’heure du Fajr que vous avez choisie. Cette heure reste sur votre
            appareil : nous ne la recevons pas.
          </p>
          <p>
            <b>Compteur de visites, sans cookie.</b> Pour savoir combien de personnes passent sur le site, les visites
            sont comptées avec l’outil de notre hébergeur (Vercel Web Analytics) : page vue, site d’où vient la visite,
            pays, région et ville, type d’appareil, système et navigateur. Ces chiffres servent seulement à nos
            statistiques. Ils ne disent pas qui vous êtes et ne vous suivent pas sur d’autres sites. Le même outil mesure
            aussi le temps que mettent les pages à s’afficher (Vercel Speed Insights), pour garder un site rapide.
          </p>
          <p>
            <CompteurChoix />
          </p>
          <p>
            <b>Google Analytics, avec votre accord.</b> Si vous acceptez, Google Analytics mesure aussi les pages vues, la
            provenance des visites et les achats. Si vous refusez, rien n’est envoyé à Google. Votre choix est gardé 13
            mois.
          </p>
          <p>
            Vous pouvez changer d’avis à tout moment avec le lien «&nbsp;Cookies&nbsp;» en bas de chaque page, ou ici&nbsp;:{" "}
            <CookieSettingsLink className="linkbtn lnk">changer mon choix</CookieSettingsLink>.
          </p>
          <p>Sur sa page de paiement, Stripe utilise ses propres cookies, nécessaires à la sécurité du paiement.</p>
        </section>
        <section>
          <h2>6. Droit applicable</h2>
          <p>
            Le présent site et ces mentions légales sont soumis au droit français. En cas de litige, et à défaut de
            résolution amiable, les tribunaux français seront seuls compétents.
          </p>
        </section>
        <p className="page-links">
          <Link className="lnk" href="/cgv">
            Conditions générales de vente
          </Link>
        </p>
      </div>
    </div>
  )
}
