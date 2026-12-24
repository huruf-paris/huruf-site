'use client'

import Image from '@/components/Img'
import Icon from '../Icon'
import { useUI } from '../UIProvider'
import type { FilmKey } from '@/data/products'
import { FILMS, filmPoster } from '@/data/site'

/** Vignette d'un film : un appui l'ouvre en grand. */
export default function FilmButton({ k }: { k: FilmKey }) {
  const { openFilm } = useUI()
  return (
    <button
      type="button"
      data-film-open={k}
      data-film-slug={FILMS[k].slug ?? ''}
      aria-label={`Regarder le film ${FILMS[k].title}`}
      onClick={() => openFilm(k)}
    >
      <Image src={filmPoster(k)} alt="" fill sizes="(max-width: 899px) 44vw, 270px" />
      <span className="pi">
        <Icon name="play" />
      </span>
    </button>
  )
}
