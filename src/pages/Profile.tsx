import { useState } from 'react';
import { 
  User as UserIcon, 
  Settings, 
  Package, 
  History, 
  ShieldCheck, 
  Star, 
  MapPin, 
  Calendar,
  ExternalLink,
  Edit,
  CheckCircle2
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const MOCK_MY_LISTINGS = [
  {
    id: 'm1',
    title: 'Smart Watch Series 6',
    status: 'active',
    photo: 'https://images.unsplash.com/photo-1544117518-30dd0f7a593e?q=80&w=200&auto=format&fit=crop',
    createdAt: '3 days ago'
  },
  {
    id: 'm2',
    title: 'Bose Noise Cancelling Headphones',
    status: 'active',
    photo: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=200&auto=format&fit=crop',
    createdAt: '1 week ago'
  }
];

const MOCK_HISTORY = [
  { id: 'h1', item: 'Electric Guitar', swappedFor: 'Vintage Amp', date: 'Oct 2023', partner: 'Marcus G.' },
  { id: 'h2', item: '4K Monitor', swappedFor: 'iPad Mini', date: 'Aug 2023', partner: 'Elena S.' }
];

export default function Profile() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('listings');

  if (!user) {
    return (
      <div className="container py-32 text-center">
        <h2 className="text-2xl font-bold mb-4">Please sign in to view your profile</h2>
        <Button onClick={() => {}} className="rounded-full">Sign In with Google</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Profile Info Card */}
        <aside className="lg:col-span-1 space-y-6">
          <Card className="rounded-3xl border-stone-100 shadow-sm overflow-hidden sticky top-24">
            <div className="h-24 bg-emerald-700 w-full"></div>
            <CardContent className="p-6 pt-0 -mt-12 text-center px-8">
              <Avatar className="h-24 w-24 border-4 border-white mx-auto shadow-xl">
                <AvatarImage src={user.photoURL || undefined} />
                <AvatarFallback>{user.displayName?.charAt(0)}</AvatarFallback>
              </Avatar>
              
              <div className="mt-4">
                <h2 className="text-2xl font-bold flex items-center justify-center gap-1.5">
                  {user.displayName}
                  <ShieldCheck className="h-5 w-5 text-blue-500 fill-blue-50" />
                </h2>
                <p className="text-sm text-muted-foreground mt-1">{user.email}</p>
                <div className="flex items-center justify-center gap-4 mt-6">
                  <div className="text-center">
                    <p className="text-sm font-bold">12</p>
                    <p className="text-[10px] uppercase text-muted-foreground font-semibold tracking-wider">Trades</p>
                  </div>
                  <div className="h-8 w-px bg-stone-200"></div>
                  <div className="text-center">
                    <p className="text-sm font-bold flex items-center justify-center gap-1">
                      4.9 <Star className="h-3 w-3 fill-orange-400 text-orange-400" />
                    </p>
                    <p className="text-[10px] uppercase text-muted-foreground font-semibold tracking-wider">Rating</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <Button variant="outline" className="w-full rounded-full gap-2 border-stone-200">
                  <Edit className="h-4 w-4" /> Edit Profile
                </Button>
                <Button variant="outline" className="w-full rounded-full gap-2 border-stone-200">
                  <Settings className="h-4 w-4" /> Account Settings
                </Button>
              </div>

              <div className="mt-8 pt-8 border-t space-y-4 text-left">
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="h-4 w-4 text-stone-400" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 text-stone-400" />
                  <span>Joined Jan 2024</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-emerald-100 bg-emerald-50/30">
            <CardContent className="p-6">
              <h3 className="text-sm font-bold text-emerald-800 uppercase tracking-widest flex items-center gap-2 mb-4">
                <CheckCircle2 className="h-4 w-4" /> Verification
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-emerald-700">Phone Verified</span>
                  <Badge className="bg-emerald-600 h-5 px-2">Level 1</Badge>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-emerald-700">Identity Confirmed</span>
                  <Badge className="bg-emerald-600 h-5 px-2">Level 2</Badge>
                </div>
                <p className="text-[10px] text-emerald-600/70 italic mt-2">Verified users get 4x more trade matches.</p>
              </div>
            </CardContent>
          </Card>
        </aside>

        {/* Content Tabs Area */}
        <div className="lg:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full bg-stone-100 rounded-full h-14 p-1.5 mb-8">
              <TabsTrigger value="listings" className="flex-1 rounded-full text-sm font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">
                 My Listings ({MOCK_MY_LISTINGS.length})
              </TabsTrigger>
              <TabsTrigger value="offers" className="flex-1 rounded-full text-sm font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">
                 Trade Offers (2)
              </TabsTrigger>
              <TabsTrigger value="history" className="flex-1 rounded-full text-sm font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">
                 Trade History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="listings" className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">Active Listings</h3>
                <Link to="/list-item">
                  <Button variant="link" className="text-primary font-bold">Add New <ExternalLink className="ml-1.5 h-3 w-3" /></Button>
                </Link>
              </div>
              
              <div className="grid gap-4">
                {MOCK_MY_LISTINGS.map(listing => (
                  <Card key={listing.id} className="rounded-2xl border-stone-100 overflow-hidden hover:shadow-md transition-all">
                    <div className="flex items-center p-4 gap-4">
                      <img src={listing.photo} className="h-20 w-20 rounded-xl object-cover" />
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-lg">{listing.title}</h4>
                          <Badge className="bg-emerald-50 text-emerald-700 tracking-wider text-[10px] uppercase font-bold">{listing.status}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">Posted {listing.createdAt}</p>
                        <div className="flex gap-4 mt-3">
                           <Button variant="ghost" size="sm" className="h-8 px-3 text-xs rounded-full">Edit</Button>
                           <Button variant="ghost" size="sm" className="h-8 px-3 text-xs rounded-full text-destructive">Delete</Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="offers">
              <div className="text-center py-20 bg-stone-50 rounded-3xl border-2 border-dashed border-stone-200">
                <Package className="h-12 w-12 text-stone-300 mx-auto mb-4" />
                <h3 className="font-bold text-lg">No active trade offers</h3>
                <p className="text-muted-foreground text-sm max-w-xs mx-auto mt-2">When someone wants to swap with your items, you'll see requests here.</p>
                <Button variant="outline" className="mt-6 rounded-full" onClick={() => setActiveTab('listings')}>Go to Explore</Button>
              </div>
            </TabsContent>

            <TabsContent value="history" className="space-y-4">
               {MOCK_HISTORY.map(trade => (
                 <Card key={trade.id} className="rounded-2xl border-stone-100 overflow-hidden">
                    <CardContent className="p-5">
                       <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                             <div className="bg-emerald-50 text-emerald-600 p-2 rounded-full">
                                <History className="h-5 w-5" />
                             </div>
                             <div>
                                <h4 className="font-bold">{trade.item} ↔ {trade.swappedFor}</h4>
                                <p className="text-xs text-muted-foreground">Swapped with {trade.partner} on {trade.date}</p>
                             </div>
                          </div>
                          <Badge variant="outline" className="border-emerald-200 text-emerald-700 bg-emerald-50/50">Successful Trade</Badge>
                       </div>
                    </CardContent>
                 </Card>
               ))}
               <div className="pt-4 text-center">
                  <p className="text-xs text-muted-foreground flex items-center justify-center gap-2">
                    <CheckCircle2 className="h-3 w-3" /> All trades are verified and recorded for community safety.
                  </p>
               </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
