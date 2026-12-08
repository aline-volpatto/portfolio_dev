import { useEffect, useState } from 'react'

function useScrollPosition() {
  const [scrollY, setScrollY] = useState(() => (typeof window === 'undefined' ? 0 : window.scrollY))

  useEffect(() => {
    let frameId = null

    function updatePosition() {
      frameId = null
      setScrollY(window.scrollY)
    }

    function handleScroll() {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updatePosition)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [])

  return scrollY
}

export default useScrollPosition
