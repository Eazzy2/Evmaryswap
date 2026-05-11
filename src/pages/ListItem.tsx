import React, { useState, useRef, ChangeEvent } from 'react';
import { Camera, MapPin, Tag, Info, Check, AlertCircle, Trash2, Plus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '../components/ui/dropdown-menu';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { marketplaceService } from '../services/marketplaceService';

export default function ListItem() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Electronics',
    condition: 'Good',
    desiredItems: '',
    location: '',
    valueEstimate: '',
    telegramHandle: '',
    twitterHandle: ''
  });

  const categories = ['Electronics', 'Furniture', 'Fashion', 'Outdoor', 'Books', 'Services', 'Collectibles', 'Other'];
  const conditions = ['New', 'Like New', 'Good', 'Fair', 'Poor'];

  const handlePhotoUpload = () => {
    fileInputRef.current?.click();
  };

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Limit file size (e.g., 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image too large. Please select an image under 5MB.");
        return;
      }

      const imageUrl = URL.createObjectURL(file);
      setPhotos([...photos, imageUrl]);
      toast.success("Photo added successfully");
      
      // Reset input value so the same file can be selected again if removed
      e.target.value = '';
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please sign in to list an item");
      return;
    }

    setLoading(true);
    try {
      if (!photos.length) {
        toast.error("Please add at least one photo");
        setLoading(false);
        return;
      }

      await marketplaceService.createListing({
        ...formData,
        photos,
        ownerId: user.uid,
        ownerName: user.displayName,
        ownerAvatar: user.photoURL,
        valueEstimate: formData.valueEstimate ? Number(formData.valueEstimate) : null
      });

      setLoading(false);
      toast.success("Listing created! You're ready to trade.");
      navigate('/explore');
    } catch (error) {
      console.error(error);
      setLoading(false);
      toast.error("Failed to create listing. Please try again.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">Create a New Listing</h1>
        <p className="text-muted-foreground">Describe what you have and what you're looking for in return.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Photo Upload Section */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Camera className="h-5 w-5 text-primary" /> Photos
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
            {photos.map((photo, i) => (
              <div key={i} className="relative aspect-square rounded-2xl overflow-hidden group border-2 border-primary/20">
                <img src={photo} className="object-cover w-full h-full" alt="Listing" />
                <button 
                  type="button"
                  onClick={() => removePhoto(i)}
                  className="absolute top-2 right-2 p-1.5 bg-destructive text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
            {photos.length < 5 && (
              <>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={onFileChange} 
                  accept="image/*" 
                  className="hidden" 
                />
                <button
                  type="button"
                  onClick={handlePhotoUpload}
                  className="aspect-square rounded-2xl border-2 border-dashed border-stone-200 flex flex-col items-center justify-center gap-2 text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all"
                >
                  <Plus className="h-8 w-8" />
                  <span className="text-xs font-medium">Add Photo</span>
                </button>
              </>
            )}
          </div>
          <p className="text-xs text-muted-foreground">Add up to 5 high-quality photos. First image is your cover.</p>
        </section>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Main Details */}
          <div className="space-y-6">
             <div className="space-y-2">
              <label className="text-sm font-semibold">Title</label>
              <Input 
                placeholder="What are you trading?" 
                className="h-12 rounded-xl"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Category</label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full h-12 justify-between rounded-xl">
                    {formData.category} <Tag className="h-4 w-4 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)]">
                  {categories.map(cat => (
                    <DropdownMenuItem key={cat} onClick={() => setFormData({...formData, category: cat})}>
                      {cat}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Condition</label>
              <div className="flex flex-wrap gap-2">
                {conditions.map(cond => (
                  <Badge 
                    key={cond} 
                    variant={formData.condition === cond ? "default" : "outline"}
                    className="cursor-pointer px-4 py-1.5 rounded-full text-xs"
                    onClick={() => setFormData({...formData, condition: cond})}
                  >
                    {cond}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="e.g. Brooklyn, NY" 
                  className="pl-10 h-12 rounded-xl"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  required
                />
              </div>
            </div>
          </div>

          {/* Barter Specifics */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center justify-between">
                <span>Description</span>
                <span className="text-[10px] text-muted-foreground uppercase">Detailed info helps matches</span>
              </label>
              <Textarea 
                placeholder="Details about the item, specs, age, etc." 
                className="min-h-[150px] rounded-xl"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-primary flex items-center gap-2">
                <Handshake className="h-4 w-4" /> What I Want (Desired Items)
              </label>
              <Input 
                placeholder="e.g. Records, Tech gear, or Gardening services" 
                className="h-12 rounded-xl border-primary/20 focus-visible:ring-primary/20"
                value={formData.desiredItems}
                onChange={(e) => setFormData({...formData, desiredItems: e.target.value})}
                required
              />
              <p className="text-[10px] text-muted-foreground italic">Try to be specific to get better offers.</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Value Estimate (Optional)</label>
              <Input 
                type="number" 
                placeholder="Reference value in $" 
                className="h-12 rounded-xl"
                value={formData.valueEstimate}
                onChange={(e) => setFormData({...formData, valueEstimate: e.target.value})}
              />
              <p className="text-[10px] text-muted-foreground">Used only as a reference for fair trading. No money is exchanged.</p>
            </div>

            <div className="pt-4 space-y-6">
               <h3 className="text-lg font-semibold flex items-center gap-2 border-t pt-6">
                Contact Information
               </h3>
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Telegram Handle</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">@</span>
                      <Input 
                        placeholder="username" 
                        className="pl-8 h-12 rounded-xl"
                        value={formData.telegramHandle}
                        onChange={(e) => setFormData({...formData, telegramHandle: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Twitter Handle</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">@</span>
                      <Input 
                        placeholder="handle" 
                        className="pl-8 h-12 rounded-xl"
                        value={formData.twitterHandle}
                        onChange={(e) => setFormData({...formData, twitterHandle: e.target.value})}
                      />
                    </div>
                  </div>
               </div>
               <p className="text-[10px] text-muted-foreground italic">Your handles will be visible to potential traders so they can reach out.</p>
            </div>
          </div>
        </div>

        <Card className="bg-stone-50 border-stone-200 rounded-2xl">
          <CardContent className="p-6 flex gap-4 items-start">
            <AlertCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-sm text-stone-600 leading-relaxed">
              <strong>KindTrade Policy:</strong> We are a barter-only platform. Requesting cash or selling items for money is prohibited and will result in account suspension. Keep it kind, keep it barter.
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4 pt-8">
          <Button type="button" variant="ghost" onClick={() => navigate(-1)} className="rounded-full px-8">
            Cancel
          </Button>
          <Button type="submit" disabled={loading} className="rounded-full px-12 h-14 text-lg">
            {loading ? "Listing..." : "Post Listing"}
          </Button>
        </div>
      </form>
    </div>
  );
}

function Handshake(props: any) {
  return <Users {...props} />
}

function Users(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
