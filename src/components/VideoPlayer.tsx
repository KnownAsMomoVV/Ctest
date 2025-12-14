import './VideoPlayer.css'

interface VideoPlayerProps {
  url: string
  title: string
}

const VideoPlayer = ({ url, title }: VideoPlayerProps) => {
  return (
    <div className="video-player">
      <div className="video-wrapper">
        <iframe
          src={url}
          title={title}
          frameBorder="0"
          allowFullScreen
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        />
      </div>
    </div>
  )
}

export default VideoPlayer
