import { useState } from "react";
import Header from "@/components/ui/Header";
import Sidebar from "@/components/ui/Sidebar";
import VideoCard from "@/components/ui/VideoCard";
import CategoryPills from "@/components/ui/CategoryPills";
import { mockVideos } from "@/data/mockVideos";
import { cn } from "@/lib/utils";

const Index = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar isOpen={sidebarOpen} />
      
      <main
        className={cn(
          "pt-14 transition-all duration-300",
          sidebarOpen ? "ml-60" : "ml-[72px]"
        )}
      >
        {/* Category pills */}
        <div className="sticky top-14 z-20 bg-background/95 backdrop-blur-sm px-6 py-3 border-b border-border">
          <CategoryPills />
        </div>

        {/* Video grid */}
        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
            {mockVideos.map((video) => (
              <VideoCard
                key={video.id}
                thumbnail={video.thumbnail}
                title={video.title}
                channelName={video.channelName}
                channelAvatar={video.channelAvatar}
                views={video.views}
                uploadedAt={video.uploadedAt}
                duration={video.duration}
                verified={video.verified}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
