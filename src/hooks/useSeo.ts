import { useEffect } from 'react'

const BASE = 'Joys Marbles & Granites'

/** Sets page-specific <title> and meta description. */
export function useSeo(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} | Premium Natural Stone Supplier Since 1998`
    if (description) {
      let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.name = 'description'
        document.head.appendChild(tag)
      }
      tag.content = description
    }
  }, [title, description])
}
