import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })
  const follower = useRef({ x: 0, y: 0 })
  const [hover, setHover] = useState(false)

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px'
        cursorRef.current.style.top = e.clientY + 'px'
      }
    }
    window.addEventListener('mousemove', onMove)

    let raf
    const animate = () => {
      follower.current.x += (mouse.current.x - follower.current.x) * 0.12
      follower.current.y += (mouse.current.y - follower.current.y) * 0.12
      if (followerRef.current) {
        followerRef.current.style.left = follower.current.x + 'px'
        followerRef.current.style.top = follower.current.y + 'px'
      }
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    const onEnter = () => setHover(true)
    const onLeave = () => setHover(false)
    const els = document.querySelectorAll('a, button')
    els.forEach(el => { el.addEventListener('mouseenter', onEnter); el.addEventListener('mouseleave', onLeave) })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      els.forEach(el => { el.removeEventListener('mouseenter', onEnter); el.removeEventListener('mouseleave', onLeave) })
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className={`cursor${hover ? ' hover' : ''}`} />
      <div ref={followerRef} className={`cursor-follower${hover ? ' hover' : ''}`} />
    </>
  )
}
