import { 
    Home, 
    Compass, 
    PlaySquare, 
    Clock, 
    ThumbsUp, 
    Flame,
    Music2,
    Gamepad2,
    Newspaper,
    Trophy,
    Lightbulb,
    Settings,
    HelpCircle,
    MessageSquare
  } from "lucide-react";
  import { cn } from "@/lib/utils";
  
  interface SidebarProps {
    isOpen: boolean;
  }
  
  interface NavItem {
    icon: React.ElementType;
    label: string;
    active?: boolean;
  }
  
  const mainNavItems: NavItem[] = [
    { icon: Home, label: "Home", active: true },
    { icon: Compass, label: "Explore" },
    { icon: PlaySquare, label: "Subscriptions" },
  ];
  
  const libraryItems: NavItem[] = [
    { icon: Clock, label: "History" },
    { icon: PlaySquare, label: "Your videos" },
    { icon: ThumbsUp, label: "Liked videos" },
  ];
  
  const exploreItems: NavItem[] = [
    { icon: Flame, label: "Trending" },
    { icon: Music2, label: "Music" },
    { icon: Gamepad2, label: "Gaming" },
    { icon: Newspaper, label: "News" },
    { icon: Trophy, label: "Sports" },
    { icon: Lightbulb, label: "Learning" },
  ];
  
  const moreItems: NavItem[] = [
    { icon: Settings, label: "Settings" },
    { icon: HelpCircle, label: "Help" },
    { icon: MessageSquare, label: "Feedback" },
  ];
  
  const NavSection = ({ 
    items, 
    title, 
    isOpen 
  }: { 
    items: NavItem[]; 
    title?: string; 
    isOpen: boolean;
  }) => (
    <div className="py-3">
      {title && isOpen && (
        <h3 className="px-6 mb-2 text-sm font-medium text-muted-foreground">
          {title}
        </h3>
      )}
      <div className="space-y-1 px-2">
        {items.map((item) => (
          <button
            key={item.label}
            className={cn(
              "w-full flex items-center gap-4 px-4 py-2.5 rounded-lg transition-all duration-200",
              "hover:bg-secondary group",
              item.active && "bg-secondary text-primary"
            )}
          >
            <item.icon 
              className={cn(
                "h-5 w-5 flex-shrink-0",
                item.active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
              )} 
            />
            {isOpen && (
              <span 
                className={cn(
                  "text-sm font-medium truncate",
                  item.active ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                )}
              >
                {item.label}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
  
  const Sidebar = ({ isOpen }: SidebarProps) => {
    return (
      <aside
        className={cn(
          "fixed left-0 top-14 bottom-0 z-40 bg-background border-r border-border transition-all duration-300 overflow-y-auto scrollbar-hide",
          isOpen ? "w-60" : "w-[72px]"
        )}
      >
        <nav className="py-2">
          <NavSection items={mainNavItems} isOpen={isOpen} />
          
          {isOpen && <div className="mx-4 border-t border-border" />}
          
          <NavSection items={libraryItems} title="Library" isOpen={isOpen} />
          
          {isOpen && <div className="mx-4 border-t border-border" />}
          
          <NavSection items={exploreItems} title="Explore" isOpen={isOpen} />
          
          {isOpen && <div className="mx-4 border-t border-border" />}
          
          <NavSection items={moreItems} isOpen={isOpen} />
        </nav>
        
        {isOpen && (
          <div className="px-6 py-4 border-t border-border">
            <p className="text-xs text-muted-foreground leading-relaxed">
              © 2024 TechTube
              <br />
              Built with passion for tech
            </p>
          </div>
        )}
      </aside>
    );
  };
  
  export default Sidebar;
  