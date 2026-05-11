import { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Grid, List as ListIcon, SlidersHorizontal, Package } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '../components/ui/card';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '../components/ui/dropdown-menu';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

// Temporary Mock Data for UI feedback removed

import { marketplaceService } from '../services/marketplaceService';
import { Skeleton } from '../components/ui/skeleton';

export default function Explore() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Electronics', 'Furniture', 'Fashion', 'Outdoor', 'Books', 'Services'];

  useEffect(() => {
    async function loadListings() {
      setLoading(true);
      try {
        const data = await marketplaceService.getListings(selectedCategory === 'All' ? undefined : selectedCategory);
        setListings(data || []);
      } catch (error) {
        console.error("Error loading listings:", error);
      } finally {
        setLoading(false);
      }
    }
    loadListings();
  }, [selectedCategory]);

  const filteredListings = listings.filter(l => 
    l.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.ownerName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-20 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <div className="tag text-[10px] uppercase tracking-[2px] text-primary font-bold mb-3">Marketplace</div>
          <h1 className="hero-title text-5xl mb-4">Discover Swaps</h1>
          <p className="text-muted-foreground text-lg max-w-xl">Curated inventory from the world's most trusted trading community.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex p-1 glass rounded-xl bg-muted/50">
            <Button 
              variant="ghost"
              size="icon" 
              onClick={() => setViewMode('grid')}
              className={`rounded-lg h-10 w-10 ${viewMode === 'grid' ? 'bg-white text-primary shadow-sm' : 'text-muted-foreground'}`}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost"
              size="icon" 
              onClick={() => setViewMode('list')}
              className={`rounded-lg h-10 w-10 ${viewMode === 'list' ? 'bg-white text-primary shadow-sm' : 'text-muted-foreground'}`}
            >
              <ListIcon className="h-4 w-4" />
            </Button>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="bg-white border-primary/10 rounded-xl gap-2 px-6 h-12 uppercase text-[11px] font-bold tracking-widest text-foreground hover:bg-muted">
                <SlidersHorizontal className="h-4 w-4 text-primary" /> Sort By
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 glass border-primary/10">
              <DropdownMenuItem className="hover:bg-primary/10 cursor-pointer">Newest First</DropdownMenuItem>
              <DropdownMenuItem className="hover:bg-primary/10 cursor-pointer">Distance: Closest</DropdownMenuItem>
              <DropdownMenuItem className="hover:bg-primary/10 cursor-pointer">Trust Score</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-72 space-y-10">
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[2px] text-primary mb-6">Categories</h3>
            <div className="space-y-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    selectedCategory === cat 
                      ? 'bg-primary text-white shadow-lg' 
                      : 'hover:bg-primary/5 text-muted-foreground hover:text-primary focus:bg-primary/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-muted">
            <h3 className="text-[11px] font-bold uppercase tracking-[2px] text-primary mb-6">Condition</h3>
            <div className="space-y-3">
              {['New', 'Like New', 'Good', 'Fair'].map(cond => (
                <label key={cond} className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input type="checkbox" className="peer appearance-none h-5 w-5 rounded-lg border border-primary/20 bg-white checked:bg-primary checked:border-primary transition-all" />
                    <CheckCircle2 className="absolute h-3 w-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground group-hover:text-primary transition-colors">{cond}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div className="pt-8 border-t border-muted">
             <h3 className="text-[11px] font-bold uppercase tracking-[2px] text-primary mb-6">Trade Location</h3>
             <div className="relative">
               <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
               <Input placeholder="City or Zip code" className="pl-12 h-12 rounded-xl bg-white border-primary/10 focus:ring-primary/20 text-xs font-bold uppercase tracking-wider" />
             </div>
          </div>
        </aside>

        {/* Listings Grid */}
        <div className="flex-1">
          <div className="relative mb-12">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search by keyword, item, or user..." 
              className="pl-14 h-16 rounded-2xl bg-white border-primary/10 text-lg focus-visible:ring-primary/20 shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
            <AnimatePresence mode='popLayout'>
              {loading ? (
                Array(6).fill(0).map((_, i) => (
                  <div key={`skeleton-${i}`} className="space-y-4">
                    <Skeleton className="aspect-[4/3] w-full rounded-[32px]" />
                    <Skeleton className="h-4 w-3/4 rounded-lg" />
                    <Skeleton className="h-4 w-1/2 rounded-lg" />
                  </div>
                ))
              ) : filteredListings.length > 0 ? (
                filteredListings.map((listing, i) => (
                  <motion.div
                    key={listing.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    layout
                  >
                    <Card className="group overflow-hidden border-primary/10 bg-white shadow-xl transition-all duration-500 rounded-[32px] hover:border-primary/30 hover:shadow-2xl h-full flex flex-col">
                      <Link to={`/listings/${listing.id}`} className="block relative aspect-[4/3] overflow-hidden">
                        <img 
                          src={listing.photos?.[0] || 'https://images.unsplash.com/photo-1584824286391-3c1e33e4d8fb?q=80&w=1000&auto=format&fit=crop'} 
                          alt={listing.title} 
                          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 opacity-90"
                        />
                        <div className="absolute top-4 left-4 flex gap-2">
                          <Badge className="bg-primary text-white font-black uppercase text-[9px] tracking-widest border-none px-3 py-1 shadow-lg">
                            {listing.category}
                          </Badge>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60"></div>
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                          <Button className="w-full bg-primary text-white hover:bg-primary/90 font-bold rounded-xl h-12 shadow-xl">
                             View Details
                          </Button>
                        </div>
                      </Link>
                      <CardHeader className="p-6 pb-2">
                        <div className="flex justify-between items-start gap-4">
                          <h3 className="font-extrabold text-xl leading-tight group-hover:text-primary transition-colors tracking-tight text-foreground line-clamp-2">{listing.title}</h3>
                          <div className="text-[9px] uppercase font-black tracking-[2px] text-muted-foreground whitespace-nowrap pt-1">{listing.condition}</div>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-2">
                          <MapPin className="h-3 w-3 text-primary" />
                          {listing.location}
                        </div>
                      </CardHeader>
                      <CardContent className="p-6 pt-0 flex-grow">
                         <div className="bg-muted/50 rounded-2xl p-4 border border-primary/5 mt-4">
                            <p className="text-[9px] uppercase font-black text-primary tracking-[2px] mb-2 flex items-center gap-1.5">
                              <Handshake className="h-3 w-3" /> Seeking:
                            </p>
                            <p className="text-xs font-bold text-foreground/90 line-clamp-2">{listing.desiredItems}</p>
                         </div>
                      </CardContent>
                      <CardFooter className="px-6 py-5 flex items-center justify-between border-t border-muted mt-auto">
                        <div className="flex items-center gap-3">
                          <div className="h-7 w-7 rounded-lg overflow-hidden border border-primary/10 bg-muted">
                            {listing.ownerAvatar ? (
                              <img src={listing.ownerAvatar} alt={listing.ownerName} className="object-cover w-full h-full" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[10px] bg-primary/10 text-primary uppercase font-bold">
                                {listing.ownerName?.charAt(0) || 'U'}
                              </div>
                            )}
                          </div>
                          <span className="text-[11px] font-bold text-muted-foreground">@{listing.ownerName?.toLowerCase().replace(/\s+/g, '_') || 'user'}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="h-1 w-1 bg-primary rounded-full animate-pulse"></span>
                          <span className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">{listing.status || 'Active'}</span>
                        </div>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-20 flex flex-col items-center justify-center text-center">
                   <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center mb-6">
                      <Package className="h-10 w-10 text-muted-foreground/40" />
                   </div>
                   <h3 className="text-xl font-bold mb-2">No swaps found</h3>
                   <p className="text-muted-foreground max-w-xs">Try adjusting your keyword or clearing filters to see more listings.</p>
                   {(searchTerm !== '' || selectedCategory !== 'All') && (
                     <Button 
                      variant="link" 
                      className="mt-4 text-primary font-bold"
                      onClick={() => {
                        setSearchTerm('');
                        setSelectedCategory('All');
                      }}
                     >
                       Clear all search filters
                     </Button>
                   )}
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

// Sub-components used
function CheckCircle2(props: any) {
  return (
    <svg 
      {...props} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function Handshake(props: any) {
  return (
    <svg 
      {...props} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
