import { Button } from "@/components/ui/button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface HeaderProps {
  onCategoryFilter?: (category: string | null) => void;
}

const navItems = [
  { label: "All", category: null },
  { label: "Finance", category: "FINANCE" },
  { label: "Tech", category: "TECH" },
  { label: "Career", category: "CAREER" },
  { label: "Regulations", category: "REGULATIONS" },
  { label: "Skills", category: "SKILLS" },
];

const Header = ({ onCategoryFilter }: HeaderProps) => {
  const [open, setOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const handleCategoryClick = (category: string | null) => {
    setActiveCategory(category);
    if (onCategoryFilter) {
      onCategoryFilter(category);
    }
    // Navigate to home if not already there
    if (location.pathname !== '/' && !location.pathname.startsWith('/blogs')) {
      navigate('/');
    }
    setOpen(false);
  };

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">CA</span>
            </div>
            <span className="font-semibold text-foreground">CA MONK</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.label}
                variant={activeCategory === item.category ? "default" : "ghost"}
                size="sm"
                onClick={() => handleCategoryClick(item.category)}
                className="text-sm"
              >
                {item.label}
              </Button>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            
            {/* Mobile Menu */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px]">
                <nav className="flex flex-col gap-2 mt-8">
                  {navItems.map((item) => (
                    <Button
                      key={item.label}
                      variant={activeCategory === item.category ? "default" : "ghost"}
                      onClick={() => handleCategoryClick(item.category)}
                      className="justify-start"
                    >
                      {item.label}
                    </Button>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            {/* Profile Button - Desktop only */}
            <Button size="sm" className="hidden md:flex">
              Profile
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
