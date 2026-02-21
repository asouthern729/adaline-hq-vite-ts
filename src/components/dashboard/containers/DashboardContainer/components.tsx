import { statClassNameMap, statIconMap } from "./utils"

// Types
import { ChannelStatsInterface, RecentVideoInterface } from './hooks'

export const ChannelStatsGrid = ({ stats }: { stats: ChannelStatsInterface | undefined }) => {
  if(!stats) return null

  return (
    <div className="flex flex-wrap gap-4 w-full">
      <Stat 
        title={'Followers'}
        value={stats.subscriberCount}
        iconSrc={statIconMap.get('Followers')!} />
      <Stat 
        title={'Total Videos'}
        value={stats.videoCount}
        iconSrc={statIconMap.get('Total Videos')!} />
      <Stat 
        title={'Total Views'}
        value={stats.viewCount}
        iconSrc={statIconMap.get('Total Views')!} />
    </div>
  )
}

export const RecentVideosGrid = ({ videos }: { videos: RecentVideoInterface[] | undefined }) => {
  if(!videos) return null

  return (
    <div className="space-y-4 w-full">
      <h1 className="font-walter-turncoat font-bold text-3xl indent-10">Recent Uploads</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 w-full">
        {videos.map(video => (
          <a
            key={video.snippet.resourceId.videoId}
            href={`https://www.youtube.com/watch?v=${video.snippet.resourceId.videoId}`}
            target="_blank"
            className="card bg-base-100 shadow-lg overflow-hidden hover:scale-105 transition-transform"
          >
            <figure className="aspect-video">
              <img
                src={video.snippet.thumbnails.medium.url}
                alt={video.snippet.title}
                className="w-full h-full object-cover"
              />
            </figure>
            <div className="card-body p-3">
              <h2 className="card-title text-sm line-clamp-2">{video.snippet.title}</h2>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

type StatProps = { title: 'Followers' | 'Total Views' | 'Total Videos', value: string, iconSrc: string }

const Stat = (props: StatProps) => {
  const className = statClassNameMap.get(props.title)!

  return (
    <div className="flex-1 stat bg-base-100 rounded-box shadow-lg min-w-xs">
      <div className="stat-figure">
        <img src={props.iconSrc} alt={props.title} className="w-18 h-18" />
      </div>
      <div className="stat-title text-xl font-coming-soon">{props.title}</div>
      <div className={className}>{props.value}</div>
    </div>
  )
}