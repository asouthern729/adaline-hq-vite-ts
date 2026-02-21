import { useEffect, useState } from "react"
import { VITE_YOUTUBE_CLIENT_ID } from "@/config/index"

const authUrl =
  `https://accounts.google.com/o/oauth2/v2/auth?` +
  `client_id=${ VITE_YOUTUBE_CLIENT_ID }&` +
  `redirect_uri=${ encodeURIComponent("http://localhost:5173/adaline-hq") }&` +
  `response_type=code&` +
  `scope=${ encodeURIComponent("https://www.googleapis.com/auth/youtube.readonly") }&` +
  `access_type=offline&` +
  `prompt=consent`

export const useHandleLoginBtn = () => {
  const [state, setState] = useState<{ visible: boolean }>({
    visible: !localStorage.getItem("youtube_access_token")
  })

  const onClick = () => {
    window.location.href = authUrl
  }

  useEffect(() => {
    const handleAuth = () => setState({ visible: false })
    const handleReset = () => setState({ visible: true })

    window.addEventListener("youtube_authenticated", handleAuth)
    window.addEventListener("youtube_auth_reset", handleReset)
    return () => {
      window.removeEventListener("youtube_authenticated", handleAuth)
      window.removeEventListener("youtube_auth_reset", handleReset)
    }
  }, [])

  return { visible: state.visible, onClick }
}