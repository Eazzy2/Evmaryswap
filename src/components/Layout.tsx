import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Search, PlusCircle, MessageSquare, User, Menu, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../context/AuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, signInWithGoogle, signOut } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-primary/10 glass bg-white/80">
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
          <div className="flex items-center gap-12">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-primary h-6 w-6 rounded-sm shadow-[0_0_15px_rgba(139,92,246,0.3)] group-hover:scale-110 transition-transform"></div>
              <span className="text-xl font-extrabold tracking-tighter text-foreground uppercase italic">Swapper</span>
            </Link>
            <nav className="hidden md:flex items-center gap-8 text-[12px] font-bold uppercase tracking-widest">
              <NavLink to="/explore" className={({ isActive }) => isActive ? "text-primary" : "text-muted-foreground hover:text-primary transition-colors"}>
                Marketplace
              </NavLink>
              <NavLink to="/categories" className={({ isActive }) => isActive ? "text-primary" : "text-muted-foreground hover:text-primary transition-colors"}>
                Categories
              </NavLink>
              <NavLink to="/how-it-works" className={({ isActive }) => isActive ? "text-primary" : "text-muted-foreground hover:text-primary transition-colors"}>
                How it Works
              </NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                className="pl-10 pr-4 h-10 w-48 lg:w-64 rounded-xl border border-primary/10 bg-muted/50 hover:bg-white transition-all outline-none focus:ring-2 focus:ring-primary/20 text-xs font-medium text-foreground"
                placeholder="Search inventory..."
              />
            </div>

            {user ? (
              <div className="flex items-center gap-3">
                <Link to="/list-item" className="hidden lg:flex">
                  <Button variant="default" size="sm" className="rounded-xl gap-2 font-bold bg-primary text-white hover:bg-primary/90">
                    <PlusCircle className="h-4 w-4" />
                    List Item
                  </Button>
                </Link>
                <Link to="/messages">
                  <Button variant="ghost" size="icon" className="rounded-xl relative hover:bg-primary/10 text-primary">
                    <MessageSquare className="h-5 w-5" />
                    <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-primary rounded-full shadow-[0_0_10px_rgba(139,92,246,0.5)] border-2 border-white"></span>
                  </Button>
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-xl hover:bg-primary/10">
                      <Avatar className="h-9 w-9 border border-primary/20">
                        <AvatarImage src={user.photoURL || undefined} alt={user.displayName || "User"} />
                        <AvatarFallback className="bg-primary/10 text-primary font-bold">{user.displayName?.charAt(0) || "U"}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 glass border-primary/10" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal p-4">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-bold leading-none">{user.displayName}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-primary/10" />
                    <DropdownMenuItem asChild className="hover:bg-primary/10 focus:bg-primary/10 cursor-pointer">
                      <Link to="/profile">Profile</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="hover:bg-primary/10 focus:bg-primary/10 cursor-pointer">
                      <Link to="/my-listings">My Listings</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-primary/10" />
                    <DropdownMenuItem onClick={() => signOut()} className="text-destructive focus:text-destructive hover:bg-destructive/10 cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <Button onClick={() => signInWithGoogle()} className="rounded-xl px-8 h-12 font-bold bg-primary text-white hover:bg-primary/90 shadow-xl shadow-primary/20 border-none transition-all hover:scale-105 active:scale-95">
                Sign In
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-muted bg-muted/30 py-20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="bg-primary h-5 w-5 rounded-sm shadow-[0_0_10px_rgba(139,92,246,0.2)]"></div>
              <span className="text-lg font-extrabold tracking-tighter text-foreground uppercase italic">Swapper</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The world's first decentralized marketplace for direct value exchange. Trade what you have for what you need.
            </p>
          </div>
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[2px] text-primary mb-6">Marketplace</h4>
            <ul className="space-y-3 text-[13px] font-medium text-muted-foreground">
              <li><Link to="/explore" className="hover:text-primary transition-colors">Browse Items</Link></li>
              <li><Link to="/categories" className="hover:text-primary transition-colors">Categories</Link></li>
              <li><Link to="/map" className="hover:text-primary transition-colors">Live Map</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[2px] text-primary mb-6">Community</h4>
            <ul className="space-y-3 text-[13px] font-medium text-muted-foreground">
              <li><Link to="/success-stories" className="hover:text-primary transition-colors">Success Stories</Link></li>
              <li><Link to="/guidelines" className="hover:text-primary transition-colors">Trust & Safety</Link></li>
              <li><Link to="/support" className="hover:text-primary transition-colors">Support Center</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[2px] text-primary mb-6">Legal</h4>
            <ul className="space-y-3 text-[13px] font-medium text-muted-foreground">
              <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-20 pt-8 border-t border-muted flex flex-col sm:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          <p>© 2026 Swapper Technologies. Non-currency based since inception.</p>
          <div className="flex gap-8">
            <Link to="/twitter" className="hover:text-primary transition-colors">Twitter</Link>
            <Link to="/instagram" className="hover:text-primary transition-colors">Instagram</Link>
            <Link to="/github" className="hover:text-primary transition-colors">GitHub</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
