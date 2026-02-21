import { VITE_YOUTUBE_CLIENT_ID, VITE_YOUTUBE_CLIENT_SECRET } from '@/config'
import followersIcon from '@/assets/icons/followers/followers.png'
import videosIcon from '@/assets/icons/videos/videos.png'
import viewsIcon from '@/assets/icons/views/views.png'

interface TokenResponse {
  access_token: string
  refresh_token?: string
  expires_in: number
  token_type: string
  scope: string
}

export const getTokens = async (code: string): Promise<TokenResponse> => {
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({
      code,
      client_id: VITE_YOUTUBE_CLIENT_ID,
      client_secret: VITE_YOUTUBE_CLIENT_SECRET,
      redirect_uri: 'http://localhost:5173/adaline-hq',
      grant_type: 'authorization_code'
    })
  })

  if(!response.ok) {
    throw new Error(`Token exchange failed: ${ response.statusText }`)
  }

  return response.json()
}

export const getChannelStats = async (accessToken: string | null) => {
  const response = await fetch('https://www.googleapis.com/youtube/v3/channels?part=statistics,snippet&mine=true',
    {
      headers: { 'Authorization': `Bearer ${ accessToken }` }
    }
  )

  if(response.status === 401) {
    throw new Error('ACCESS_TOKEN_EXPIRED')
  }

  return response.json()
}

export const getVideoStats = async (accessToken: string | null) => {
  const endDate = new Date().toISOString().split('T')[0]
  const startDate = '2005-02-14'

  const response = await fetch(
    'https://youtubeanalytics.googleapis.com/v2/reports?' +
    'ids=channel==MINE&' +
    `startDate=${ startDate }&` +
    `endDate=${ endDate }&` +
    'metrics=views,estimatedMinutesWatched,averageViewDuration,likes&' +
    'dimensions=video&' +
    'sort=-views&' +
    'maxResults=10',
    {
      headers: { 'Authorization': `Bearer ${ accessToken }` }
    }
  )

  if(response.status === 401) {
    throw new Error('ACCESS_TOKEN_EXPIRED')
  }

  const analytics = await response.json()
  const videoIds = analytics.rows.map((row: string[]) => row[0])
  const details = await getVideoDetails(accessToken, videoIds)

  return analytics.rows.map((row: string[], i: number) => ({
    videoId: row[0],
    views: row[1],
    estimatedMinutesWatched: row[2],
    averageViewDuration: row[3],
    likes: row[4],
    title: details.items[i]?.snippet?.title,
    thumbnail: details.items[i]?.snippet?.thumbnails?.medium?.url
  }))
}

export type StatTitleType =
  | "Followers"
  | "Total Views"
  | "Total Videos"

export const statClassNameMap = new Map<StatTitleType, string>([
  ["Followers", "stat-value text-primary"],
  ["Total Views", "stat-value text-secondary"],
  ["Total Videos", "stat-value text-accent"]
])

export const statIconMap = new Map<StatTitleType, string>([
  ["Followers", followersIcon],
  ["Total Videos", videosIcon],
  ["Total Views", viewsIcon]
])

export const getRecentVideos = async (accessToken: string | null) => {
  const channelResponse = await fetch(
    'https://www.googleapis.com/youtube/v3/channels?part=contentDetails&mine=true',
    {
      headers: { 'Authorization': `Bearer ${ accessToken }` }
    }
  )

  if(channelResponse.status === 401) {
    throw new Error('ACCESS_TOKEN_EXPIRED')
  }

  const channelData = await channelResponse.json()
  const uploadsPlaylistId = channelData.items[0].contentDetails.relatedPlaylists.uploads

  const response = await fetch(
    `https://www.googleapis.com/youtube/v3/playlistItems?` +
    `part=snippet&` +
    `playlistId=${ uploadsPlaylistId }&` +
    `maxResults=5`,
    {
      headers: { 'Authorization': `Bearer ${ accessToken }` }
    }
  )

  if(response.status === 401) {
    throw new Error('ACCESS_TOKEN_EXPIRED')
  }

  return response.json()
}

const getVideoDetails = async (accessToken: string | null, videoIds: string[]) => {
  const response = await fetch(
    `https://www.googleapis.com/youtube/v3/videos?` +
    `part=snippet&` +
    `id=${ videoIds.join(',') }&` +
    `key=${ VITE_YOUTUBE_CLIENT_ID }`,
    {
      headers: { 'Authorization': `Bearer ${ accessToken }` }
    }
  )
  
  return response.json()
}