import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import type { Detail } from "./Passage"

export const Quality = createContext<Detail | null>(null)
export function useSizes(still: string) {
  const tier = useContext(Quality)
  if (!tier) return still
  // Let the browser include device pixel ratio when selecting a source.
  return tier === "low" ? "1px" : tier === "medium" ? "80vw" : "1440px"
}

// Only the photographic set is virtualized. All story anchors, interactive
// evidence, audio state and chapter heights remain in normal document flow.
export function Screen({
  children,
  initial = false,
  overscan = "1200px 0px",
}: {
  children: ReactNode
  initial?: boolean
  overscan?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(initial)
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setMounted(true)
      return
    }
    const io = new IntersectionObserver(([e]) => setMounted(e.isIntersecting), {
      rootMargin: overscan,
    })
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [overscan])
  return (
    <div className="screen-track" ref={ref}>
      {mounted && children}
    </div>
  )
}
