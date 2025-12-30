import { useState } from "react";
import { MoreVertical, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface VideoCardProps {
  thumbnail: string;
  title: string;
  channelName: string;
  channelAvatar: string;
  views: string;
  uploadedAt: string;
  duration: string;
  verified?: boolean;
}

const VideoCard = ({
  thumbnail,
  title,
  channelName,
  channelAvatar,
  views,
  uploadedAt,
  duration,
  verified = false,
}: VideoCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <article
      className="group cursor-pointer video-card-hover fade-in"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-secondary">
        {!imageLoaded && (
          <div className="absolute inset-0 shimmer" />
        )}
        <img
          src={thumbnail}
          alt={title}
          className={cn(
            "w-full h-full object-cover transition-transform duration-500",
            isHovered && "scale-105",
            imageLoaded ? "opacity-100" : "opacity-0"
          )}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Duration badge */}
        <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-background/90 rounded text-xs font-medium text-foreground">
          {duration}
        </div>

        {/* Progress bar (fake) */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted">
          <div 
            className="h-full bg-primary transition-all duration-300"
            style={{ width: isHovered ? "100%" : "0%" }}
          />
        </div>
      </div>

      {/* Video info */}
      <div className="flex gap-3 mt-3">
        {/* Channel avatar */}
        <div className="flex-shrink-0">
          <div className="w-9 h-9 rounded-full overflow-hidden bg-secondary">
            <img
              src={channelAvatar}
              alt={channelName}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Text content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-medium text-foreground line-clamp-2 leading-snug">
              {title}
            </h3>
            <button 
              className={cn(
                "p-1 rounded-full hover:bg-secondary transition-opacity",
                isHovered ? "opacity-100" : "opacity-0"
              )}
            >
              <MoreVertical className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
          
          <div className="mt-1 flex items-center gap-1">
            <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {channelName}
            </span>
            {verified && (
              <CheckCircle2 className="h-3.5 w-3.5 text-muted-foreground" />
            )}
          </div>
          
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>{views} views</span>
            <span>•</span>
            <span>{uploadedAt}</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default VideoCard;
