import { forwardRef } from 'react'
import { cn } from '@/lib/utils'
import { getDrivePreviewUrl } from '@/lib/utils'

interface DriveVideoPlayerProps extends React.HTMLAttributes<HTMLDivElement> {
  videoUrl: string
  title?: string
}

const DriveVideoPlayer = forwardRef<HTMLDivElement, DriveVideoPlayerProps>(
  ({ videoUrl, title = 'Product update video', className, ...props }, ref) => {
    const previewUrl = getDrivePreviewUrl(videoUrl)

    return (
      <div
        ref={ref}
        className={cn('relative w-full overflow-hidden rounded-xl', className)}
        style={{ paddingBottom: '56.25%' /* 16:9 aspect ratio */ }}
        {...props}
      >
        <iframe
          src={previewUrl}
          title={title}
          allow="autoplay"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
        />
      </div>
    )
  }
)
DriveVideoPlayer.displayName = 'DriveVideoPlayer'

export { DriveVideoPlayer }
