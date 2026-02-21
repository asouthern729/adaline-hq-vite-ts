import { useState } from "react"

export const useHandleTableRow = (videoId: string) => {
  const [state, setState] = useState<{ hovered: boolean }>({ hovered: false })

  const onMouseOver = () => {
    setState({ hovered: true })
  }

  const onMouseLeave = () => {
    setState({ hovered: false })
  }

  const className = state.hovered ?
    "bg-white cursor-pointer" :
    ""

  const onClick = () => {
    const url = `https://www.youtube.com/watch?v=${ videoId }`
    window.open(url, '_blank')  
  }

  return { onMouseOver, onMouseLeave, className, onClick }
}