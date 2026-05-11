import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { marketplaceService } from '../services/marketplaceService';
import { 
  MapPin, 
  ShieldCheck, 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  Users, 
  Zap, 
  Star,
  Info,
  CheckCircle2,
  Package,
  MessageCircle,
  AlertTriangle,
  Send,
  Twitter
} from 'lucide-react';
import { Skeleton } from '../components/ui/skeleton';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Card, CardContent } from '../components/ui/card';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogDescription,
  DialogFooter
} from '../components/ui/dialog';
import { Checkbox } from '../components/ui/checkbox';
import { toast } from 'sonner';

// Mock Detail removed

const MY_ITEMS = [
  { id: 'm1', title: 'Smart Watch Series 6', photo: 'https://images.unsplash.com/photo-1544117518-30dd0f7a593e?q=80&w=200&auto=format&fit=crop' },
  { id: 'm2', title: 'Bose Noise Cancelling Headphones', photo: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=200&auto=format&fit=crop' }
];

export default function ItemDetail() {
  const { id } = useParams();
  const [listing, setListing] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activePhoto, setActivePhoto] = useState(0);
  const [selectedMyItems, setSelectedMyItems] = useState<string[]>([]);
  const [isOfferOpen, setIsOfferOpen] = useState(false);

  useEffect(() => {
    async function loadDetail() {
      if (!id) return;
      try {
        const data = await marketplaceService.getListingById(id);
        setListing(data);
      } catch (error) {
        console.error("Error loading listing:", error);
      } finally {
        setLoading(false);
      }
    }
    loadDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <Skeleton className="h-8 w-48 mb-8" />
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <Skeleton className="aspect-[4/3] w-full rounded-3xl" />
          </div>
          <div className="lg:col-span-5 space-y-8">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-40 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Listing not found</h2>
        <Link to="/explore">
          <Button>Back to Marketplace</Button>
        </Link>
      </div>
    );
  }

  const handleMakeOffer = () => {
    if (selectedMyItems.length === 0) {
      toast.error("Please select at least one item to offer");
      return;
    }
    toast.success(`Trade offer sent to ${listing.ownerName || 'the owner'}!`);
    setIsOfferOpen(false);
    setSelectedMyItems([]);
  };

  const photoList = listing.photos || ['https://images.unsplash.com/photo-1584824286391-3c1e33e4d8fb?q=80&w=1000&auto=format&fit=crop'];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <Link to="/explore" className="flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ChevronLeft className="h-4 w-4" /> Back to Explore
      </Link>

      <div className="grid lg:grid-cols-12 gap-12">
        {/* Photos Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-stone-100 relative group">
            <img 
              src={photoList[activePhoto]} 
              alt={listing.title}
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button 
                variant="secondary" 
                size="icon" 
                className="rounded-full shadow-lg"
                onClick={() => setActivePhoto(prev => (prev > 0 ? prev - 1 : photoList.length - 1))}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button 
                variant="secondary" 
                size="icon" 
                className="rounded-full shadow-lg"
                onClick={() => setActivePhoto(prev => (prev < photoList.length - 1 ? prev + 1 : 0))}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
          <div className="flex gap-4">
            {photoList.map((photo: string, i: number) => (
              <button 
                key={i} 
                onClick={() => setActivePhoto(i)}
                className={`w-20 aspect-square rounded-xl overflow-hidden border-2 transition-all ${activePhoto === i ? 'border-primary ring-2 ring-primary/20' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={photo} className="w-full h-full object-cover" alt={`Thumb ${i}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-none px-3 py-1 text-xs">
                {listing.category}
              </Badge>
              <Badge variant="outline" className="rounded-full px-3 py-1 text-xs">
                {listing.condition} Condition
              </Badge>
            </div>
            <h1 className="text-4xl font-bold mb-4 tracking-tight">{listing.title}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {listing.location}
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> {listing.createdAt?.toDate?.()?.toLocaleDateString() || 'Recently'}
              </div>
            </div>
          </section>

          <Card className="rounded-3xl border-stone-100 shadow-sm overflow-hidden bg-stone-50/50">
            <CardContent className="p-6 space-y-6">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2 mb-3">
                   <Zap className="h-4 w-4" /> What I Want
                </h3>
                <p className="text-lg font-medium text-stone-800 leading-snug">
                  {listing.desiredItems}
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-stone-200/50">
                <Dialog open={isOfferOpen} onOpenChange={setIsOfferOpen}>
                  <DialogTrigger asChild>
                    <Button className="flex-1 rounded-full h-14 text-lg gap-2 shadow-lg hover:shadow-primary/20 transition-all">
                      <Handshake className="h-5 w-5" /> Make Trade Offer
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md rounded-3xl">
                    <DialogHeader>
                      <DialogTitle className="text-2xl">Propose a Trade</DialogTitle>
                      <DialogDescription>
                        Select items from your collection to swap for <strong>{listing.title}</strong>.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="py-6">
                      <h4 className="text-sm font-bold uppercase tracking-wider mb-4 opacity-70">Your Public Items</h4>
                      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                        {MY_ITEMS.map(item => (
                          <div 
                            key={item.id} 
                            className={`flex items-center gap-4 p-3 rounded-2xl border-2 transition-all cursor-pointer ${selectedMyItems.includes(item.id) ? 'border-primary bg-primary/5' : 'border-stone-100 hover:border-stone-200'}`}
                            onClick={() => {
                              setSelectedMyItems(prev => prev.includes(item.id) ? prev.filter(id => id !== item.id) : [...prev, item.id]);
                            }}
                          >
                            <img src={item.photo} className="h-14 w-14 rounded-xl object-cover" alt={item.title} />
                            <div className="flex-1">
                              <p className="font-bold text-sm">{item.title}</p>
                              <Badge variant="outline" className="text-[10px]">Active Listing</Badge>
                            </div>
                            <Checkbox checked={selectedMyItems.includes(item.id)} onCheckedChange={() => {}} className="rounded-full h-5 w-5" />
                          </div>
                        ))}
                      </div>
                      <Link to="/list-item" className="text-xs text-primary font-bold mt-4 block hover:underline">
                        + Post a new item to offer
                      </Link>
                    </div>
                    <DialogFooter className="flex-col sm:flex-row gap-3">
                       <Button variant="ghost" onClick={() => setIsOfferOpen(false)} className="rounded-full">Cancel</Button>
                       <Button onClick={handleMakeOffer} className="rounded-full px-8">Confirm Offer</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                <Button variant="outline" size="icon" className="h-14 w-14 rounded-full border-stone-200">
                  <MessageCircle className="h-6 w-6" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <section className="pt-6 border-t">
            <h3 className="font-bold text-xl mb-4">Description</h3>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {listing.description}
            </p>
          </section>

          {/* Owner Info */}
          <section className="bg-stone-50 rounded-3xl p-6 border border-stone-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-14 w-14 border-2 border-primary/10">
                  <AvatarImage src={listing.ownerAvatar} />
                  <AvatarFallback>{listing.ownerName?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold flex items-center gap-1.5">
                    {listing.ownerName}
                    <ShieldCheck className="h-4 w-4 text-blue-500 fill-blue-50" />
                  </h4>
                  <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground mt-0.5">
                    <span className="flex items-center gap-1 text-orange-500"><Star className="h-3 w-3 fill-current" /> 4.9</span>
                    <span>12+ successful trades</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4 mb-6">
                {(listing.telegramHandle || listing.twitterHandle) && (
                  <div className="pt-2 border-t border-stone-200">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-3">Contact Method</p>
                    <div className="flex flex-wrap gap-3">
                      {listing.telegramHandle && (
                        <a 
                          href={`https://t.me/${listing.telegramHandle.replace('@', '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 bg-[#0088cc] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#0077b5] transition-colors"
                        >
                          <Send className="h-3 w-3" /> Telegram
                        </a>
                      )}
                      {listing.twitterHandle && (
                        <a 
                          href={`https://twitter.com/${listing.twitterHandle.replace('@', '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-stone-800 transition-colors"
                        >
                          <Twitter className="h-3 w-3" /> Twitter
                        </a>
                      )}
                    </div>
                  </div>
                )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-4 border border-stone-200/50 flex flex-col items-center text-center">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 mb-2" />
                <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Identity</span>
                <span className="text-sm font-bold">Verified</span>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-stone-200/50 flex flex-col items-center text-center">
                <Package className="h-5 w-5 text-emerald-600 mb-2" />
                <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Community</span>
                <span className="text-sm font-bold">Contributor</span>
              </div>
            </div>
          </section>
          
          <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
             <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
             <p className="text-xs text-amber-800 leading-tight">
               Always trade in public places and inspect items before finalizing. KindTrade never asks for money.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Handshake(props: any) {
  return <Users {...props} />
}
