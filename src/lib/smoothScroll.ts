// Inertial wheel scrolling matching the reference site's smooth-scroll build.
// Framer uses an exponential follow with b = 0.1 at 60fps; we reproduce that.
const clamp = (value: number, max: number) => Math.max(0, Math.min(max, value))

export function enableSmoothScroll() {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let current = window.scrollY
  let target = current
  let actual = current
  let frame = 0
  let lastTime = 0

  const maxScroll = () =>
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

  const write = (y: number) => {
    window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior })
    actual = window.scrollY
  }

  const step = (now: number) => {
    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60
    lastTime = now
    current += (target - current) * (1 - Math.exp(-6 * dt))
    if (Math.abs(target - current) < 0.35) current = target
    write(current)
    frame = current === target ? 0 : requestAnimationFrame(step)
  }

  const onWheel = (event: WheelEvent) => {
    if (motion.matches || event.ctrlKey) return
    event.preventDefault()
    const unit =
      event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
    target = clamp(target + event.deltaY * unit, maxScroll())
    if (!frame) {
      current = actual = window.scrollY
      lastTime = 0
      frame = requestAnimationFrame(step)
    }
  }

  // Keyboard, scrollbar, and touch scrolls bypass the loop; follow them.
  const onScroll = () => {
    if (Math.abs(window.scrollY - actual) < 1) return
    if (frame) {
      cancelAnimationFrame(frame)
      frame = 0
    }
    current = target = actual = window.scrollY
  }

  const onTouch = () => {
    if (frame) {
      cancelAnimationFrame(frame)
      frame = 0
    }
    current = target = actual = window.scrollY
  }

  window.addEventListener('wheel', onWheel, { passive: false })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('touchstart', onTouch, { passive: true })
}
