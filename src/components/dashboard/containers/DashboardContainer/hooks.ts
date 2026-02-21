import { useEffect, useState, useContext } from 'react'
import { useSearchParams, useNavigate } from 'react-router'
import { useQueries } from '@tanstack/react-query'
import AppCtx from '@/context/context'
import { getTokens, getChannelStats, getVideoStats, getRecentVideos } from './utils'

export const useHandleYouTubeCallback = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  useEffect(() => {
    const code = searchParams.get('code')

    if(code) {
      getTokens(code).then(tokens => {
        localStorage.setItem("youtube_access_token", tokens.access_token)
        window.dispatchEvent(new Event("youtube_authenticated"))
        navigate('/', { replace: true })
      })
    }
  }, [searchParams])
}

export interface ChannelStatsInterface {
  subscriberCount: string
  videoCount: string
  viewCount: string
}

export interface VideoStatsInterface {
  videoId: string
  views: number
  estimatedMinutesWatched: number
  averageViewDuration: number
  likes: number
  title: string
  thumbnail: string
}

export interface RecentVideoInterface {
  snippet: {
    title: string
    thumbnails: {
      medium: { url: string }
      high: { url: string }
    }
    resourceId: { videoId: string }
    publishedAt: string
  }
}

export const useGetYouTubeData = () => {
  const [state, setState] = useState<{ accessToken: string | null }>({
    accessToken: localStorage.getItem('youtube_access_token')
  })

  useEffect(() => {
    const handleAuth = () => {
      setState({ accessToken: localStorage.getItem('youtube_access_token') })
    }

    const handleReset = () => {
      setState({ accessToken: null })
    }

    window.addEventListener("youtube_authenticated", handleAuth)
    window.addEventListener("youtube_auth_reset", handleReset)
    return () => {
      window.removeEventListener("youtube_authenticated", handleAuth)
      window.removeEventListener("youtube_auth_reset", handleReset)
    }
  }, [])

  const resetAuth = () => {
    localStorage.removeItem('youtube_access_token')
    window.dispatchEvent(new Event("youtube_auth_reset"))
  }

  const [channelResult, videoResult, recentVideosResult] = useQueries({
    queries: [
      {
        queryKey: ['getChannelStats'],
        queryFn: () => getChannelStats(state.accessToken),
        enabled: !!state.accessToken,
        retry: false
      },
      {
        queryKey: ['getVideoStats'],
        queryFn: () => getVideoStats(state.accessToken),
        enabled: !!state.accessToken,
        retry: false
      },
      {
        queryKey: ['getRecentVideos'],
        queryFn: () => getRecentVideos(state.accessToken),
        enabled: !!state.accessToken,
        retry: false
      }
    ]
  })

  useEffect(() => {
    const expired = [channelResult, videoResult, recentVideosResult].some(
      r => r.isError && r.error?.message === 'ACCESS_TOKEN_EXPIRED'
    )

    if(expired) {
      resetAuth()
    }
  }, [channelResult.isError, channelResult.error, videoResult.isError, videoResult.error, recentVideosResult.isError, recentVideosResult.error, resetAuth])

  if(channelResult.isSuccess && videoResult.isSuccess && recentVideosResult.isSuccess) {
    const channelStats = channelResult.data.items[0].statistics as ChannelStatsInterface
    const videoStats = videoResult.data as VideoStatsInterface[]
    const recentVideos = recentVideosResult.data.items as RecentVideoInterface[]
    const headerIconSrc = channelResult.data.items[0].snippet.thumbnails.default.url as string

    return { channelStats, videoStats, recentVideos, headerIconSrc }
  }
}

export const useSetHeaderIcon = (src: string | undefined) => {
  const { headerIconSrc, dispatch } = useContext(AppCtx)

  useEffect(() => {
    if(!headerIconSrc && headerIconSrc !== src && src) {
      dispatch({ type: 'SET_HEADER_ICON', payload: src })
    }
  }, [src])
}