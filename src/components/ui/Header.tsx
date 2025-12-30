import { Search, Bell, Video, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-background/95 backdrop-blur-sm border-b border-border flex items-center justify-between px-4">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="text-foreground hover:bg-secondary"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-1">
          <div className="w-8 h-8 rounded-lg tech-gradient flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">TT</span>
          </div>
          <span className="text-lg font-semibold text-foreground hidden sm:block">
            Tech<span className="text-primary">Tube</span>
          </span>
        </div>
      </div>

      {/* Center section - Search */}
      <div className="flex-1 max-w-2xl mx-4 hidden md:flex">
        <div className="flex w-full">
          <div className="relative flex-1">
            <Input
              type="text"
              placeholder="Search"
              className="w-full rounded-r-none bg-secondary border-border focus:border-primary focus-visible:ring-0 focus-visible:ring-offset-0 pr-4 pl-4 h-10"
            />
          </div>
          <Button
            variant="secondary"
            className="rounded-l-none border border-l-0 border-border px-6 hover:bg-muted"
          >
            <Search className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="text-foreground hover:bg-secondary md:hidden"
        >
          <Search className="h-5 w-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-foreground hover:bg-secondary hidden sm:flex"
        >
          <Video className="h-5 w-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-foreground hover:bg-secondary hidden sm:flex"
        >
          <Bell className="h-5 w-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="ml-2 text-foreground hover:bg-secondary"
        >
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <User className="h-4 w-4 text-primary-foreground" />
          </div>
        </Button>
      </div>
    </header>
  );
};

export default Header;
