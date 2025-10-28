import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ShoppingCart, User, BookOpen } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

export const Header = () => {
  const location = useLocation();
  const { totalItems } = useCart();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <header className="border-b border-border bg-background sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-2">
            <BookOpen className="h-8 w-8 text-primary" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-primary">BookHaven</span>
              <span className="text-xs text-muted-foreground">Your Online Bookshop</span>
            </div>
          </Link>
          
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <Input 
                type="search" 
                placeholder="Search by title, author, keyword or ISBN" 
                className="pr-10"
              />
              <Button 
                size="sm" 
                className="absolute right-0 top-0 h-full"
                variant="ghost"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/auth">
                <User className="h-4 w-4 mr-2" />
                Login
              </Link>
            </Button>
            <Button variant="outline" size="sm" className="relative" asChild>
              <Link to="/cart">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>
            </Button>
          </div>
        </div>
        
        <nav className="flex items-center gap-1 pb-2 overflow-x-auto">
          <Button 
            variant={isActive("/") ? "default" : "ghost"} 
            size="sm" 
            asChild
          >
            <Link to="/">Home</Link>
          </Button>
          <Button 
            variant={isActive("/shop") ? "default" : "ghost"} 
            size="sm" 
            asChild
          >
            <Link to="/shop">Shop</Link>
          </Button>
          <Button 
            variant={isActive("/features") ? "default" : "ghost"} 
            size="sm" 
            asChild
          >
            <Link to="/features">Features</Link>
          </Button>
          <Button 
            variant={isActive("/new-releases") ? "default" : "ghost"} 
            size="sm" 
            asChild
          >
            <Link to="/new-releases">New Releases</Link>
          </Button>
          <Button 
            variant={isActive("/special-offers") ? "default" : "ghost"} 
            size="sm" 
            asChild
          >
            <Link to="/special-offers">Special Offers</Link>
          </Button>
          <Button 
            variant={isActive("/about") ? "default" : "ghost"} 
            size="sm" 
            asChild
          >
            <Link to="/about">About Us</Link>
          </Button>
          <Button 
            variant={isActive("/dashboard") ? "default" : "ghost"} 
            size="sm" 
            asChild
          >
            <Link to="/dashboard">Dashboard</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
};
