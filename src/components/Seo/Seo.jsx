import { useEffect } from 'react'

/* Al navegar sin recargar, actualiza lo que se ve en la pestaña y en favoritos.
   Lo demás ya viene en el HTML de cada página. */
function Seo({ page }) {
  useEffect(() => {
    document.title = page.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
    if (page.url) document.querySelector('link[rel="canonical"]')?.setAttribute('href', page.url)
  }, [page])

  return null
}

export default Seo
