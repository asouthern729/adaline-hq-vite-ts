// Types
import { VideoStatsInterface } from '../../dashboard/containers/DashboardContainer/hooks'

// Components
import * as Components from './components'

function VideoStatsTable({ videos }: { videos: VideoStatsInterface[] | undefined }) {
  if(!videos) return null

  return (
    <div className="space-y-4 px-10 pt-6 pb-8 bg-base-300/30 rounded-xl">
      <h1 className="font-walter-turncoat font-bold text-3xl indent-10">All Time Top 10</h1>
      <Components.Table videos={videos} />
    </div>
  )
}

export default VideoStatsTable