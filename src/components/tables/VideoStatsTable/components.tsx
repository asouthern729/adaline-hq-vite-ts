import { useHandleTableRow } from './hooks'

// Types
import { VideoStatsInterface } from "@/components/dashboard/containers/DashboardContainer/hooks"

export const Table = ({ videos }: { videos: VideoStatsInterface[] }) => {

  return (
    <div className="overflow-x-auto w-full shadow-xl rounded-box">
      <table className="table bg-base-300">
        <thead>
          <tr className="font-coming-soon text-primary-content text-lg p-2">
            <th></th>
            <th>Title</th>
            <th>Views</th>
            <th>Watch Time (min)</th>
            <th>Avg Duration (s)</th>
            <th>Likes</th>
          </tr>
        </thead>
        <TableBody videos={videos} />
      </table>
    </div>
  )
}

const TableBody = ({ videos }: { videos: VideoStatsInterface[] }) => {

  return (
    <tbody className="bg-base-100">
      {videos.map(video => (
        <TableRow 
          key={video.videoId}
          video={video} />
      ))}
    </tbody>
  )
}

const TableRow = ({ video }: { video: VideoStatsInterface }) => {
  const tableRowProps = useHandleTableRow(video.videoId)

  return (
    <tr { ...tableRowProps }>
      <td>
        <img src={video.thumbnail} alt={video.title} className="w-24 rounded" />
      </td>
      <td>{video.title}</td>
      <td className="text-center">{video.views.toLocaleString()}</td>
      <td className="text-center">{video.estimatedMinutesWatched.toLocaleString()}</td>
      <td className="text-center">{video.averageViewDuration}</td>
      <td className="text-center">{video.likes.toLocaleString()}</td>
    </tr>
  )
}