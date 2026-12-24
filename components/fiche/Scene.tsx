import Image from '@/components/Img'
import { isLegacyImage, sceneOf, type Product, type Wood } from '@/data/products'

const SIZES = '(max-width: 899px) 100vw, 590px'

/**
 * Le problème, puis la réponse. On se reconnaît dans une phrase ; le tableau vient après. Le même bloc pour
 * une affiche sans cadre : ce que raconte son dessin est plus bas (Why.tsx).
 */
export default function Scene({ product: p, wood = 'noyer' }: { product: Product; wood?: Wood }) {
  const img = sceneOf(p, wood)
  return (
    <section className={`scene${img ? '' : ' alone'}`} aria-labelledby="sceneT">
      <div className="scene-q">
        <h2 id="sceneT">{p.say}</h2>
        <p>{p.scene}</p>
      </div>
      {img && (
        <div className={`scene-img${p.poster ? ' sq' : isLegacyImage(img) ? ' whole' : ''}`}>
          <Image src={img} alt={p.poster ? `${p.nameFr}, au mur` : `${p.name} au mur`} fill sizes={SIZES} />
        </div>
      )}
      <p className="scene-a">{p.answer}</p>
    </section>
  )
}
