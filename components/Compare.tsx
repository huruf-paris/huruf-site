import Icon from './Icon'
import type { PosterInfo } from '@/data/products'
import { SHIP_ZONE } from '@/data/site'

/** Ce que l'on paie vraiment. Seulement des faits : conditions de vente §2, §5 et §6. Aucun concurrent n'est nommé. */
const ROWS: [string, string, string][] = [
  ['Cadre en bois', 'en plus', 'inclus'],
  ['Encadrement', 'à faire', 'déjà fait'],
  ['Attache', 'à trouver', 'fournie'],
  ['Livraison', 'souvent en plus', `offerte ${SHIP_ZONE}`],
  ['S’il arrive abîmé', 'selon le vendeur', 'remplacé'],
]

/**
 * Les affiches : pas de comparaison, seulement ce qui est compris. Le verger n'est pas dessiné par nous :
 * ses fruits viennent d'aquarelles du domaine public, et on le dit.
 */
const posterRows = (family: PosterInfo['family']): [string, string][] => [
  family === 'verger' ? ['Les fruits', 'aquarelles anciennes'] : ['Le dessin', 'créé chez Hurûf'],
  ['Le papier', 'photo 200 g, mat'],
  ['Votre taille', 'son propre fichier'],
  ['Livraison', `offerte ${SHIP_ZONE}`],
  ['Si elle arrive abîmée', 'remplacée'],
]

const Yes = ({ children }: { children: string }) => (
  <td>
    <span>
      <Icon name="check" />
      {children}
    </span>
  </td>
)

export default function Compare({ poster }: { poster?: PosterInfo }) {
  return (
    <table className="cmp">
      <thead>
        <tr>
          <th scope="col">
            <span className="sr">Ce qui est compris</span>
          </th>
          {!poster && <th scope="col">Une affiche ailleurs</th>}
          <th scope="col">{poster ? 'Nos affiches' : 'Nos tableaux'}</th>
        </tr>
      </thead>
      <tbody>
        {poster
          ? posterRows(poster.family).map(([what, us]) => (
              <tr key={what}>
                <th scope="row">{what}</th>
                <Yes>{us}</Yes>
              </tr>
            ))
          : ROWS.map(([what, other, us]) => (
              <tr key={what}>
                <th scope="row">{what}</th>
                <td>{other}</td>
                <Yes>{us}</Yes>
              </tr>
            ))}
      </tbody>
    </table>
  )
}
