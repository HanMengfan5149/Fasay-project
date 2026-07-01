import { useState, useEffect, useRef, createContext, useContext } from "react";
import {
  Home, Leaf, BookOpen, Users, MapPin, Phone, Mail, Facebook,
  MessageCircle, Star, ChevronLeft, ChevronRight, Menu, X,
  Heart, Globe, Sunrise, ArrowRight, Send, Package, Handshake,
  Camera, Upload, UserCircle2, Clock, Calendar, ChevronDown,
  ImageIcon, ArrowLeft, Waves, TreePine, Coffee, Lock, Wifi,
  ShowerHead, Wind, AirVent, Pencil, BedDouble, DoorOpen,
  Lightbulb, ShoppingBasket, Flame, UtensilsCrossed, NotebookText,
  Landmark, Fish, Bug, MountainSnow, Tent, GraduationCap,
  School, Gift, HandHeart
} from "lucide-react";

// ─── Page navigation context ──────────────────────────────────────────────────
type PageState =
  | { type: "tour";    id: string }
  | { type: "room";    id: string }
  | { type: "profile"; id: string }
  | null;
const NavCtx = createContext<{ push: (p: PageState) => void }>({ push: () => {} });
const useNav = () => useContext(NavCtx);

// ─── Hooks ────────────────────────────────────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    obs.observe(el); return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}
function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} className={className} style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(28px)", transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms` }}>
      {children}
    </div>
  );
}
function useSwipe(onLeft: () => void, onRight: () => void) {
  const startX = useRef<number | null>(null);
  return {
    onTouchStart: (e: React.TouchEvent) => { startX.current = e.touches[0].clientX; },
    onTouchEnd:   (e: React.TouchEvent) => {
      if (startX.current === null) return;
      const diff = startX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) diff > 0 ? onLeft() : onRight();
      startX.current = null;
    },
  };
}
function smoothTo(href: string) { document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }); }

// ─── DATA ─────────────────────────────────────────────────────────────────────
const TOUR_DATA = {
  "village-walk": {
    name: "Village Walk",
    tag: "Most Popular",
    duration: "3 hours · Morning",
    price: "$12",
    heroImg: "1768014246982-b6b35a5620b1",
    tagline: "Walk where the day begins — through rice paddies, woodsmoke, and real morning life.",
    about: "The Village Walk takes you off the tourist map and into the daily rhythm of Ban Pha Nom. Start at dawn when monks carry alms baskets, wander past fragrant rice paddies, and share tea with a local farmer family. Chai leads every walk personally and translates conversations so nothing is lost.",
    highlights: [
      { IconEl: Sunrise,       title: "Alms-giving Ceremony", desc: "Witness the sunrise merit-making ritual practiced for centuries." },
      { IconEl: Leaf,          title: "Rice Paddy Walk",       desc: "Stroll through emerald fields and learn how sticky rice is grown." },
      { IconEl: Coffee,        title: "Farmer Homestay Tea",   desc: "Sit with a local family, share tea, and swap stories." },
      { IconEl: Landmark,      title: "Village Temple",        desc: "Visit a small neighbourhood temple and learn about daily devotion." },
    ],
    gallery: ["1631942407365-5a817accd2b9","1573560093607-b3bad09c19ae","1594708764147-9739e5dcd385","1728134603188-87b6f01fa8fb","1603346964905-4850b8619d7d","1684918170494-1901a281a56d"],
    includes: ["English-speaking local guide","Village temple entry","Morning tea with local family","Small group (max 8 people)"],
    note: "Departs at 6:30 AM from Fasay Garden. Comfortable walking shoes recommended.",
  },
  "kuang-si-tour": {
    name: "Kuang Si Area Tour",
    tag: "Must-Do",
    duration: "Full day",
    price: "$20",
    heroImg: "1693039880389-62840065382c",
    tagline: "Turquoise cascades, hidden jungle pools, and the untouched heart of Luang Prabang's wilderness.",
    about: "Kuang Si is the crown jewel of Luang Prabang — but most tourists only see the main falls. Our full-day tour takes you deep into the waterfall system to hidden tiers, lets you swim in glacial-blue pools, and visits the Tat Kuang Si Bear Rescue Centre and butterfly park on the way back.",
    highlights: [
      { IconEl: Waves,       title: "Main Waterfall",        desc: "Three-tiered cascades dropping 50 metres into turquoise pools." },
      { IconEl: MountainSnow, title: "Hidden Swimming Pools", desc: "Secluded lower tiers where few tourists venture — perfect for a swim." },
      { IconEl: TreePine,    title: "Bear Rescue Centre",    desc: "Visit rescued sun bears at the Tat Kuang Si sanctuary." },
      { IconEl: Bug,         title: "Butterfly Park",        desc: "A living garden of tropical butterflies near the falls entrance." },
    ],
    gallery: ["1605126068617-2c7aba682230","1712455498779-2a82e9d4b41a","1593994603100-9cd7cb22aaf1","1684918176089-434f1f665b34","1693039880389-62840065382c","1765421529451-7898ab610b92"],
    includes: ["Round-trip tuk-tuk transport","Waterfall entrance fee","Bear centre & butterfly park","Packed lunch from Fasay kitchen","Swimwear & towel provided"],
    note: "Departs at 8:00 AM. Bring sunscreen and insect repellent. Suitable for all fitness levels.",
  },
  "local-lifestyle": {
    name: "Local Lifestyle Experience",
    tag: "Unique",
    duration: "4 hours · Flexible",
    price: "$15",
    heroImg: "1751809999755-14907e93e17f",
    tagline: "Cook, laugh, eat — and leave with a recipe, a full stomach, and a new family.",
    about: "The most intimate experience at Fasay Garden. A local host family invites you into their kitchen to learn how to prepare authentic Lao dishes from scratch. Visit the morning market together to choose fresh ingredients, cook over a charcoal stove, and sit down to share the meal you made — all in a real family home.",
    highlights: [
      { IconEl: ShoppingBasket,   title: "Morning Market Visit",    desc: "Choose your ingredients alongside locals — herbs, chillies, sticky rice." },
      { IconEl: Flame,            title: "Charcoal Kitchen Cooking", desc: "Learn laap, tam mak hoong, and or lam over a traditional stove." },
      { IconEl: UtensilsCrossed,  title: "Family Lunch Together",   desc: "Eat the meal you prepared with the host family at their table." },
      { IconEl: NotebookText,     title: "Recipe Card Takeaway",    desc: "Leave with hand-written recipe cards in English and Lao." },
    ],
    gallery: ["1686766149379-f986ce272232","1550967977-2ab262149a5f","1716801574215-7454fb71a471","1751809999755-14907e93e17f","1684918169953-088fe974b398","1770463784922-0cc24ed4b01d"],
    includes: ["Market shopping with host family","Cooking lesson (3–4 dishes)","Full lunch","Recipe cards to take home","Vegetarian-friendly on request"],
    note: "Sessions at 8:00 AM or 1:00 PM. Max 6 participants for an intimate experience.",
  },
};

const ROOM_DATA = {
  "garden-bungalow": {
    name: "Garden Bungalow",
    price: "$18",
    unit: "/ night",
    tagline: "Tucked among tropical plants with birdsong as your alarm clock.",
    desc: "A private standalone wooden bungalow surrounded by lush garden. The most private option at Fasay Garden — perfect for couples, solo travellers who need calm, or anyone who wants to wake up to rustling leaves and jungle air rather than a hostel corridor.",
    heroImg: "1774280954999-9758f11f3d41",
    gallery: ["1774280954999-9758f11f3d41","1778726444642-3f374cbffef5","1758181839730-817264e81bb4","1765421529451-7898ab610b92"],
    features: [
      { IconEl: ShowerHead, label: "Private en-suite bathroom" },
      { IconEl: TreePine,   label: "Garden & jungle view" },
      { IconEl: Wind,       label: "Ceiling fan + mosquito net" },
      { IconEl: Coffee,     label: "Breakfast included daily" },
      { IconEl: Lock,       label: "Personal safe & lockable door" },
      { IconEl: Wifi,       label: "Free Wi-Fi" },
    ],
    sleeps: "1–2 guests",
    size: "~18 sqm",
    note: "Breakfast served 7–9 AM in the garden. Hot water shower. Check-in 2 PM / Check-out 11 AM.",
  },
  "forest-dorm": {
    name: "Forest Dorm",
    price: "$8",
    unit: "/ bed / night",
    tagline: "The social heart of Fasay Garden — where friendships start at the top bunk.",
    desc: "A cosy 4-bed mixed dorm built with bamboo and recycled wood. Big windows open to the forest, breezes keep it cool, and the communal vibe means you'll likely be sharing dinner stories before the first night is out. The cheapest sleep in Luang Prabang that still feels like home.",
    heroImg: "1758181839730-817264e81bb4",
    gallery: ["1758181839730-817264e81bb4","1778726444642-3f374cbffef5","1684918176089-434f1f665b34","1684918169953-088fe974b398"],
    features: [
      { IconEl: BedDouble,  label: "4-bed mixed dorm" },
      { IconEl: ShowerHead, label: "Shared hot-water bathroom" },
      { IconEl: Lock,       label: "Individual lockers with padlock" },
      { IconEl: Lightbulb,  label: "Personal reading light & USB socket" },
      { IconEl: Coffee,     label: "Free coffee & tea all day" },
      { IconEl: Wifi,       label: "Free Wi-Fi" },
    ],
    sleeps: "1 per bed",
    size: "Shared room",
    note: "Curtains on each bunk for privacy. Common area open 24 hrs. Towel rental available.",
  },
  "community-room": {
    name: "Community Room",
    price: "$22",
    unit: "/ night",
    tagline: "A twin room that opens straight onto the garden — ideal for two friends or volunteer partners.",
    desc: "The Community Room sits on the ground floor with French doors leading directly onto the communal garden terrace. Spacious twin beds, a little writing desk, and the feeling of being part of Fasay Garden's daily life without sacrificing privacy. Popular with volunteer pairs and long-stay guests.",
    heroImg: "1767784548357-dffe67fbf5fe",
    gallery: ["1767784548357-dffe67fbf5fe","1774280954999-9758f11f3d41","1765421529451-7898ab610b92","1683274153701-a6ef15e12644"],
    features: [
      { IconEl: BedDouble, label: "Two single beds (can arrange as double)" },
      { IconEl: DoorOpen,  label: "Private terrace & garden access" },
      { IconEl: AirVent,   label: "Air conditioning" },
      { IconEl: Coffee,    label: "Breakfast included daily" },
      { IconEl: Pencil,    label: "Writing desk & chair" },
      { IconEl: Wifi,      label: "Free Wi-Fi" },
    ],
    sleeps: "1–2 guests",
    size: "~24 sqm",
    note: "Ground floor. Extra bed available for $10/night. Suitable for longer stays (weekly rate available).",
  },
};

const PROFILE_DATA = [
  {
    id: "chai",
    name: "Chai",
    role: "Founder & Host",
    age: "",
    flag: "🇱🇦",
    img: "1573560093607-b3bad09c19ae",
    bio: "Chai grew up in Ban Pha Nom village and spent years teaching English in Luang Prabang before opening Fasay Garden. His dream was simple: create a place where local kids could practice English with real people, and where travellers could experience genuine Lao life. He leads the village walks, organises the cooking classes, and is usually the last one to leave the dinner table.",
    quote: "When a traveller and a student share a meal together, the whole village benefits.",
    skills: ["Village walking tours", "Lao cooking class host", "English conversation partner", "Cultural interpreter"],
    reviews: [
      { name: "Marco B.", origin: "Italy", rating: 5, text: "Chai is the most generous host I've ever met. He gave us a tour that no travel agent could replicate." },
      { name: "Anna L.", origin: "Sweden", rating: 5, text: "I came for 2 nights and stayed 10 days. Chai made every morning feel like an adventure." },
    ],
  },
  {
    id: "noi",
    name: "Noi",
    role: "English Teacher & Coordinator",
    age: "22 yrs",
    flag: "🇱🇦",
    img: "1764216069681-9a74d50590ba",
    bio: "Noi is Fasay Garden's English program coordinator. She studied at a local secondary school and credits her confidence in English to the travellers who passed through. Now she helps run the evening classes, pairs guests with students, and makes sure every session feels welcoming — even for guests who've never taught before.",
    quote: "English opened a door for me. Now I want to open it for others.",
    skills: ["English class coordination", "Student mentoring", "Guest orientation", "Translation support"],
    reviews: [
      { name: "Priya K.", origin: "India", rating: 5, text: "Noi made me feel like a natural teacher from my very first session. Brilliant organiser." },
      { name: "Leon H.", origin: "Netherlands", rating: 5, text: "She translates not just words but culture — so helpful during the village walk." },
    ],
  },
  {
    id: "lek",
    name: "Lek",
    role: "Community Guide",
    age: "24 yrs",
    flag: "🇱🇦",
    img: "1760637625921-74a605cf9c12",
    bio: "Lek grew up exploring every trail around Kuang Si. He started guiding travellers informally at 18 and joined Fasay Garden full-time after Chai saw how naturally he could explain Lao history and culture. He leads the Kuang Si Area Tour and the Village Walk when Chai is teaching class. Lek also knows every family in the village by name.",
    quote: "The waterfall is beautiful, but the real magic is in the stories of the people who live nearby.",
    skills: ["Kuang Si area guide", "Nature & wildlife knowledge", "Local history storytelling", "First aid certified"],
    reviews: [
      { name: "Sophie M.", origin: "France", rating: 5, text: "Lek knew every trail, every bird call, and every villager's name. Extraordinary guide." },
      { name: "David W.", origin: "Canada", rating: 5, text: "Best full-day tour I've done anywhere in Southeast Asia. Lek made it unforgettable." },
    ],
  },
  {
    id: "kai",
    name: "Kai",
    role: "English Program Student",
    age: "16 yrs",
    flag: "🇱🇦",
    img: "1602856580608-15599264e9f5",
    bio: "Kai is one of Fasay Garden's most dedicated advanced students. He started in the beginner class at 12 and now runs the student-guide sessions where he takes travellers on short village tours and practices English along the way. He wants to study tourism management and eventually run his own tour company.",
    quote: "Every traveller who talks to me is a free English lesson. I try not to waste any of them.",
    skills: ["Student guide (village micro-tours)", "Advanced English conversation", "Lao folk stories", "Photography"],
    reviews: [
      { name: "Emma R.", origin: "UK", rating: 5, text: "Kai gave us a 30-minute village tour I'd rank in my top travel experiences ever. So articulate and proud of his home." },
      { name: "Felix G.", origin: "Germany", rating: 5, text: "His English is incredible and his enthusiasm is contagious. A natural guide in the making." },
    ],
  },
  {
    id: "mee",
    name: "Mee",
    role: "English Program Student",
    age: "14 yrs",
    flag: "🇱🇦",
    img: "1597349789235-c8e2c85880d1",
    bio: "Mee is in the advanced group and specialises in welcoming new guests during the evening English sessions. She prepares conversation topics, finds games to play, and makes sure shy travellers feel comfortable. Her dream is to become a nurse and use English to help international patients at Luang Prabang Hospital.",
    quote: "I learn a new word every single day. Some days I learn ten.",
    skills: ["Evening session host", "Conversation facilitation", "Reading aloud practice", "Cultural show-and-tell"],
    reviews: [
      { name: "Yuki T.", origin: "Japan", rating: 5, text: "Mee is a superstar. She ran the whole session more confidently than I could have!" },
      { name: "Camille D.", origin: "Belgium", rating: 5, text: "Chatting with Mee about her dreams for the future was one of my favourite moments of the whole trip." },
    ],
  },
  {
    id: "ping",
    name: "Ping",
    role: "English Program Student",
    age: "13 yrs",
    flag: "🇱🇦",
    img: "1770926104552-d4f185299f2e",
    bio: "Ping joined the beginner group last year and jumped to advanced in just four months. She is passionate about drawing and often brings her sketchbook to class, teaching guests Lao words by drawing them instead of translating. Her illustrated vocabulary flashcards now hang on the wall of every classroom at Fasay Garden.",
    quote: "Drawing is my language. English is my second. Together they say everything.",
    skills: ["Illustrated vocabulary flashcards", "Beginner class helper", "Art & craft sessions", "Lao alphabet teaching"],
    reviews: [
      { name: "Isabel F.", origin: "Spain", rating: 5, text: "Ping taught me 20 Lao words using drawings in under an hour. Pure joy to spend time with her." },
      { name: "Tom K.", origin: "USA", rating: 5, text: "The flashcards she made are still stuck on my wall at home. A tiny genius." },
    ],
  },
];

// ─── Detail page wrapper (slide-up overlay) ────────────────────────────────────
function DetailPage({ onBack, children }: { onBack: () => void; children: React.ReactNode }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="fixed inset-0 z-[100] bg-background overflow-y-auto" style={{ animation: "slideUp 0.38s cubic-bezier(0.32,0,0.2,1) both" }}>
      {/* Back bar */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-border px-4 sm:px-6 flex items-center h-14 gap-3 shadow-sm">
        <button onClick={onBack} className="flex items-center gap-2 text-foreground font-bold text-sm hover:text-primary transition-colors group">
          <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
          Back
        </button>
      </div>
      {children}
      <style>{`@keyframes slideUp { from { transform: translateY(100%); opacity: 0.6; } to { transform: translateY(0); opacity: 1; } }`}</style>
    </div>
  );
}

// ─── Review system (reusable) ─────────────────────────────────────────────────
type RV = { name: string; origin: string; rating: number; text: string; photo?: string };

function ReviewList({ reviews }: { reviews: RV[] }) {
  return (
    <div className="space-y-4">
      {reviews.map((r, i) => (
        <div key={i} className="bg-secondary rounded-2xl p-5">
          <div className="flex items-center gap-1 mb-2">{Array.from({ length: r.rating }).map((_, j) => <Star key={j} size={12} className="fill-amber-400 text-amber-400" />)}</div>
          <p className="text-foreground/80 text-sm leading-relaxed italic mb-3">"{r.text}"</p>
          {r.photo && <div className="mb-3 rounded-xl overflow-hidden h-28 bg-muted"><img src={r.photo} alt="Guest photo" className="w-full h-full object-cover" /></div>}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-black text-xs flex-shrink-0">{r.name[0]}</div>
            <div><div className="font-extrabold text-foreground text-xs">{r.name}</div><div className="text-[10px] text-muted-foreground font-semibold">{r.origin}</div></div>
          </div>
        </div>
      ))}
    </div>
  );
}

function AddReviewForm({ onAdd }: { onAdd: (r: RV) => void }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", origin: "", rating: 5, text: "", photo: "" });
  const [preview, setPreview] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({ name: form.name, origin: form.origin, rating: form.rating, text: form.text, photo: form.photo || undefined });
    setDone(true); setForm({ name: "", origin: "", rating: 5, text: "", photo: "" }); setPreview(null);
    setTimeout(() => { setDone(false); setOpen(false); }, 2500);
  };

  if (!open) return (
    <button onClick={() => setOpen(true)} className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-border rounded-2xl py-4 text-sm font-bold text-muted-foreground hover:border-primary hover:text-primary transition-all active:scale-[0.99]">
      <Camera size={16} />Leave a Review
    </button>
  );

  return (
    <div className="bg-card border border-border rounded-2xl p-5 shadow-md">
      {done ? (
        <div className="text-center py-6"><Heart className="text-primary mx-auto mb-3" size={28} /><p className="font-extrabold text-foreground">Thank you! ✨</p></div>
      ) : (
        <>
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-extrabold text-foreground text-sm">Your Review</h4>
            <button onClick={() => setOpen(false)} className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"><X size={14} /></button>
          </div>
          <form onSubmit={submit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your name" className="w-full bg-background border border-border rounded-xl px-3 py-2.5 text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary" />
              <input value={form.origin} onChange={e => setForm(f => ({ ...f, origin: e.target.value }))} placeholder="Country" className="w-full bg-background border border-border rounded-xl px-3 py-2.5 text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary" />
            </div>
            <div className="flex gap-1.5">{[1,2,3,4,5].map(s => (
              <button key={s} type="button" onClick={() => setForm(f => ({ ...f, rating: s }))} className="p-0.5 transition-transform hover:scale-125 active:scale-110">
                <Star size={22} className={s <= form.rating ? "fill-amber-400 text-amber-400" : "text-border"} strokeWidth={1.5} />
              </button>
            ))}</div>
            <textarea required rows={3} value={form.text} onChange={e => setForm(f => ({ ...f, text: e.target.value }))} placeholder="Share your experience..." className="w-full bg-background border border-border rounded-xl px-3 py-2.5 text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary resize-none" />
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => {
              const f = e.target.files?.[0]; if (!f) return;
              const url = URL.createObjectURL(f); setPreview(url); setForm(r => ({ ...r, photo: url }));
            }} />
            {preview ? (
              <div className="relative rounded-xl overflow-hidden h-28 cursor-pointer group" onClick={() => fileRef.current?.click()}>
                <img src={preview} className="w-full h-full object-cover" alt="preview" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"><span className="text-white text-xs font-bold flex gap-1.5 items-center"><Upload size={12} />Change</span></div>
              </div>
            ) : (
              <button type="button" onClick={() => fileRef.current?.click()} className="w-full h-16 border-2 border-dashed border-border rounded-xl flex items-center justify-center gap-2 text-muted-foreground hover:border-primary hover:text-primary transition-colors text-xs font-bold">
                <ImageIcon size={14} />Add a photo (optional)
              </button>
            )}
            <button type="submit" className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors active:scale-[0.99]"><Send size={12} />Post Review</button>
          </form>
        </>
      )}
    </div>
  );
}

// ─── TOUR DETAIL PAGE ─────────────────────────────────────────────────────────
function TourDetailPage({ id, onBack }: { id: string; onBack: () => void }) {
  const tour = TOUR_DATA[id as keyof typeof TOUR_DATA];
  const [imgIdx, setImgIdx] = useState(0);
  const [reviews, setReviews] = useState<RV[]>([
    { name: "Lena P.", origin: "Germany",   rating: 5, text: "Absolutely worth every kip. The highlight of my whole Laos trip." },
    { name: "Ryo N.",  origin: "Japan",     rating: 5, text: "Chai/Lek made every moment feel authentic. Not touristy at all." },
  ]);
  if (!tour) return null;
  const swipe = useSwipe(() => setImgIdx(i => (i+1) % tour.gallery.length), () => setImgIdx(i => (i-1+tour.gallery.length) % tour.gallery.length));

  return (
    <DetailPage onBack={onBack}>
      {/* Hero */}
      <div className="relative h-[45vw] min-h-[240px] max-h-[420px] bg-muted overflow-hidden">
        <img src={`https://images.unsplash.com/photo-${tour.heroImg}?w=1400&h=700&fit=crop&auto=format`} alt={tour.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-5 left-5 right-5">
          <div className="inline-block bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full mb-2">{tour.tag}</div>
          <h1 className="text-2xl sm:text-4xl font-black text-white">{tour.name}</h1>
          <p className="text-white/80 text-sm mt-1 font-medium">{tour.tagline}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        {/* Quick info bar */}
        <div className="grid grid-cols-3 gap-3">
          {[{Icon: Clock, label: "Duration", value: tour.duration},{Icon: MapPin, label: "Location", value: "Near Fasay Garden"},{Icon: Users, label: "Price", value: `${tour.price} / person`}].map(({Icon,label,value}) => (
            <div key={label} className="bg-secondary rounded-2xl p-4 text-center">
              <Icon size={18} className="mx-auto mb-1.5 text-primary" />
              <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide">{label}</div>
              <div className="text-xs font-extrabold text-foreground mt-0.5">{value}</div>
            </div>
          ))}
        </div>

        {/* About */}
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-foreground mb-3">About This Tour</h2>
          <p className="text-muted-foreground text-sm leading-relaxed font-medium">{tour.about}</p>
        </div>

        {/* Highlights */}
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-foreground mb-4">What You'll Experience</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {tour.highlights.map(h => (
              <div key={h.title} className="bg-card border border-border rounded-2xl p-5 flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0"><h.IconEl size={18} className="text-primary" strokeWidth={1.8}/></div>
                <div><div className="font-extrabold text-foreground text-sm mb-1">{h.title}</div><div className="text-xs text-muted-foreground font-medium leading-relaxed">{h.desc}</div></div>
              </div>
            ))}
          </div>
        </div>

        {/* Photo gallery */}
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-foreground mb-4">Photo Gallery</h2>
          <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-muted" {...swipe}>
            <img src={`https://images.unsplash.com/photo-${tour.gallery[imgIdx]}?w=900&h=500&fit=crop&auto=format`} alt={`${tour.name} gallery ${imgIdx+1}`} className="w-full h-full object-cover transition-opacity duration-300" />
            <button onClick={() => setImgIdx(i => (i-1+tour.gallery.length)%tour.gallery.length)} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-colors"><ChevronLeft size={18}/></button>
            <button onClick={() => setImgIdx(i => (i+1)%tour.gallery.length)} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-colors"><ChevronRight size={18}/></button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">{tour.gallery.map((_,i) => <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i===imgIdx?"w-5 bg-white":"w-1.5 bg-white/50"}`} />)}</div>
          </div>
          <div className="grid grid-cols-4 gap-2 mt-2">
            {tour.gallery.slice(0,4).map((id,i) => (
              <div key={id} onClick={() => setImgIdx(i)} className={`rounded-xl overflow-hidden aspect-square cursor-pointer transition-all ${i===imgIdx?"ring-2 ring-primary scale-[0.97]":"hover:opacity-80"}`}>
                <img src={`https://images.unsplash.com/photo-${id}?w=200&h=200&fit=crop&auto=format`} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* What's included */}
        <div className="bg-primary/8 rounded-2xl p-6">
          <h2 className="text-lg font-extrabold text-foreground mb-4">What's Included</h2>
          <ul className="space-y-2.5">
            {tour.includes.map(item => (
              <li key={item} className="flex items-center gap-3 text-sm text-foreground font-medium">
                <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0"><div className="w-2 h-2 rounded-full bg-primary" /></div>{item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground font-medium border-t border-border/50 pt-4">{tour.note}</p>
        </div>

        {/* Reviews */}
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-foreground mb-4">Guest Reviews</h2>
          <ReviewList reviews={reviews} />
          <div className="mt-4"><AddReviewForm onAdd={r => setReviews(p => [r,...p])} /></div>
        </div>

        {/* Book CTA */}
        <div className="bg-foreground rounded-3xl p-7 text-center">
          <h3 className="text-xl font-extrabold text-white mb-2">Ready to join this tour?</h3>
          <p className="text-white/70 text-sm mb-5 font-medium">Message Chai to check availability and reserve your spot.</p>
          <button onClick={() => { onBack(); setTimeout(() => smoothTo("#contact"), 400); }} className="w-full sm:w-auto bg-primary text-primary-foreground px-10 py-4 rounded-2xl font-bold text-sm hover:bg-primary/90 transition-all hover:shadow-lg active:scale-[0.99]">
            Book This Tour
          </button>
        </div>
      </div>
    </DetailPage>
  );
}

// ─── ROOM DETAIL PAGE ─────────────────────────────────────────────────────────
function RoomDetailPage({ id, onBack }: { id: string; onBack: () => void }) {
  const room = ROOM_DATA[id as keyof typeof ROOM_DATA];
  const [imgIdx, setImgIdx] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", checkin: "", checkout: "", guests: "1", message: "" });
  const [sent, setSent] = useState(false);
  const [reviews, setReviews] = useState<RV[]>([
    { name: "Sophie T.", origin: "France",   rating: 5, text: "The bungalow felt like a private sanctuary. Waking up to birds and the garden was magical." },
    { name: "Mark S.",   origin: "Australia",rating: 5, text: "Best value room I've found in all of Luang Prabang. Clean, charming, and full of character." },
  ]);
  if (!room) return null;
  const swipe = useSwipe(() => setImgIdx(i => (i+1)%room.gallery.length), () => setImgIdx(i => (i-1+room.gallery.length)%room.gallery.length));

  return (
    <DetailPage onBack={onBack}>
      {/* Gallery hero */}
      <div className="relative h-[45vw] min-h-[240px] max-h-[420px] bg-muted overflow-hidden" {...swipe}>
        <img src={`https://images.unsplash.com/photo-${room.gallery[imgIdx]}?w=1400&h=700&fit=crop&auto=format`} alt={room.name} className="w-full h-full object-cover transition-opacity duration-300" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <button onClick={() => setImgIdx(i => (i-1+room.gallery.length)%room.gallery.length)} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-black/60"><ChevronLeft size={18}/></button>
        <button onClick={() => setImgIdx(i => (i+1)%room.gallery.length)} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-black/60"><ChevronRight size={18}/></button>
        <div className="absolute bottom-4 left-5 right-5">
          <h1 className="text-2xl sm:text-4xl font-black text-white">{room.name}</h1>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-white/80 text-sm font-medium">{room.tagline}</span>
          </div>
        </div>
        <div className="absolute bottom-4 right-5 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 text-right">
          <div className="text-xl font-black text-primary">{room.price}</div>
          <div className="text-[10px] text-muted-foreground font-semibold">{room.unit}</div>
        </div>
        <div className="absolute top-4 right-5 flex gap-1.5">{room.gallery.map((_,i) => <div key={i} className={`h-1.5 rounded-full transition-all ${i===imgIdx?"w-5 bg-white":"w-1.5 bg-white/50"}`} />)}</div>
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-2 px-4 sm:px-6 py-3 overflow-x-auto" style={{ scrollbarWidth:"none" }}>
        {room.gallery.map((gid, i) => (
          <div key={gid} onClick={() => setImgIdx(i)} className={`flex-shrink-0 w-16 h-12 sm:w-20 sm:h-14 rounded-xl overflow-hidden cursor-pointer transition-all ${i===imgIdx?"ring-2 ring-primary scale-[0.96]":"opacity-70 hover:opacity-100"}`}>
            <img src={`https://images.unsplash.com/photo-${gid}?w=200&h=150&fit=crop&auto=format`} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-12 space-y-10">
        {/* Quick specs */}
        <div className="grid grid-cols-3 gap-3">
          {[{Icon:Users,label:"Sleeps",value:room.sleeps},{Icon:Home,label:"Room size",value:room.size},{Icon:Calendar,label:"Check-in",value:"2 PM"}].map(({Icon,label,value}) => (
            <div key={label} className="bg-secondary rounded-2xl p-4 text-center">
              <Icon size={16} className="mx-auto mb-1.5 text-primary" />
              <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide">{label}</div>
              <div className="text-xs font-extrabold text-foreground mt-0.5">{value}</div>
            </div>
          ))}
        </div>

        {/* Description */}
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-foreground mb-3">About This Room</h2>
          <p className="text-muted-foreground text-sm leading-relaxed font-medium">{room.desc}</p>
        </div>

        {/* Features */}
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-foreground mb-4">What's Included</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {room.features.map(f => (
              <div key={f.label} className="bg-card border border-border rounded-xl p-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0"><f.IconEl size={15} className="text-primary" strokeWidth={1.8}/></div>
                <span className="text-xs font-semibold text-foreground">{f.label}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground font-medium bg-secondary rounded-xl p-3">{room.note}</p>
        </div>

        {/* Booking form */}
        <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-lg">
          <h2 className="text-xl font-extrabold text-foreground mb-5">Book This Room</h2>
          {sent ? (
            <div className="text-center py-8"><Heart className="text-primary mx-auto mb-3" size={28} /><h4 className="text-xl font-extrabold text-foreground mb-2">Booking request sent!</h4><p className="text-muted-foreground text-sm">Chai will confirm availability within a few hours. Kob jai!</p></div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSent(true); }} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="block text-xs font-bold text-foreground mb-1.5">Your Name *</label><input required value={form.name} onChange={e => setForm(f => ({...f,name:e.target.value}))} placeholder="Sarah Keller" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary" /></div>
                <div><label className="block text-xs font-bold text-foreground mb-1.5">Email *</label><input required type="email" value={form.email} onChange={e => setForm(f => ({...f,email:e.target.value}))} placeholder="sarah@example.com" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary" /></div>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div><label className="block text-xs font-bold text-foreground mb-1.5">Check-in *</label><input required type="date" value={form.checkin} onChange={e => setForm(f => ({...f,checkin:e.target.value}))} className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary" /></div>
                <div><label className="block text-xs font-bold text-foreground mb-1.5">Check-out *</label><input required type="date" value={form.checkout} onChange={e => setForm(f => ({...f,checkout:e.target.value}))} className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary" /></div>
                <div><label className="block text-xs font-bold text-foreground mb-1.5">Guests</label><select value={form.guests} onChange={e => setForm(f => ({...f,guests:e.target.value}))} className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary">{["1","2"].map(n => <option key={n} value={n}>{n} guest{n==="2"?"s":""}</option>)}</select></div>
              </div>
              <div><label className="block text-xs font-bold text-foreground mb-1.5">Message / Special Requests</label><textarea rows={3} value={form.message} onChange={e => setForm(f => ({...f,message:e.target.value}))} placeholder="Any questions or special requests..." className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary resize-none" /></div>
              <button type="submit" className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary/90 transition-all active:scale-[0.99]"><Send size={15} />Send Booking Request</button>
            </form>
          )}
        </div>

        {/* Reviews */}
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-foreground mb-4">Guest Reviews</h2>
          <ReviewList reviews={reviews} />
          <div className="mt-4"><AddReviewForm onAdd={r => setReviews(p => [r,...p])} /></div>
        </div>
      </div>
    </DetailPage>
  );
}

// ─── PROFILE DETAIL PAGE ──────────────────────────────────────────────────────
function ProfileDetailPage({ id, onBack }: { id: string; onBack: () => void }) {
  const person = PROFILE_DATA.find(p => p.id === id);
  const [reviews, setReviews] = useState<RV[]>(person?.reviews || []);
  if (!person) return null;

  return (
    <DetailPage onBack={onBack}>
      {/* Profile hero */}
      <div className="relative h-[40vw] min-h-[220px] max-h-[360px] bg-muted overflow-hidden">
        <img src={`https://images.unsplash.com/photo-${person.img}?w=1200&h=600&fit=crop&auto=format`} alt={person.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-5 left-5">
          <div className="text-xs font-bold text-primary bg-primary/20 backdrop-blur-sm border border-primary/30 px-3 py-1 rounded-full mb-2 inline-block">{person.role}</div>
          <h1 className="text-2xl sm:text-4xl font-black text-white">{person.name}</h1>
          <div className="flex items-center gap-2 mt-1 text-white/80 text-sm font-medium">
            <span>{person.flag}</span>
            {person.age && <span>· {person.age}</span>}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* Quote */}
        <blockquote className="border-l-4 border-primary pl-5">
          <p className="text-foreground font-semibold text-base sm:text-lg italic leading-relaxed">"{person.quote}"</p>
        </blockquote>

        {/* Bio */}
        <div>
          <h2 className="text-xl font-extrabold text-foreground mb-3">About {person.name}</h2>
          <p className="text-muted-foreground text-sm leading-relaxed font-medium">{person.bio}</p>
        </div>

        {/* Skills */}
        <div>
          <h2 className="text-lg font-extrabold text-foreground mb-3">What {person.name} Does</h2>
          <div className="flex flex-wrap gap-2">
            {person.skills.map(s => (
              <span key={s} className="bg-primary/10 text-primary text-xs font-bold px-3 py-1.5 rounded-full">{s}</span>
            ))}
          </div>
        </div>

        {/* Reviews from guests */}
        <div>
          <h2 className="text-xl font-extrabold text-foreground mb-4">What Guests Say About {person.name}</h2>
          <ReviewList reviews={reviews} />
          <div className="mt-4"><AddReviewForm onAdd={r => setReviews(p => [r,...p])} /></div>
        </div>
      </div>
    </DetailPage>
  );
}

// ─── COMMUNITY PROFILES SECTION ───────────────────────────────────────────────
function CommunityProfiles() {
  const { push } = useNav();
  return (
    <section id="community" className="py-14 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="text-center mb-10 md:mb-14">
            <span className="text-accent font-bold text-xs sm:text-sm uppercase tracking-widest">The People Behind Fasay Garden</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mt-2 mb-3">Meet the community</h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base font-medium">
              Behind every tour, every class, and every shared meal is a real person with a story worth knowing.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {PROFILE_DATA.map((person, i) => (
            <FadeIn key={person.id} delay={i * 70}>
              <div onClick={() => push({ type: "profile", id: person.id })}
                className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl aspect-[3/4] bg-muted shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                  <img src={`https://images.unsplash.com/photo-${person.img}?w=400&h=550&fit=crop&auto=format`} alt={person.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                    <div className="text-white font-extrabold text-sm sm:text-base leading-tight">{person.name}</div>
                    <div className="text-white/70 text-[10px] sm:text-xs font-semibold leading-tight mt-0.5">{person.role}</div>
                    {person.age && <div className="text-white/50 text-[10px] font-medium mt-0.5">{person.age}</div>}
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="text-white text-xs font-bold flex flex-col items-center gap-2">
                      <UserCircle2 size={24} />
                      View Profile
                    </div>
                  </div>
                </div>
                {/* Review stars */}
                <div className="flex items-center gap-1 mt-2.5 justify-center">
                  {Array.from({length:5}).map((_,j) => <Star key={j} size={10} className="fill-amber-400 text-amber-400" />)}
                  <span className="text-[10px] text-muted-foreground font-semibold ml-1">{person.reviews.length} reviews</span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
const navLinks = [
  { label: "Our Story",       href: "#story"      },
  { label: "Activities",      href: "#activities" },
  { label: "English Program", href: "#english"    },
  { label: "Support Schools", href: "#schools"    },
  { label: "Rooms",           href: "#rooms"      },
  { label: "Tours",           href: "#tours"      },
  { label: "Our Team",        href: "#community"  },
  { label: "Gallery",         href: "#gallery"    },
  { label: "Contact",         href: "#contact"    },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn); return () => window.removeEventListener("scroll", fn);
  }, []);
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => { e.preventDefault(); smoothTo(href); setOpen(false); };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/96 backdrop-blur-md shadow-sm" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14 sm:h-16 lg:h-20">
        <a href="#hero" onClick={e => go(e,"#hero")} className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-black text-xs shadow-md flex-shrink-0">FG</div>
          <span className={`font-extrabold text-base sm:text-lg tracking-tight transition-colors truncate ${scrolled?"text-foreground":"text-white"}`}>Fasay Garden</span>
        </a>
        <div className="hidden lg:flex items-center gap-5 xl:gap-6">
          {navLinks.map(l => (
            <a key={l.href} href={l.href} onClick={e => go(e,l.href)} className={`text-sm font-semibold transition-colors hover:text-primary ${scrolled?"text-foreground/70":"text-white/90"}`}>{l.label}</a>
          ))}
          <a href="#contact" onClick={e => go(e,"#contact")} className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-bold hover:bg-primary/90 transition-all hover:shadow-lg hover:-translate-y-0.5">Book a Room</a>
        </div>
        <button className={`lg:hidden w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${scrolled?"text-foreground":"text-white"}`} onClick={() => setOpen(!open)}>
          {open ? <X size={22}/> : <Menu size={22}/>}
        </button>
      </div>
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${open?"max-h-[640px] opacity-100":"max-h-0 opacity-0"}`} style={{ background:"rgba(255,255,255,0.98)", backdropFilter:"blur(16px)" }}>
        <div className="px-5 pt-3 pb-6 flex flex-col">
          {navLinks.map(l => (
            <a key={l.href} href={l.href} onClick={e => go(e,l.href)} className="text-foreground font-semibold py-3.5 border-b border-border/60 text-base hover:text-primary transition-colors flex items-center justify-between">
              {l.label}<ArrowRight size={14} className="text-muted-foreground"/>
            </a>
          ))}
          <a href="#contact" onClick={e => go(e,"#contact")} className="mt-5 bg-primary text-primary-foreground px-5 py-4 rounded-2xl text-base font-bold text-center hover:bg-primary/90">Book a Room</a>
        </div>
      </div>
    </nav>
  );
}

function MobileBookingBar() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const fn = () => setVisible(window.scrollY > window.innerHeight*0.6); window.addEventListener("scroll",fn); return () => window.removeEventListener("scroll",fn); },[]);
  return (
    <div className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 transition-all duration-300 ${visible?"translate-y-0 opacity-100":"translate-y-full opacity-0"}`} style={{ paddingBottom:"env(safe-area-inset-bottom)" }}>
      <div className="bg-white/95 backdrop-blur-md border-t border-border px-4 py-3 flex gap-3 shadow-lg">
        <button onClick={() => smoothTo("#contact")} className="flex-1 bg-primary text-primary-foreground py-3.5 rounded-2xl font-bold text-sm active:scale-[0.98] transition-transform">Book a Room</button>
        <a href="tel:+85620543799660" className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-primary border border-border flex-shrink-0"><Phone size={20}/></a>
      </div>
    </div>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="hero" className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0"><img src="https://images.unsplash.com/photo-1693039880389-62840065382c?w=1920&h=1080&fit=crop&auto=format" alt="Kuang Si waterfall" className="w-full h-full object-cover"/><div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/65"/></div>
      <div className="relative z-10 text-center px-5 sm:px-6 max-w-4xl mx-auto w-full pt-20" style={{animation:"fadeUp 0.8s ease both"}}>
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-[11px] sm:text-xs font-bold uppercase tracking-widest px-3.5 py-2 rounded-full mb-6 border border-white/30"><MapPin size={11}/>Near Kuang Si Waterfall · Luang Prabang, Laos</div>
        <h1 className="text-[2.8rem] sm:text-6xl lg:text-8xl font-black text-white leading-[1.05] tracking-tight mb-5" style={{animation:"fadeUp 0.9s 0.1s ease both"}}>Stay. Learn.<br className="hidden sm:block"/> Connect.</h1>
        <p className="text-base sm:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed mb-8 font-medium" style={{animation:"fadeUp 1s 0.2s ease both"}}>More than a guesthouse. Experience local life, learn together, and create meaningful connections in Luang Prabang.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center" style={{animation:"fadeUp 1s 0.35s ease both"}}>
          <button onClick={() => smoothTo("#contact")} className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-base hover:bg-primary/90 transition-all hover:shadow-2xl hover:-translate-y-1 active:scale-95 shadow-lg">Book a Room</button>
          <button onClick={() => smoothTo("#contact")} className="bg-white/20 backdrop-blur-sm text-white border border-white/50 px-8 py-4 rounded-2xl font-bold text-base hover:bg-white/30 transition-all active:scale-95">Contact Us</button>
        </div>
      </div>
      <div className="relative z-10 mt-auto pb-8 pt-10 text-white/60 flex flex-col items-center gap-2" style={{animation:"fadeUp 1s 0.7s ease both"}}>
        <span className="text-[10px] tracking-widest uppercase font-semibold">Scroll</span>
        <div className="w-px h-7 bg-white/40 animate-pulse"/>
      </div>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}@keyframes fadeSlideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </section>
  );
}

// ─── OUR STORY ────────────────────────────────────────────────────────────────
function OurStory() {
  return (
    <section id="story" className="py-14 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:gap-24 items-center">
          <FadeIn>
            <div className="relative w-full">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-muted aspect-[4/3] lg:aspect-[4/5]">
                <img src="https://images.unsplash.com/photo-1684918170494-1901a281a56d?w=800&h=1000&fit=crop&auto=format" alt="Chai and community members" className="w-full h-full object-cover"/>
              </div>
              <div className="absolute bottom-4 right-4 lg:-bottom-6 lg:-right-6 bg-primary text-primary-foreground px-5 py-4 rounded-2xl shadow-xl max-w-[160px] lg:max-w-[200px]">
                <div className="text-2xl lg:text-3xl font-black">5+</div>
                <div className="text-xs lg:text-sm font-semibold opacity-90">Years of community building in Luang Prabang</div>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <div>
              <span className="inline-block text-accent font-bold text-xs sm:text-sm uppercase tracking-widest mb-3">Our Story</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground leading-tight mb-5">A home built on<br/>friendship & curiosity</h2>
              <div className="w-10 h-1 bg-primary rounded-full mb-6"/>
              <div className="space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed font-medium">
                <p>Fasay Garden was born from a simple dream. Chai, a local teacher from Luang Prabang, wanted to bridge two worlds — the curious traveler at his doorstep, and the eager students in his village who longed to practice real English conversations.</p>
                <p>What started as a spare room and a borrowed table grew into a living community space. Today, Fasay Garden is a guesthouse, a classroom, and a launchpad for friendships that last a lifetime.</p>
                <p>When you stay with us, you're not just booking a bed. You're joining something real.</p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-muted overflow-hidden border-2 border-primary/30 flex-shrink-0">
                  <img src="https://images.unsplash.com/photo-1573560093607-b3bad09c19ae?w=100&h=100&fit=crop&auto=format" alt="Chai" className="w-full h-full object-cover"/>
                </div>
                <div>
                  <div className="font-extrabold text-foreground text-sm sm:text-base">Chai</div>
                  <div className="text-xs sm:text-sm text-muted-foreground font-medium">Founder & Host · Fasay Garden</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── FEATURES ─────────────────────────────────────────────────────────────────
const features = [
  { Icon: Home,      title: "Stay",          desc: "Cozy, clean rooms with a warm homey atmosphere. Wake up to birdsong and garden air.",      color:"bg-primary/10 text-primary"  },
  { Icon: Leaf,      title: "Explore",       desc: "Village walks, jungle paths, and turquoise pools of Kuang Si — off the beaten path.",       color:"bg-accent/10 text-accent"    },
  { Icon: BookOpen,  title: "Learn English", desc: "Join evening English classes with local kids. Your conversation is a gift.",                  color:"bg-primary/10 text-primary"  },
  { Icon: Handshake, title: "Connect",       desc: "Share meals, swap stories, and build bonds with locals and fellow travellers.",               color:"bg-accent/15 text-accent"    },
];
function WhatYouCanDo() {
  return (
    <section id="activities" className="py-14 md:py-24 lg:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn><div className="text-center mb-10 md:mb-14">
          <span className="text-accent font-bold text-xs sm:text-sm uppercase tracking-widest">What You Can Do Here</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mt-2 mb-3">Four ways to belong</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base font-medium">Every day at Fasay Garden offers something meaningful.</p>
        </div></FadeIn>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {features.map((f,i) => (
            <FadeIn key={f.title} delay={i*80}>
              <div className="bg-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group h-full flex flex-col">
                <div className={`w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl ${f.color} flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <f.Icon size={20} strokeWidth={1.8} className="sm:hidden"/><f.Icon size={26} strokeWidth={1.8} className="hidden sm:block"/>
                </div>
                <h3 className="text-base sm:text-xl font-extrabold text-foreground mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed font-medium flex-1">{f.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ENGLISH PROGRAM ──────────────────────────────────────────────────────────
function EnglishProgram() {
  return (
    <section id="english" className="py-14 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn><div className="text-center mb-10 md:mb-14">
          <span className="text-accent font-bold text-xs sm:text-sm uppercase tracking-widest">English Learning Program</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mt-2 mb-3">Your voice. Their future.</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base font-medium">Every traveller who stays becomes a volunteer teacher. No experience needed.</p>
        </div></FadeIn>
        <div className="grid lg:grid-cols-2 gap-5 lg:gap-12">
          {[{img:"1490424660416-359912d314b3",alt:"Beginner class",badge:"bg-primary/10 text-primary",BI:Sunrise,bl:"Beginner Group",title:"Building Foundations",dot:"bg-primary",items:["Classroom-based learning","Alphabet, numbers, and everyday vocabulary","Simple greetings and introductions","Songs, games, and flashcards","Ages 6–12, small groups"]},
            {img:"1770463784922-0cc24ed4b01d",alt:"Advanced class",badge:"bg-accent/10 text-accent",BI:Globe,bl:"Advanced Group",title:"Speaking with Confidence",dot:"bg-accent",items:["Live conversation with real travellers","Storytelling, debate, and role-play","Student-guided village tours","Interview practice","Ages 13–18, evening sessions"]}
          ].map(g => (
            <FadeIn key={g.title}>
              <div className="bg-card rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="h-44 sm:h-56 overflow-hidden"><img src={`https://images.unsplash.com/photo-${g.img}?w=800&h=500&fit=crop&auto=format`} alt={g.alt} className="w-full h-full object-cover"/></div>
                <div className="p-5 sm:p-8">
                  <div className={`inline-flex items-center gap-2 ${g.badge} px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide mb-4`}><g.BI size={11}/>{g.bl}</div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-foreground mb-3">{g.title}</h3>
                  <ul className="space-y-2.5">{g.items.map(item => (<li key={item} className="flex items-start gap-3 text-muted-foreground text-sm font-medium"><span className={`w-1.5 h-1.5 rounded-full ${g.dot} mt-2 flex-shrink-0`}/>{item}</li>))}</ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={200}>
          <div className="mt-8 bg-primary rounded-2xl sm:rounded-3xl p-7 sm:p-10 text-center text-primary-foreground">
            <Heart size={28} className="mx-auto mb-3 opacity-80"/>
            <h3 className="text-xl sm:text-2xl font-extrabold mb-2">You're already a teacher</h3>
            <p className="text-primary-foreground/80 max-w-lg mx-auto text-sm font-medium leading-relaxed">Simply joining a session or chatting over dinner creates an impact that lasts far beyond your stay.</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── ROOMS ────────────────────────────────────────────────────────────────────
const roomsList = [
  { key:"garden-bungalow", name:"Garden Bungalow", desc:"A private wooden bungalow surrounded by tropical plants. Perfect for couples or solo travellers.", price:"$18", unit:"/ night", img:"1684918169953-088fe974b398", features:["Private bathroom","Garden view","Fan & mosquito net","Breakfast included"] },
  { key:"forest-dorm",      name:"Forest Dorm",     desc:"A cozy 4-bed dorm with bamboo accents and breezy windows — the social hub of Fasay Garden.",    price:"$8",  unit:"/ bed / night", img:"1684918176089-434f1f665b34", features:["Shared bathroom","Locker storage","Reading lights","Free coffee all day"] },
  { key:"community-room",   name:"Community Room",  desc:"A spacious twin room opening to the communal garden. Ideal for two friends or volunteer pairs.", price:"$22", unit:"/ night", img:"1683274153701-a6ef15e12644", features:["Twin beds","Garden patio","Air conditioning","Breakfast included"] },
];

function Rooms() {
  const { push } = useNav();
  return (
    <section id="rooms" className="py-14 md:py-24 lg:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="px-4 sm:px-6"><div className="text-center mb-8 md:mb-14">
          <span className="text-accent font-bold text-xs sm:text-sm uppercase tracking-widest">Where You Sleep</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mt-2 mb-3">Rooms with heart</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base font-medium">Simple, clean, and full of character.</p>
        </div></FadeIn>
        {/* Mobile scroll */}
        <div className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 pb-5" style={{scrollbarWidth:"none"}}>
          {roomsList.map(room => (
            <div key={room.key} className="snap-start flex-shrink-0 w-[78vw] max-w-[300px] bg-card rounded-2xl overflow-hidden shadow-md flex flex-col">
              <div className="h-44 bg-muted overflow-hidden relative">
                <img src={`https://images.unsplash.com/photo-${room.img}?w=600&h=400&fit=crop&auto=format`} alt={room.name} className="w-full h-full object-cover"/>
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5"><span className="text-xl font-black text-primary">{room.price}</span><span className="text-[10px] text-muted-foreground font-semibold ml-1">{room.unit}</span></div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-base font-extrabold text-foreground mb-1.5">{room.name}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed mb-4 font-medium flex-1">{room.desc}</p>
                <div className="space-y-1 mb-4">{room.features.map(f => (<div key={f} className="flex items-center gap-2 text-[11px] text-muted-foreground font-semibold"><span className="w-1 h-1 rounded-full bg-primary flex-shrink-0"/>{f}</div>))}</div>
                <button onClick={() => push({type:"room",id:room.key})} className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-bold text-sm active:scale-95 transition-transform">Book Now</button>
              </div>
            </div>
          ))}
          <div className="flex-shrink-0 w-1"/>
        </div>
        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8 px-6">
          {roomsList.map((room,i) => (
            <FadeIn key={room.key} delay={i*120}>
              <div className="bg-card rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full">
                <div className="h-52 bg-muted overflow-hidden relative">
                  <img src={`https://images.unsplash.com/photo-${room.img}?w=700&h=450&fit=crop&auto=format`} alt={room.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2"><span className="text-2xl font-black text-primary">{room.price}</span><span className="text-xs text-muted-foreground font-semibold ml-1">{room.unit}</span></div>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="text-xl font-extrabold text-foreground mb-2">{room.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5 font-medium flex-1">{room.desc}</p>
                  <ul className="space-y-1.5 mb-6">{room.features.map(f => (<li key={f} className="flex items-center gap-2 text-xs text-muted-foreground font-semibold"><span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"/>{f}</li>))}</ul>
                  <button onClick={() => push({type:"room",id:room.key})} className="w-full bg-primary text-primary-foreground py-3.5 rounded-2xl font-bold text-sm hover:bg-primary/90 transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.99]">Book Now — See Details</button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── LOCAL TOURS ──────────────────────────────────────────────────────────────
const toursList = [
  { key:"village-walk",    name:"Village Walk",             duration:"3 hrs · Morning",  desc:"Wander through nearby villages at sunrise. Meet farmers, observe daily rituals, and learn about life beyond the tourist trail.", price:"$12", img:"1768014246982-b6b35a5620b1", tag:"Most Popular" },
  { key:"kuang-si-tour",   name:"Kuang Si Area Tour",       duration:"Full day",          desc:"A full day adventure to Kuang Si waterfall, hidden pools, bear rescue centre, and butterfly park.",                              price:"$20", img:"1605126068617-2c7aba682230", tag:"Must-Do"     },
  { key:"local-lifestyle", name:"Local Lifestyle",          duration:"4 hrs · Flexible",  desc:"Cook a traditional Lao meal with a local family, visit the morning market, and share lunch around a communal table.",            price:"$15", img:"1712455498779-2a82e9d4b41a", tag:"Unique"      },
];

function LocalTours() {
  const { push } = useNav();
  return (
    <section id="tours" className="py-14 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="px-4 sm:px-6"><div className="text-center mb-8 md:mb-14">
          <span className="text-accent font-bold text-xs sm:text-sm uppercase tracking-widest">Local Tours</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mt-2 mb-3">Go beyond the guidebook</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base font-medium">All tours are led by Chai or local community members — no big tour buses, just genuine experiences.</p>
        </div></FadeIn>
        {/* Mobile scroll */}
        <div className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 pb-5" style={{scrollbarWidth:"none"}}>
          {toursList.map(tour => (
            <div key={tour.key} className="snap-start flex-shrink-0 w-[78vw] max-w-[300px] bg-card rounded-2xl overflow-hidden shadow-md flex flex-col">
              <div className="h-44 bg-muted overflow-hidden relative">
                <img src={`https://images.unsplash.com/photo-${tour.img}?w=600&h=450&fit=crop&auto=format`} alt={tour.name} className="w-full h-full object-cover"/>
                <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full">{tour.tag}</div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-1"><h3 className="text-base font-extrabold text-foreground leading-tight">{tour.name}</h3><span className="text-base font-black text-primary flex-shrink-0">{tour.price}</span></div>
                <div className="flex items-center gap-1 text-[11px] text-muted-foreground font-bold mb-3"><MapPin size={10}/>{tour.duration}</div>
                <p className="text-muted-foreground text-xs leading-relaxed font-medium flex-1">{tour.desc}</p>
                <button onClick={() => push({type:"tour",id:tour.key})} className="mt-4 w-full border-2 border-primary text-primary py-2.5 rounded-xl font-bold text-xs active:bg-primary active:text-primary-foreground transition-all">Learn More</button>
              </div>
            </div>
          ))}
          <div className="flex-shrink-0 w-1"/>
        </div>
        {/* Desktop */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8 px-6">
          {toursList.map((tour,i) => (
            <FadeIn key={tour.key} delay={i*120}>
              <div className="bg-card rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full">
                <div className="h-60 bg-muted overflow-hidden relative">
                  <img src={`https://images.unsplash.com/photo-${tour.img}?w=700&h=500&fit=crop&auto=format`} alt={tour.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">{tour.tag}</div>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3 mb-2"><h3 className="text-xl font-extrabold text-foreground">{tour.name}</h3><span className="text-xl font-black text-primary flex-shrink-0">{tour.price}</span></div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-bold mb-4"><MapPin size={11}/>{tour.duration}</div>
                  <p className="text-muted-foreground text-sm leading-relaxed font-medium flex-1">{tour.desc}</p>
                  <button onClick={() => push({type:"tour",id:tour.key})} className="mt-6 w-full border-2 border-primary text-primary py-3.5 rounded-2xl font-bold text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-200 active:scale-[0.99]">Learn More — See Full Details</button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── COMMUNITY IMPACT ─────────────────────────────────────────────────────────
const stats = [{ value:"340+", label:"English lessons given", icon:BookOpen },{ value:"80+", label:"Students supported annually", icon:Users },{ value:"1,200+", label:"Travelers hosted", icon:Globe },{ value:"12", label:"Partner families in village", icon:Heart }];
const impacts = [{ ImpactIcon:MessageCircle, title:"English Conversation", desc:"Travelers practice daily conversations with students — confidence that opens doors." },{ ImpactIcon:Package, title:"School Supply Donations", desc:"Guests contribute books, pens, and materials that keep classrooms running." },{ ImpactIcon:Globe, title:"Cultural Exchange", desc:"Every meal, story, and handshake plants a seed of global understanding." },{ ImpactIcon:Heart, title:"Building Friendships", desc:"Long after checkout, many guests stay in touch — some even return to volunteer." }];

function CommunityImpact() {
  return (
    <section id="impact" className="py-14 md:py-24 lg:py-32 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn><div className="text-center mb-10 md:mb-14">
          <span className="text-primary-foreground/60 font-bold text-xs sm:text-sm uppercase tracking-widest">Community Impact</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-primary-foreground mt-2 mb-3">Your stay makes a difference</h2>
          <p className="text-primary-foreground/70 max-w-xl mx-auto text-sm sm:text-base font-medium">Every night you spend at Fasay Garden directly funds the English learning program.</p>
        </div></FadeIn>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-8 sm:mb-14">
          {stats.map((s,i) => (<FadeIn key={s.label} delay={i*80}><div className="bg-white/10 backdrop-blur rounded-2xl sm:rounded-3xl p-5 sm:p-8 text-center border border-white/20"><s.icon className="mx-auto mb-3 text-primary-foreground/70" size={20}/><div className="text-3xl sm:text-4xl font-black text-primary-foreground mb-1">{s.value}</div><div className="text-primary-foreground/70 text-xs sm:text-sm font-semibold">{s.label}</div></div></FadeIn>))}
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {impacts.map((item,i) => (<FadeIn key={item.title} delay={i*70}><div className="bg-white/10 border border-white/20 rounded-2xl sm:rounded-3xl p-5 sm:p-7 hover:bg-white/15 transition-colors"><div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center mb-3 sm:mb-4"><item.ImpactIcon size={18} className="text-primary-foreground/80" strokeWidth={1.8}/></div><h3 className="text-primary-foreground font-extrabold text-sm sm:text-base mb-1.5">{item.title}</h3><p className="text-primary-foreground/70 text-xs sm:text-sm leading-relaxed font-medium">{item.desc}</p></div></FadeIn>))}
        </div>
      </div>
    </section>
  );
}

// ─── GALLERY ──────────────────────────────────────────────────────────────────
const galleryImages = [
  {id:"1693039880389-62840065382c",alt:"Kuang Si waterfall",span:"col-span-1 row-span-2"},
  {id:"1684918169953-088fe974b398",alt:"Fasay Garden courtyard",span:""},
  {id:"1490424660416-359912d314b3",alt:"English class",span:""},
  {id:"1594708764147-9739e5dcd385",alt:"Luang Prabang monk",span:"col-span-1 row-span-2"},
  {id:"1605126068617-2c7aba682230",alt:"Waterfall in forest",span:""},
  {id:"1768014246982-b6b35a5620b1",alt:"Village jungle walk",span:""},
  {id:"1684918176089-434f1f665b34",alt:"Garden canopy",span:""},
  {id:"1770463784922-0cc24ed4b01d",alt:"Travellers waiting",span:""},
];
function Gallery() {
  return (
    <section id="gallery" className="py-14 md:py-24 lg:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn><div className="text-center mb-8 md:mb-14"><span className="text-accent font-bold text-xs sm:text-sm uppercase tracking-widest">Gallery</span><h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mt-2">Glimpses of Fasay life</h2></div></FadeIn>
        <FadeIn delay={80}><div className="grid grid-cols-2 gap-2.5 md:hidden auto-rows-[160px] sm:auto-rows-[200px]">{galleryImages.map(img => (<div key={img.id} className="rounded-xl overflow-hidden bg-muted"><img src={`https://images.unsplash.com/photo-${img.id}?w=500&h=400&fit=crop&auto=format`} alt={img.alt} className="w-full h-full object-cover"/></div>))}</div></FadeIn>
        <FadeIn delay={80}><div className="hidden md:grid grid-cols-4 gap-4 auto-rows-[200px]">{galleryImages.map(img => (<div key={img.id} className={`rounded-2xl overflow-hidden bg-muted group cursor-pointer ${img.span}`}><img src={`https://images.unsplash.com/photo-${img.id}?w=600&h=500&fit=crop&auto=format`} alt={img.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/></div>))}</div></FadeIn>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
type Review = { name:string; origin:string; rating:number; text:string; avatar:string; color:string; photo?:string };
const defaultReviews: Review[] = [
  {name:"Sarah K.",  origin:"Germany",       rating:5,text:"Staying at Fasay Garden completely changed my trip. Chai introduced me to the kids and I ended up teaching English three evenings in a row.",avatar:"SK",color:"bg-primary"},
  {name:"Tom R.",    origin:"Australia",     rating:5,text:"I arrived for one night and stayed for a week. The local tour to Kuang Si with Chai was magical — far better than anything the tourist offices sell.",avatar:"TR",color:"bg-accent"},
  {name:"Yuki M.",   origin:"Japan",         rating:5,text:"The rooms are simple and beautiful, the food is incredible, and Chai's warmth makes you feel like family from day one.",avatar:"YM",color:"bg-[#6B8F6E]"},
  {name:"Elena V.",  origin:"France",        rating:5,text:"Fasay Garden is rare. It's not a hostel, it's a place where real human exchange happens.",avatar:"EV",color:"bg-primary"},
  {name:"James O.",  origin:"United Kingdom",rating:5,text:"Seeing those teenagers light up when they could communicate confidently — that's worth more than any amount of money.",avatar:"JO",color:"bg-accent"},
];
function ReviewCardSmall({t}:{t:Review}) {
  return (
    <div className="bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-xl transition-all flex flex-col h-full">
      <div className="flex items-center gap-1 mb-4">{Array.from({length:t.rating}).map((_,j)=><Star key={j} size={13} className="fill-amber-400 text-amber-400"/>)}</div>
      <p className="text-foreground/80 text-sm leading-relaxed font-medium mb-5 italic flex-1">"{t.text}"</p>
      {t.photo&&<div className="mb-4 rounded-xl overflow-hidden h-32 bg-muted"><img src={t.photo} alt={`Photo by ${t.name}`} className="w-full h-full object-cover"/></div>}
      <div className="flex items-center gap-3">
        {t.photo?<div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border-2 border-border"><img src={t.photo} alt={t.name} className="w-full h-full object-cover"/></div>:<div className={`w-10 h-10 rounded-full ${t.color} text-white flex items-center justify-center font-extrabold text-xs flex-shrink-0`}>{t.avatar}</div>}
        <div><div className="font-extrabold text-foreground text-sm">{t.name}</div><div className="text-xs text-muted-foreground font-semibold">{t.origin}</div></div>
      </div>
    </div>
  );
}
function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>(defaultReviews);
  const [cur, setCur] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [nrv, setNrv] = useState({name:"",origin:"",rating:5,text:"",photo:""});
  const [preview,setPreview]=useState<string|null>(null);
  const [done,setDone]=useState(false);
  const fileRef=useRef<HTMLInputElement>(null);
  const total=reviews.length;
  const prev=()=>setCur(c=>(c-1+total)%total);
  const next=()=>setCur(c=>(c+1)%total);
  const swipe=useSwipe(next,prev);
  const vis3=()=>Array.from({length:3},(_,i)=>reviews[(cur+i)%total]);

  const submit=(e:React.FormEvent)=>{
    e.preventDefault();
    const init=nrv.name.split(" ").map(w=>w[0]).join("").toUpperCase().slice(0,2);
    const cols=["bg-primary","bg-accent","bg-[#6B8F6E]"];
    setReviews(p=>[{name:nrv.name,origin:nrv.origin,rating:nrv.rating,text:nrv.text,photo:nrv.photo||undefined,avatar:init,color:cols[p.length%cols.length]},...p]);
    setCur(0);setDone(true);setNrv({name:"",origin:"",rating:5,text:"",photo:""});setPreview(null);
    setTimeout(()=>{setDone(false);setShowForm(false);},3000);
  };

  return (
    <section id="testimonials" className="py-14 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn><div className="text-center mb-8 md:mb-14">
          <span className="text-accent font-bold text-xs sm:text-sm uppercase tracking-widest">What Guests Say</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mt-2 mb-2">Stories from the garden</h2>
          <p className="text-muted-foreground text-sm font-medium">Stayed with us? We would love to hear your story.</p>
        </div></FadeIn>
        <div className="hidden lg:grid grid-cols-3 gap-6 mb-8">{vis3().map((t,i)=>(<div key={`${t.name}-${cur}-${i}`} style={{animation:"fadeSlideUp 0.4s ease both",animationDelay:`${i*70}ms`}}><ReviewCardSmall t={t}/></div>))}</div>
        <div className="lg:hidden mb-5" {...swipe} key={cur} style={{animation:"fadeSlideUp 0.35s ease both"}}><ReviewCardSmall t={reviews[cur]}/></div>
        <div className="flex items-center justify-center gap-4 mb-2">
          <button onClick={prev} className="w-11 h-11 rounded-full border-2 border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors active:scale-95"><ChevronLeft size={18}/></button>
          <div className="flex gap-2 flex-wrap justify-center max-w-[200px]">{reviews.map((_,i)=>(<button key={i} onClick={()=>setCur(i)} className={`h-2 rounded-full transition-all duration-300 ${i===cur?"w-8 bg-primary":"w-2 bg-border"}`}/>))}</div>
          <button onClick={next} className="w-11 h-11 rounded-full border-2 border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors active:scale-95"><ChevronRight size={18}/></button>
        </div>
        <p className="lg:hidden text-center text-xs text-muted-foreground font-medium mb-8">Swipe to browse</p>
        {!showForm&&<FadeIn><div className="text-center mt-6"><button onClick={()=>setShowForm(true)} className="inline-flex items-center gap-2 bg-secondary text-foreground border-2 border-border px-6 py-3.5 rounded-2xl font-bold text-sm hover:border-primary hover:text-primary transition-all w-full sm:w-auto justify-center active:scale-[0.99]"><Camera size={16}/>Share Your Experience</button></div></FadeIn>}
        {showForm&&<FadeIn><div className="max-w-2xl mx-auto mt-6 bg-card rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-10 border border-border">
          {done?(<div className="text-center py-8"><Heart className="text-primary mx-auto mb-3" size={28}/><h4 className="text-xl font-extrabold text-foreground mb-2">Thank you!</h4><p className="text-muted-foreground text-sm">Your review has been added. Kob jai!</p></div>):(
            <><div className="flex items-center justify-between mb-6"><h3 className="text-lg sm:text-xl font-extrabold text-foreground">Leave a Review</h3><button onClick={()=>setShowForm(false)} className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"><X size={18}/></button></div>
            <form onSubmit={submit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="block text-sm font-bold text-foreground mb-2">Your Name *</label><input required value={nrv.name} onChange={e=>setNrv(r=>({...r,name:e.target.value}))} placeholder="Sarah Keller" className="w-full bg-background border border-border rounded-2xl px-4 py-3.5 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"/></div>
                <div><label className="block text-sm font-bold text-foreground mb-2">Country</label><input value={nrv.origin} onChange={e=>setNrv(r=>({...r,origin:e.target.value}))} placeholder="Germany" className="w-full bg-background border border-border rounded-2xl px-4 py-3.5 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"/></div>
              </div>
              <div><label className="block text-sm font-bold text-foreground mb-2">Rating *</label><div className="flex gap-3">{[1,2,3,4,5].map(s=>(<button key={s} type="button" onClick={()=>setNrv(r=>({...r,rating:s}))} className="p-1 transition-transform hover:scale-125 active:scale-110"><Star size={30} className={s<=nrv.rating?"fill-amber-400 text-amber-400":"text-border"} strokeWidth={1.5}/></button>))}</div></div>
              <div><label className="block text-sm font-bold text-foreground mb-2">Your Story *</label><textarea required rows={4} value={nrv.text} onChange={e=>setNrv(r=>({...r,text:e.target.value}))} placeholder="Share what made your stay special..." className="w-full bg-background border border-border rounded-2xl px-4 py-3.5 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary resize-none"/></div>
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Add a Photo (optional)</label>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e=>{const f=e.target.files?.[0];if(!f)return;const u=URL.createObjectURL(f);setPreview(u);setNrv(r=>({...r,photo:u}));}}/>
                {preview?(<div className="relative rounded-2xl overflow-hidden h-40 cursor-pointer group" onClick={()=>fileRef.current?.click()}><img src={preview} alt="preview" className="w-full h-full object-cover"/><div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"><span className="text-white text-sm font-bold flex gap-2 items-center"><Upload size={15}/>Change</span></div></div>):(<button type="button" onClick={()=>fileRef.current?.click()} className="w-full h-24 border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center gap-2 text-muted-foreground hover:border-primary hover:text-primary transition-colors group active:scale-[0.99]"><div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center group-hover:bg-primary/10"><UserCircle2 size={18}/></div><span className="text-xs font-bold">Tap to upload a photo</span></button>)}
              </div>
              <button type="submit" className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary/90 active:scale-[0.99]"><Send size={14}/>Post My Review</button>
            </form></>
          )}
        </div></FadeIn>}
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function Contact() {
  const [form,setForm]=useState({name:"",email:"",message:""});
  const [sent,setSent]=useState(false);
  return (
    <section id="contact" className="py-14 md:py-24 lg:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn><div className="text-center mb-10 md:mb-14">
          <span className="text-accent font-bold text-xs sm:text-sm uppercase tracking-widest">Get in Touch</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mt-2 mb-3">We can't wait to meet you</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base font-medium">Chai usually replies within a few hours.</p>
        </div></FadeIn>
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-start">
          <FadeIn>
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-foreground mb-5">Ways to reach us</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {[{icon:MessageCircle,label:"WhatsApp / Line",value:"+856 20 5437 9966",color:"bg-green-100 text-green-700",href:"https://wa.me/85620543799660"},{icon:Facebook,label:"Facebook",value:"Fasay Gardens",color:"bg-blue-100 text-blue-700",href:"https://www.facebook.com/fasaygardens/"},{icon:Mail,label:"Email",value:"fasaygarden679@yahoo.com",color:"bg-amber-100 text-amber-700",href:"mailto:fasaygarden679@yahoo.com"},{icon:Phone,label:"Phone",value:"+856 20 5437 9966",color:"bg-primary/10 text-primary",href:"tel:+85620543799660"}].map(c=>(
                  <a key={c.label} href={c.href} className="flex items-center gap-4 bg-card rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow active:scale-[0.98]">
                    <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl ${c.color} flex items-center justify-center flex-shrink-0`}><c.icon size={19}/></div>
                    <div className="min-w-0"><div className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-0.5">{c.label}</div><div className="font-semibold text-foreground text-sm truncate">{c.value}</div></div>
                  </a>
                ))}
              </div>
              <div className="mt-6 rounded-2xl overflow-hidden bg-muted h-40 sm:h-44 relative shadow-inner">
                <img src="https://images.unsplash.com/photo-1593994603100-9cd7cb22aaf1?w=800&h=350&fit=crop&auto=format" alt="Near Fasay Garden" className="w-full h-full object-cover opacity-70"/>
                <div className="absolute inset-0 flex items-center justify-center"><div className="bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-2.5 text-center shadow-lg"><MapPin className="mx-auto text-primary mb-1" size={18}/><div className="font-extrabold text-foreground text-xs sm:text-sm">Fasay Garden</div><div className="text-[10px] sm:text-xs text-muted-foreground font-semibold">Near Kuang Si Waterfall · Luang Prabang</div></div></div>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={120}>
            <div className="bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-lg">
              <h3 className="text-lg sm:text-xl font-extrabold text-foreground mb-5">Send us a message</h3>
              {sent?(<div className="text-center py-10"><div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4"><Heart className="text-primary" size={26}/></div><h4 className="text-xl font-extrabold text-foreground mb-2">Message sent!</h4><p className="text-muted-foreground text-sm font-medium">Chai will get back to you very soon. Kob jai!</p></div>):(
                <form onSubmit={e=>{e.preventDefault();setSent(true);setForm({name:"",email:"",message:""});setTimeout(()=>setSent(false),5000);}} className="space-y-4">
                  {[{label:"Your Name",type:"text",key:"name" as const,ph:"Sarah Keller"},{label:"Email Address",type:"email",key:"email" as const,ph:"sarah@example.com"}].map(f=>(<div key={f.key}><label className="block text-sm font-bold text-foreground mb-2">{f.label}</label><input type={f.type} required value={form[f.key]} onChange={e=>setForm({...form,[f.key]:e.target.value})} placeholder={f.ph} className="w-full bg-background border border-border rounded-2xl px-4 py-3.5 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"/></div>))}
                  <div><label className="block text-sm font-bold text-foreground mb-2">Message</label><textarea required rows={5} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Hi Chai! I'd love to book a room for 4 nights in December..." className="w-full bg-background border border-border rounded-2xl px-4 py-3.5 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary resize-none"/></div>
                  <button type="submit" className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 hover:bg-primary/90 active:scale-[0.99]"><Send size={16}/>Send Message</button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const go=(e:React.MouseEvent<HTMLAnchorElement>,href:string)=>{e.preventDefault();smoothTo(href);};
  return (
    <footer className="bg-foreground text-primary-foreground py-12 sm:py-16 pb-24 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4"><div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-black text-xs">FG</div><span className="font-extrabold text-lg text-white">Fasay Garden</span></div>
            <p className="text-white/60 text-sm leading-relaxed font-medium max-w-xs mb-5">A community guesthouse and cultural exchange hub near Kuang Si Waterfall, Luang Prabang, Laos.</p>
            <div className="flex gap-3">{[Facebook,MessageCircle,Mail].map((Icon,i)=>(<button key={i} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-primary hover:text-white transition-all hover:scale-110 active:scale-95"><Icon size={16}/></button>))}</div>
          </div>
          <div>
            <h4 className="font-extrabold text-white text-xs uppercase tracking-widest mb-4">Explore</h4>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-y-2.5 gap-x-4">{navLinks.map(l=>(<li key={l.href}><a href={l.href} onClick={e=>go(e,l.href)} className="text-white/60 text-sm font-medium hover:text-white transition-colors">{l.label}</a></li>))}</ul>
          </div>
          <div>
            <h4 className="font-extrabold text-white text-xs uppercase tracking-widest mb-4">Find Us</h4>
            <div className="space-y-3 text-white/60 text-sm font-medium">
              <p className="flex items-start gap-2"><MapPin size={13} className="text-primary mt-0.5 flex-shrink-0"/>Ban Pha Nom Village, Near Kuang Si Waterfall, Luang Prabang, Laos</p>
              <a href="tel:+85620543799660" className="flex items-center gap-2 hover:text-white transition-colors"><Phone size={13} className="text-primary flex-shrink-0"/>+856 20 5437 9966</a>
              <a href="mailto:fasaygarden679@yahoo.com" className="flex items-center gap-2 hover:text-white transition-colors"><Mail size={13} className="text-primary flex-shrink-0"/>fasaygarden679@yahoo.com</a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs font-medium">© {new Date().getFullYear()} Fasay Garden. All rights reserved.</p>
          <p className="text-white/40 text-xs font-medium flex items-center gap-1.5">Made with <Heart size={10} className="text-rose-400 fill-rose-400"/> in Luang Prabang, Laos</p>
        </div>
      </div>
    </footer>
  );
}

// ─── SCHOOL VISITS ────────────────────────────────────────────────────────────
function SchoolVisits() {
  return (
    <section id="schools" className="py-14 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <FadeIn delay={100}>
            <div>
              <span className="inline-block text-accent font-bold text-xs sm:text-sm uppercase tracking-widest mb-3">Supporting Local Schools</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground leading-tight mb-5">Helping children in<br/>rural communities</h2>
              <div className="w-10 h-1 bg-primary rounded-full mb-6"/>
              <div className="space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed font-medium">
                <p>Every month, Chai and the Fasay Garden team visit primary schools 6–10 kilometres away — bringing pens, pencils, books, and student uniforms to children who need them most.</p>
                <p>If you'd like to help, bring supplies when you arrive or join us on the next school run. Every contribution — big or small — makes a real difference to children in the countryside.</p>
                <p>Can't come in person? Donate what you can and we'll send you photos of the children receiving your gifts.</p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { IconEl: School,    title: "Monthly visits",      desc: "To schools 6–10 km around Kuang Si" },
                  { IconEl: Gift,      title: "What we bring",       desc: "Books, pens, uniforms, sports equipment" },
                  { IconEl: HandHeart, title: "Join us",             desc: "Volunteer to come along on the next visit" },
                  { IconEl: GraduationCap, title: "English classes", desc: "Mon–Fri 5:00–7:30 PM · ~35 local students" },
                ].map(item => (
                  <div key={item.title} className="bg-secondary rounded-2xl p-4">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                      <item.IconEl size={17} className="text-primary" strokeWidth={1.8}/>
                    </div>
                    <div className="font-extrabold text-foreground text-sm mb-1">{item.title}</div>
                    <div className="text-xs text-muted-foreground font-medium leading-snug">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="relative w-full">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-muted aspect-[4/3]">
                <img src="https://images.unsplash.com/photo-1490424660416-359912d314b3?w=800&h=600&fit=crop&auto=format" alt="Children learning English at Fasay Garden" className="w-full h-full object-cover"/>
              </div>
              <div className="absolute bottom-4 right-4 bg-primary text-primary-foreground px-5 py-4 rounded-2xl shadow-xl max-w-[170px]">
                <div className="text-2xl font-black">35+</div>
                <div className="text-xs font-semibold opacity-90">Students in evening English classes every week</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── MAIN LANDING PAGE ────────────────────────────────────────────────────────
function MainPage() {
  return (
    <>
      <Navbar/>
      <Hero/>
      <OurStory/>
      <WhatYouCanDo/>
      <EnglishProgram/>
      <SchoolVisits/>
      <Rooms/>
      <LocalTours/>
      <CommunityImpact/>
      <Gallery/>
      <CommunityProfiles/>
      <Testimonials/>
      <Contact/>
      <Footer/>
      <MobileBookingBar/>
    </>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState<PageState>(null);
  const [transitioning, setTransitioning] = useState(false);
  const [pendingPage, setPendingPage] = useState<PageState>(null);

  useEffect(() => {
    document.title = "Fasay Garden — Stay. Learn. Connect. | Luang Prabang";
    document.documentElement.style.fontFamily = "'Nunito', sans-serif";
    const style = document.createElement("style");
    style.textContent = `.scrollbar-none::-webkit-scrollbar{display:none}`;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const push = (p: PageState) => {
    setTransitioning(true);
    setPendingPage(p);
    setTimeout(() => {
      setPage(p);
      setTransitioning(false);
    }, 220);
  };
  const pop = () => {
    setTransitioning(true);
    setTimeout(() => {
      setPage(null);
      setTransitioning(false);
      setTimeout(() => window.scrollTo({ top: document.documentElement.scrollTop }), 10);
    }, 220);
  };

  return (
    <NavCtx.Provider value={{ push }}>
      <div className="bg-background text-foreground" style={{ fontFamily: "'Nunito', sans-serif" }}>
        <div style={{ opacity: transitioning ? 0 : 1, transition: "opacity 0.22s ease" }}>
          <MainPage/>
          {page?.type === "tour"    && <TourDetailPage    id={page.id} onBack={pop}/>}
          {page?.type === "room"    && <RoomDetailPage    id={page.id} onBack={pop}/>}
          {page?.type === "profile" && <ProfileDetailPage id={page.id} onBack={pop}/>}
        </div>
      </div>
    </NavCtx.Provider>
  );
}
