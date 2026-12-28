import * as React from "react"

export function useSize(ref) {
  const [size, setSize] = React.useState(null)

  React.useLayoutEffect(() => {
    const el = ref?.current
    if (!el) return

    const updateSize = (width, height) => {
      setSize((prev) =>
        prev && prev.width === width && prev.height === height
          ? prev
          : { width, height }
      )
    }

    const rect = el.getBoundingClientRect()
    updateSize(Math.round(rect.width), Math.round(rect.height))

    if (typeof ResizeObserver === "undefined") return

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const { width, height } = entry.contentRect
      updateSize(Math.round(width), Math.round(height))
    })

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  return size
}
