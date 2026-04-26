import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches)
    }
    mql.addEventListener("change", onChange)
    
    // Set initial value immediately without causing a cascading render warning
    // We can just use a microtask or simply check if the value changed.
    if (isMobile !== mql.matches) {
      setTimeout(() => setIsMobile(mql.matches), 0)
    }
    
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
