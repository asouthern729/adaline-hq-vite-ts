import { useHandleYouTubeCallback, useGetYouTubeData, useSetHeaderIcon } from './hooks.ts'

// Components
import * as Components from "./components.tsx"
import VideoStatsTable from '@/components/tables/VideoStatsTable/index.tsx'

function DashboardContainer() {
  useHandleYouTubeCallback()
  const data = useGetYouTubeData()
  useSetHeaderIcon(data?.headerIconSrc)

  return (
    <div className="flex flex-col gap-10 my-10 mx-auto items-center max-w-6xl">
      <Components.ChannelStatsGrid stats={data?.channelStats} />
      <Components.RecentVideosGrid videos={data?.recentVideos} />
      <VideoStatsTable videos={data?.videoStats} />
    </div>
  )
}

export default DashboardContainer
