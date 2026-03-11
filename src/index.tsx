import React, { useMemo, useState } from "react";
import {
  ShoppingCart,
  Search,
  Plus,
  Minus,
  Bell,
  Flame,
  Sandwich,
  Coffee,
  Store,
  MapPin,
  Receipt,
  Truck,
  Smartphone,
  Pencil,
  Trash2,
  Star,
  ClipboardList,
  Heart,
  Home,
  Clock3,
  Users,
  Printer,
  User,
  Info,
  MapPinned,
  CreditCard,
  ShieldCheck,
  ChevronLeft,
  PackageCheck,
  Bike,
  LogOut,
  Navigation,
  QrCode,
  Mail,
  Send,
  Settings,
  CheckCircle2,
  RotateCcw,
  Ban,
  BarChart3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialProducts = [
  {
    id: 1,
    name: "Kaşarlı Tost",
    price: 90,
    category: "Tostlar",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80",
    popular: true,
    featured: true,
    inStock: true,
    tags: ["Sıcak", "Çok Satan"],
    desc: "Bol kaşar, sıcak servis",
    isFavorite: true,
    options: [
      { label: "Çift Kaşar", price: 15 },
      { label: "Sucuk Ekle", price: 20 },
      { label: "Ketçap & Mayonez", price: 0 },
    ],
    rating: 4.8,
    stockCount: 18,
    showOnHomeCampaigns: true,
    campaignStart: "2026-03-01",
    campaignEnd: "2026-03-31",
    rewardPoints: 250,
  },
  {
    id: 2,
    name: "Sucuklu Tost",
    price: 110,
    category: "Tostlar",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80",
    popular: true,
    featured: false,
    inStock: true,
    tags: ["Büfe Klasiği"],
    desc: "Çift baskı, çıtır ekmek",
    isFavorite: false,
    options: [
      { label: "Ekstra Sucuk", price: 25 },
      { label: "Çift Kaşar", price: 15 },
      { label: "Turşu", price: 5 },
    ],
    rating: 4.7,
    stockCount: 14,
    showOnHomeCampaigns: false,
    campaignStart: "",
    campaignEnd: "",
    rewardPoints: 0
  },
  {
    id: 3,
    name: "Hamburger",
    price: 145,
    category: "Fast Food",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    popular: true,
    featured: true,
    inStock: true,
    tags: ["Doyurucu"],
    desc: "Patates opsiyonlu",
    isFavorite: true,
    isCombo: true,
    comboItems: ["Hamburger", "Patates", "Kutu İçecek"],
    options: [
      { label: "Ekstra Köfte", price: 35 },
      { label: "Cheddar", price: 20 },
    ],
    rating: 4.9,
    stockCount: 10,
    showOnHomeCampaigns: true,
    campaignStart: "2026-03-10",
    campaignEnd: "2026-03-25",
    rewardPoints: 400
  },
  {
    id: 4,
    name: "Ayran",
    price: 25,
    category: "İçecekler",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80",
    popular: false,
    featured: false,
    inStock: true,
    tags: ["Soğuk"],
    desc: "Soğuk günlük ayran",
    isFavorite: false,
    stockCount: 24,
    showOnHomeCampaigns: false,
    campaignStart: "",
    campaignEnd: "",
    rewardPoints: 80
  },
  {
    id: 5,
    name: "Kola",
    price: 35,
    category: "İçecekler",
    image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=900&q=80",
    popular: true,
    featured: false,
    inStock: true,
    tags: ["Hızlı Satış"],
    desc: "330 ml kutu",
    isFavorite: false,
    stockCount: 30,
    showOnHomeCampaigns: false,
    campaignStart: "",
    campaignEnd: "",
    rewardPoints: 100
  },
  {
    id: 6,
    name: "Cips",
    price: 40,
    category: "Atıştırmalıklar",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=900&q=80",
    popular: false,
    featured: false,
    inStock: true,
    tags: ["Atıştırmalık"],
    desc: "Farklı çeşitler",
    isFavorite: false,
    stockCount: 20,
    showOnHomeCampaigns: false,
    campaignStart: "",
    campaignEnd: "",
    rewardPoints: 120
  },
];

const categories = [
  { name: "Hepsi", icon: Store },
  { name: "Tostlar", icon: Sandwich },
  { name: "Fast Food", icon: Flame },
  { name: "İçecekler", icon: Coffee },
  { name: "Atıştırmalıklar", icon: ShoppingCart },
  { name: "Gel-Al", icon: QrCode },
];

const ownerStatuses = ["Yeni", "Onaylandı", "Hazırlanıyor", "Yolda", "Hazır", "Teslim Edildi", "İptal Edildi"];

const orderStatusMeta: Record<string, { label: string; desc: string; tone: string }> = {
  Yeni: { label: "Sipariş alındı", desc: "İşletmeye ulaştı ve sıraya alındı.", tone: "bg-blue-50 text-blue-700 ring-blue-100" },
  Onaylandı: { label: "Onaylandı", desc: "İşletme siparişi onayladı.", tone: "bg-indigo-50 text-indigo-700 ring-indigo-100" },
  Hazırlanıyor: { label: "Hazırlanıyor", desc: "Ürünlerin hazırlanıyor.", tone: "bg-amber-50 text-amber-700 ring-amber-100" },
  Yolda: { label: "Yolda", desc: "Siparişin yola çıktı.", tone: "bg-orange-50 text-orange-700 ring-orange-100" },
  Hazır: { label: "Hazır", desc: "Gel-Al siparişin teslime hazır.", tone: "bg-emerald-50 text-emerald-700 ring-emerald-100" },
  "Teslim Edildi": { label: "Teslim Edildi", desc: "Sipariş başarıyla tamamlandı.", tone: "bg-green-50 text-green-700 ring-green-100" },
  "İptal Edildi": { label: "İptal Edildi", desc: "Sipariş müşteri tarafından iptal edildi.", tone: "bg-red-50 text-red-700 ring-red-100" },
};

const defaultAddresses = [
  {
    id: 1,
    title: "Ev",
    city: "Kilis",
    district: "Merkez",
    neighborhood: "Mehmet Rıfat Kazancıoğlu",
    street: "Kilis Küçük Sanayi Sitesi",
    building: "No: 3",
    note: "Kapıyı çalınız",
  },
  {
    id: 2,
    title: "İş",
    city: "Kilis",
    district: "Merkez",
    neighborhood: "Sanayi",
    street: "7. Blok",
    building: "Dükkan 12",
    note: "Dükkana teslim",
  },
];

const initialProfile = {
  fullName: "Miraç Büfe Müşterisi",
  phone: "",
  email: "musteri@ornek.com",
  loyaltyPoints: 120,
};

const smtpDefaults = {
  host: "mail02.wafbone.com",
  port: "587",
  username: "mirac@kiliswebtasarim.com",
  password: "",
  fromName: "Miraç Büfe",
  fromEmail: "mirac@kiliswebtasarim.com",
};

const whatsappDefaults = {
  adminPhone: "905422290079",
  enabled: true,
  autoOpen: false,
  template: "Yeni sipariş {{order_no}}%0A{{customer}}%0A{{delivery_type}}%0AToplam: {{total}}%0AAdres: {{address}}%0AÜrünler: {{items}}%0ANot: {{note}}",
};

const brandLogo = "https://mirac.kiliswebtasarim.com/logo_mirac.png";
const defaultEmailApiUrl = "/api/send-email";
const adminEmail = "mirac@kiliswebtasarim.com";

const discountCoupons = [
  { code: "MIRAC10", type: "percent", amount: 10, label: "%10 indirim" },
  { code: "GECE25", type: "fixed", amount: 25, label: "25 TL gece indirimi" },
  { code: "TOST5", type: "fixed", amount: 5, label: "Tostlarda 5 TL indirim" },
];

const emailTemplates = [
  {
    key: "welcome",
    subject: "Miraç Büfe'ye hoş geldiniz",
    trigger: "Kayıt olunduğunda",
    preview:
      "Merhaba {{name}}, Miraç Büfe hesabınız oluşturuldu. Uygulamadan sipariş verebilir, adres kaydedebilir ve siparişlerinizi takip edebilirsiniz.",
  },
  {
    key: "reset-password",
    subject: "Şifre sıfırlama bağlantınız",
    trigger: "Şifre sıfırlama talebinde",
    preview:
      "Merhaba {{name}}, şifrenizi sıfırlamak için aşağıdaki bağlantıyı kullanın: {{reset_link}}. Bu bağlantı 15 dakika geçerlidir.",
  },
  {
    key: "order-created",
    subject: "Siparişiniz alındı #{{order_no}}",
    trigger: "Sipariş oluşturulduğunda",
    preview:
      "Siparişiniz başarıyla alındı. Sipariş No: {{order_no}}. Teslimat tipi: {{delivery_type}}. Toplam tutar: {{total}}. Hazırlık başladı.",
  },
  {
    key: "order-confirmed",
    subject: "Siparişiniz onaylandı #{{order_no}}",
    trigger: "İşletme siparişi onayladığında",
    preview:
      "Siparişiniz onaylandı. Ürünleriniz hazırlanıyor. Sipariş özeti: {{items}}. Tahmini süre: {{eta}}.",
  },
  {
    key: "order-on-the-way",
    subject: "Siparişiniz yolda #{{order_no}}",
    trigger: "Durum yolda olduğunda",
    preview:
      "Siparişiniz kurye tarafından yola çıkarıldı. Teslimat adresi: {{address}}. Tahmini varış: {{eta}}.",
  },
  {
    key: "order-ready",
    subject: "Siparişiniz hazır #{{order_no}}",
    trigger: "Durum hazır olduğunda",
    preview:
      "Siparişiniz hazır. Gel-Al seçtiyseniz şubeden teslim alabilirsiniz. Teslimat seçtiyseniz kurye en kısa sürede ulaşacak.",
  },
  {
    key: "order-delivered",
    subject: "Siparişiniz teslim edildi #{{order_no}}",
    trigger: "Durum teslim edildi olduğunda",
    preview:
      "Siparişiniz teslim edildi. Afiyet olsun. Deneyiminizi puanlamak için uygulamaya geri dönebilirsiniz.",
  },
  {
    key: "order-cancelled",
    subject: "Siparişiniz iptal edildi #{{order_no}}",
    trigger: "Sipariş iptal edilirse",
    preview:
      "Siparişiniz iptal edildi. Ödeme online alındıysa iade süreci başlatılacaktır. Destek için bizimle iletişime geçebilirsiniz.",
  },
];

function currency(value: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(value);
}

function emptyForm() {
  return {
    name: "",
    price: "",
    category: "Tostlar",
    image: "",
    desc: "",
    tags: "",
    campaign: "",
    campaignStart: "",
    campaignEnd: "",
    optionsText: "",
    rewardPoints: "0",
    showOnHomeCampaigns: false,
    stockCount: "10",
    popular: false,
    featured: false,
    inStock: true,
  };
}

function ScreenHeader({
  title,
  onBack,
  right,
}: {
  title: string;
  onBack?: () => void;
  right?: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[48px_1fr_auto] items-center bg-orange-500 px-4 py-4 text-white">
      <div className="flex justify-start">
        {onBack ? (
          <button onClick={onBack} aria-label="Geri" className="rounded-full p-1 hover:bg-white/10">
            <ChevronLeft className="h-6 w-6" />
          </button>
        ) : null}
      </div>
      <div className="px-2 text-center text-lg font-semibold">{title}</div>
      <div className="flex min-w-[88px] justify-end">{right}</div>
    </div>
  );
}

function BottomNav({
  active,
  setActive,
  cartCount,
  unreadNotifications,
}: {
  active: string;
  setActive: (key: string) => void;
  cartCount: number;
  unreadNotifications: number;
}) {
  const items = [
    { key: "home", label: "Anasayfa", icon: Home },
    { key: "products", label: "Ürünler", icon: Search },
    { key: "cart", label: "Sepetim", icon: ShoppingCart, badge: cartCount },
    { key: "notifications", label: "Bildirim", icon: Bell, badge: unreadNotifications },
    { key: "profile", label: "Hesabım", icon: User },
  ];

  return (
    <div className="sticky bottom-0 border-t border-zinc-200 bg-white px-2 py-2">
      <div className="grid grid-cols-5 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const selected = active === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setActive(item.key)}
              className={`relative flex flex-col items-center gap-1 rounded-2xl px-1 py-2 text-[11px] ${selected ? "text-orange-600" : "text-zinc-500"}`}
            >
              {item.badge ? (
                <div className="absolute -top-2 rounded-full bg-purple-700 px-2 py-0.5 text-[10px] text-white">
                  {item.badge}
                </div>
              ) : null}
              <Icon className={`h-5 w-5 ${selected ? "text-orange-600" : "text-zinc-500"}`} />
              <span className={selected ? "font-semibold" : ""}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function runSelfChecks() {
  console.assert(ownerStatuses.includes("Hazır"), "Hazır status missing");
  console.assert(categories.some((item) => item.name === "Tostlar"), "Tostlar category missing");
  console.assert(defaultAddresses.length > 0, "Default address missing");
  console.assert(emailTemplates.length >= 8, "Email templates missing");
}

export default function MiracBufeMobileApp() {
  runSelfChecks();

  const [products, setProducts] = useState(initialProducts);
  const [productForm, setProductForm] = useState(emptyForm());
  const [editingId, setEditingId] = useState<number | null>(null);
  const [adminSection, setAdminSection] = useState("dashboard");
  const [selectedTemplateKey, setSelectedTemplateKey] = useState("welcome");
  const [editableTemplates, setEditableTemplates] = useState(emailTemplates);
  const [businessSettings, setBusinessSettings] = useState({
    businessName: "Miraç Büfe",
    adminEmail,
    logo: brandLogo,
    deliveryFee: "20",
    bagFee: "2",
    workingHours: "09:00 - 02:00",
    minimumOrderTotal: "150",
    isOpen: true,
  });
  const [broadcastForm, setBroadcastForm] = useState({
    title: "",
    message: "",
    sendPhone: true,
    sendEmail: true,
  });
  const [homeBanners, setHomeBanners] = useState([
    {
      id: 1,
      title: "Siparişlerini uygulamadan takip et",
      subtitle: "Miraç Büfe",
      badge: "15-25 dk hazır",
      image: "https://mirac.kiliswebtasarim.com/logo_mirac.png",
      cta: "",
    },
    {
      id: 2,
      title: "Reklam Alanı",
      subtitle: "Buraya kampanya veya marka reklamı ekleyebilirsin",
      badge: "Sponsorlu Alan",
      image: "https://mirac.kiliswebtasarim.com/logo_mirac.png",
      cta: "Detayları Gör",
    },
  ]);
  const [productBanners, setProductBanners] = useState([
    {
      id: 1,
      title: "Ürünler Reklam Alanı",
      subtitle: "Favoriler altı sponsor alanı",
      badge: "Sponsorlu Alan",
      image: "https://mirac.kiliswebtasarim.com/logo_mirac.png",
      cta: "Detayları Gör",
    },
    {
      id: 2,
      title: "Özel Kampanya",
      subtitle: "Ürün listesi içi reklam alanı",
      badge: "Öne Çıkan Marka",
      image: "https://mirac.kiliswebtasarim.com/logo_mirac.png",
      cta: "İncele",
    },
  ]);

  const [appScreen, setAppScreen] = useState("login");
  const [bottomTab, setBottomTab] = useState("home");
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Hepsi");
  const [cart, setCart] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [profile, setProfile] = useState(initialProfile);
  const [addresses, setAddresses] = useState(defaultAddresses);
  const [selectedAddressId, setSelectedAddressId] = useState(1);
  const [loginEmail, setLoginEmail] = useState("mirac@kiliswebtasarim.com");
  const [loginPassword, setLoginPassword] = useState("");
  const [resetEmail, setResetEmail] = useState("mirac@kiliswebtasarim.com");
  const [registerForm, setRegisterForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [deliveryType, setDeliveryType] = useState("delivery");
  const [paymentMethod, setPaymentMethod] = useState("cash-door");
  const [paymentProvider, setPaymentProvider] = useState("paytr");
  const [note, setNote] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<any | null>(null);
  const [cartItemNotes, setCartItemNotes] = useState<Record<number, string>>({});
  const [currentOrderId, setCurrentOrderId] = useState<number | null>(null);
  const [orderDetailReturnTo, setOrderDetailReturnTo] = useState("main");
  const [orderRatings, setOrderRatings] = useState<Record<number, number>>({});
  const [orderFilter, setOrderFilter] = useState("all");
  const [prepMode, setPrepMode] = useState<"normal" | "busy">("normal");
  const [liveOrdersPage, setLiveOrdersPage] = useState(1);
  const [expandedLiveOrderIds, setExpandedLiveOrderIds] = useState<number[]>([]);
  const [scheduledCampaignAt, setScheduledCampaignAt] = useState("");
  const [orderCounter, setOrderCounter] = useState(104);
  const [orders, setOrders] = useState<any[]>([
    {
      id: 1,
      orderNumber: 103,
      customerName: "Miraç Büfe Müşterisi",
      customerPhone: "musteri@ornek.com",
      deliveryType: "delivery",
      paymentMethod: "cash-door",
      paymentLabel: "Kapıda Nakit",
      status: "Yolda",
      total: 165,
      subtotal: 150,
      deliveryFee: 15,
      bagFee: 0,
      discount: 0,
      note: "Sanayi girişi",
      addressText: "Mehmet Rıfat Kazancıoğlu, Kilis Küçük Sanayi Sitesi, No: 3",
      createdAt: "12:10",
      items: [
        { id: 1, name: "Kaşarlı Tost", qty: 1, price: 90 },
        { id: 4, name: "Ayran", qty: 1, price: 25 },
        { id: 5, name: "Kola", qty: 1, price: 35 },
      ],
    },
  ]);

  const [addressForm, setAddressForm] = useState({
    title: "Ev",
    city: "Kilis",
    district: "Merkez",
    neighborhood: "",
    street: "",
    building: "",
    note: "",
  });
  const [editingAddressId, setEditingAddressId] = useState<number | null>(null);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Sipariş #103 yolda",
      message: "Kurye siparişini çıkardı. Tahmini varış 15 dk.",
      time: "12:12",
      read: false,
      type: "order",
    },
    {
      id: 2,
      title: "Hoş geldin",
      message: "Miraç Büfe uygulamasında kampanyaları takip edebilirsin.",
      time: "11:45",
      read: true,
      type: "system",
    },
  ]);

  const [emailNotificationsEnabled, setEmailNotificationsEnabled] = useState(true);
  const [smtpSettings, setSmtpSettings] = useState(smtpDefaults);
  const [emailApiUrl, setEmailApiUrl] = useState(defaultEmailApiUrl);
  const [emailSending, setEmailSending] = useState(false);
  const [whatsAppSettings, setWhatsAppSettings] = useState(whatsappDefaults);
  const [whatsAppLogs, setWhatsAppLogs] = useState<any[]>([
    {
      id: 1,
      title: "WhatsApp sipariş bildirimi hazır",
      detail: "Yeni siparişlerde işletme hattına hazır mesaj linki oluşturulur.",
      time: "12:25",
      url: "",
    },
  ]);
  const [phoneNotificationsEnabled, setPhoneNotificationsEnabled] = useState({
    customer: true,
    admin: true,
  });
  const [phoneNotificationLogs, setPhoneNotificationLogs] = useState<any[]>([
    {
      id: 1,
      audience: "admin",
      title: "Telefon bildirimi sistemi hazır",
      detail: "Admin ve müşteri için ayrı cihaz bildirimi mantığı aktif edildi.",
      time: "12:22",
    },
  ]);
  const [emailLogs, setEmailLogs] = useState<any[]>([
    {
      id: 1,
      type: "info",
      title: "Mail sistemi hazır",
      detail: "SMTP ayarları girildiğinde test mailleri backend endpoint üzerinden gönderilecek.",
      time: "12:20",
    },
  ]);

  const selectedAddress = addresses.find((item) => item.id === selectedAddressId) || addresses[0];
  const isAdminUser = (profile.email || loginEmail).trim().toLowerCase() === adminEmail;

  const isCampaignCurrentlyActive = (item: any) => {
    if (!item?.campaign) return false;
    if (!item?.campaignStart && !item?.campaignEnd) return true;
    const today = new Date().toISOString().slice(0, 10);
    const startsOk = !item?.campaignStart || item.campaignStart <= today;
    const endsOk = !item?.campaignEnd || item.campaignEnd >= today;
    return startsOk && endsOk;
  };

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((p) => {
      const categoryOk = activeCategory === "Hepsi" || activeCategory === "Gel-Al" || p.category === activeCategory;
      const queryOk = p.name.toLowerCase().includes(query.toLowerCase());
      return categoryOk && queryOk;
    });

    return filtered.sort((a, b) => {
      const rank = (item: any) => {
        if (item.inStock === false) return 2;
        if (item.popular) return 0;
        return 1;
      };
      const ra = rank(a);
      const rb = rank(b);
      if (ra !== rb) return ra - rb;
      return a.name.localeCompare(b.name, "tr");
    });
  }, [products, activeCategory, query]);

  const ownerStats = useMemo(() => {
    const popularCount = products.filter((item) => item.popular).length;
    const featuredCount = products.filter((item) => item.featured).length;
    const activeOrders = orders.filter((item) => !["Teslim Edildi", "İptal Edildi"].includes(item.status)).length;
    const unreadNotifications = notifications.filter((item) => !item.read).length;
    const outOfStockCount = products.filter((item) => item.inStock === false).length;
    return {
      totalProducts: products.length,
      popularCount,
      featuredCount,
      activeOrders,
      unreadNotifications,
      outOfStockCount,
    };
  }, [products, orders, notifications]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  const deliveryFee = deliveryType === "delivery" && subtotal > 0 ? 20 : 0;
  const bagFee = subtotal > 0 ? 2 : 0;
  const paymentDiscount = paymentProvider === "iyzico" && paymentMethod === "online" ? 5 : 0;
  const couponDiscount = appliedCoupon
    ? appliedCoupon.type === "percent"
      ? Math.round((subtotal * appliedCoupon.amount) / 100)
      : appliedCoupon.amount
    : 0;
  const discount = paymentDiscount + couponDiscount;
  const total = Math.max(0, subtotal + deliveryFee + bagFee - discount);
  const minimumOrderTotal = Number(businessSettings.minimumOrderTotal || 0);
  const belowMinimumForDelivery = deliveryType === "delivery" && subtotal > 0 && subtotal < minimumOrderTotal;
  const estimatedPrepTime = prepMode === "busy" ? "30-40 dk" : deliveryType === "pickup" ? "15-20 dk" : "15-25 dk";

  const filteredAdminOrders = orders.filter((order) => {
    if (orderFilter === "active") return !["Teslim Edildi", "İptal Edildi"].includes(order.status);
    if (orderFilter === "completed") return ["Teslim Edildi", "İptal Edildi"].includes(order.status);
    if (orderFilter === "pickup") return order.deliveryType === "pickup";
    return true;
  });

  const reportStats = useMemo(() => {
    const completedOrders = orders.filter((order) => order.status === "Teslim Edildi");
    const totalRevenue = completedOrders.reduce((sum, order) => sum + order.total, 0);
    const paymentSummary = orders.reduce((acc: Record<string, number>, order) => {
      acc[order.paymentLabel] = (acc[order.paymentLabel] || 0) + 1;
      return acc;
    }, {});
    const productSales = orders.reduce((acc: Record<string, number>, order) => {
      order.items.forEach((item: any) => {
        acc[item.name] = (acc[item.name] || 0) + item.qty;
      });
      return acc;
    }, {});
    const topProducts = Object.entries(productSales)
      .sort((a, b) => Number(b[1]) - Number(a[1]))
      .slice(0, 5);
    return {
      totalOrders: orders.length,
      completedOrders: completedOrders.length,
      cancelledOrders: orders.filter((order) => order.status === "İptal Edildi").length,
      totalRevenue,
      paymentSummary,
      topProducts,
    };
  }, [orders]);

  const loyaltyTier = profile.loyaltyPoints >= 500 ? "Gold" : profile.loyaltyPoints >= 250 ? "Silver" : "Bronze";
  const loyaltyProgress = loyaltyTier === "Gold" ? 100 : loyaltyTier === "Silver" ? Math.min(100, Math.round((profile.loyaltyPoints / 500) * 100)) : Math.min(100, Math.round((profile.loyaltyPoints / 250) * 100));
  const favoriteProducts = products.filter((item) => item.isFavorite);

  const customerSummary = Object.values(
    orders.reduce((acc: Record<string, any>, order) => {
      const key = order.customerPhone || order.customerName;
      if (!acc[key]) {
        acc[key] = { name: order.customerName, contact: order.customerPhone, count: 0, total: 0 };
      }
      acc[key].count += 1;
      acc[key].total += order.total;
      return acc;
    }, {}),
  );

  const handleFormChange = (field: string, value: any) => setProductForm((prev) => ({ ...prev, [field]: value }));

  const getVariantRows = () =>
    (productForm.optionsText || "")
      .split(String.fromCharCode(10))
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [labelPart, pricePart] = line.split("|");
        return {
          label: (labelPart || "").trim(),
          price: (pricePart || "0").trim(),
        };
      });

  const syncVariantRows = (rows: { label: string; price: string }[]) => {
    const nextText = rows
      .map((row) => ({ label: row.label.trim(), price: String(row.price || "0").trim() }))
      .filter((row) => row.label)
      .map((row) => `${row.label}|${row.price || "0"}`)
      .join(String.fromCharCode(10));
    handleFormChange("optionsText", nextText);
  };

  const updateVariantRow = (index: number, field: "label" | "price", value: string) => {
    const rows = getVariantRows();
    while (rows.length <= index) rows.push({ label: "", price: "0" });
    rows[index] = { ...rows[index], [field]: value };
    syncVariantRows(rows);
  };

  const addVariantRow = () => {
    const rows = getVariantRows();
    rows.push({ label: "", price: "0" });
    syncVariantRows(rows);
  };

  const removeVariantRow = (index: number) => {
    const rows = getVariantRows().filter((_, rowIndex) => rowIndex !== index);
    syncVariantRows(rows);
  };

  const resetProductForm = () => {
    setProductForm(emptyForm());
    setEditingId(null);
  };

  const cancelOrder = (orderId: number) => {
    const targetOrder = orders.find((order) => order.id === orderId);
    if (!targetOrder || !["Yeni", "Onaylandı", "Hazırlanıyor"].includes(targetOrder.status)) return;
    setOrders((prev) => prev.map((order) => (order.id === orderId ? { ...order, status: "İptal Edildi" } : order)));
    targetOrder.items.forEach((item: any) => {
      setProducts((prev) => prev.map((product) => product.id === item.id ? { ...product, stockCount: (product.stockCount || 0) + item.qty, inStock: true } : product));
    });
    pushInAppNotification(`Sipariş #${targetOrder.orderNumber} iptal edildi`, "Siparişin iptal edildi.", "order");
    sendRealEmail("order-cancelled", targetOrder.customerPhone, {
      order_no: String(targetOrder.orderNumber),
      delivery_type: targetOrder.deliveryType === "pickup" ? "Gel-Al" : "Teslimat",
      total: currency(targetOrder.total),
      items: targetOrder.items.map((item: any) => `${item.qty}x ${item.name}`).join(", "),
      eta: "",
      address: targetOrder.addressText,
      name: targetOrder.customerName,
      reset_link: "",
    });
  };

  const reorderItems = (order: any) => {
    const rebuiltCart = order.items
      .map((oldItem: any) => {
        const currentProduct = products.find((product) => product.id === oldItem.id);
        if (!currentProduct || currentProduct.inStock === false || (currentProduct.stockCount || 0) <= 0) return null;
        return {
          ...currentProduct,
          qty: Math.min(oldItem.qty, currentProduct.stockCount || oldItem.qty),
        };
      })
      .filter(Boolean);
    setCart(rebuiltCart as any[]);
    setBottomTab("cart");
    setAppScreen("main");
    pushInAppNotification("Sipariş tekrar sepete eklendi", `#${order.orderNumber} siparişindeki ürünler sepete taşındı.`, "order");
  };

  const handleSaveProduct = () => {
    if (!productForm.name.trim() || !productForm.price || !productForm.category.trim()) return;

    const parsedOptions = productForm.optionsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [labelPart, pricePart] = line.split("|");
        const label = (labelPart || "").trim();
        const price = Number((pricePart || "0").trim());
        return label ? { label, price: Number.isNaN(price) ? 0 : price } : null;
      })
      .filter(Boolean) as { label: string; price: number }[];

    const normalizedProduct = {
      id: editingId ?? Date.now(),
      name: productForm.name.trim(),
      price: Number(productForm.price),
      category: productForm.category.trim(),
      image:
        productForm.image.trim() ||
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
      desc: productForm.desc.trim(),
      tags: productForm.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      options: parsedOptions,
      rewardPoints: Number(productForm.rewardPoints || 0),
      campaign: productForm.campaign || "",
      campaignStart: productForm.campaignStart || "",
      campaignEnd: productForm.campaignEnd || "",
      showOnHomeCampaigns: productForm.showOnHomeCampaigns,
      stockCount: Number(productForm.stockCount || 0),
      popular: productForm.popular,
      featured: productForm.featured,
      inStock: productForm.inStock && Number(productForm.stockCount || 0) > 0,
    };

    setProducts((prev) =>
      editingId ? prev.map((item) => (item.id === editingId ? normalizedProduct : item)) : [normalizedProduct, ...prev],
    );
    resetProductForm();
  };

  const handleEditProduct = (product: any) => {
    setEditingId(product.id);
    setProductForm({
      name: product.name,
      price: String(product.price),
      category: product.category,
      image: product.image || "",
      desc: product.desc,
      tags: (product.tags || []).join(", "),
      campaign: product.campaign || "",
      campaignStart: product.campaignStart || "",
      campaignEnd: product.campaignEnd || "",
      optionsText: (product.options || []).map((option: any) => `${option.label}|${option.price}`).join("\n"),
      rewardPoints: String(product.rewardPoints ?? 0),
      showOnHomeCampaigns: product.showOnHomeCampaigns || false,
      stockCount: String(product.stockCount ?? 0),
      popular: product.popular,
      featured: product.featured,
      inStock: product.inStock ?? true,
    });
  };

  const handleDeleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
    setCart((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) resetProductForm();
  };

  const addToCart = (product: any) => {
    if (product.inStock === false || (product.stockCount || 0) <= 0) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const toggleFavorite = (id: number) => {
    setProducts((prev) => prev.map((item) => (item.id === id ? { ...item, isFavorite: !item.isFavorite } : item)));
  };

  const applyCoupon = () => {
    const normalized = couponCode.trim().toUpperCase();
    const found = discountCoupons.find((item) => item.code === normalized);
    if (!found) {
      pushInAppNotification("Kupon bulunamadı", `${normalized || "Kupon"} geçerli değil.`, "system");
      setAppliedCoupon(null);
      return;
    }
    setAppliedCoupon(found);
    pushInAppNotification("Kupon uygulandı", `${found.code} kuponu sepete uygulandı.`, "system");
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
  };

  const updateCartItemNote = (id: number, value: string) => {
    setCartItemNotes((prev) => ({ ...prev, [id]: value }));
  };

  const toggleExtra = (label: string) => {
    setSelectedExtras((prev) => (prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]));
  };

  const openProductConfigurator = (product: any) => {
    setSelectedProduct(product);
    setSelectedExtras([]);
  };

  const quickAddProduct = (product: any) => {
    if (product.inStock === false || (product.stockCount || 0) <= 0) return;
    if ((product.options && product.options.length > 0) || product.isCombo) {
      openProductConfigurator(product);
      return;
    }
    addToCart(product);
    pushInAppNotification(`${product.name} sepete eklendi`, "Ürün sepetine başarıyla eklendi.", "system");
  };

  const confirmConfiguredProduct = () => {
    if (!selectedProduct) return;
    const extras = (selectedProduct.options || []).filter((opt: any) => selectedExtras.includes(opt.label));
    const extraTotal = extras.reduce((sum: number, item: any) => sum + item.price, 0);
    const configuredProduct = {
      ...selectedProduct,
      price: selectedProduct.price + extraTotal,
      selectedOptions: extras,
    };
    addToCart(configuredProduct);
    setSelectedProduct(null);
    setSelectedExtras([]);
  };

  const printOrderReceipt = (order: any) => {
    const receiptWindow = window.open("", "_blank", "width=420,height=700");
    if (!receiptWindow) return;
    receiptWindow.document.write(`
      <html><head><title>Sipariş #${order.orderNumber}</title></head><body style="font-family:Arial;padding:24px;">
      <h2>Miraç Büfe</h2>
      <p><strong>Sipariş:</strong> #${order.orderNumber}</p>
      <p><strong>Müşteri:</strong> ${order.customerName}</p>
      <p><strong>Durum:</strong> ${order.status}</p>
      <hr/>
      ${order.items.map((item: any) => `<div style="display:flex;justify-content:space-between;margin:8px 0;"><span>${item.qty}x ${item.name}${item.note ? ` - ${item.note}` : ""}</span><span>${item.qty * item.price} TL</span></div>`).join("")}
      <hr/>
      <div style="display:flex;justify-content:space-between;"><strong>Toplam</strong><strong>${order.total} TL</strong></div>
      </body></html>
    `);
    receiptWindow.document.close();
    receiptWindow.print();
  };

  const updateQty = (id: number, type: "inc" | "dec") => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: type === "inc" ? item.qty + 1 : item.qty - 1 } : item))
        .filter((item) => item.qty > 0),
    );
  };

  const resetAddressForm = () => {
    setAddressForm({
      title: "Ev",
      city: "Kilis",
      district: "Merkez",
      neighborhood: "",
      street: "",
      building: "",
      note: "",
    });
    setEditingAddressId(null);
  };

  const startAddressEdit = (address: any) => {
    setEditingAddressId(address.id);
    setAddressForm({
      title: address.title || "",
      city: address.city || "",
      district: address.district || "",
      neighborhood: address.neighborhood || "",
      street: address.street || "",
      building: address.building || "",
      note: address.note || "",
    });
    setAppScreen("address-edit");
  };

  const startNewAddress = () => {
    resetAddressForm();
    setAppScreen("address-edit");
  };

  const saveAddress = () => {
    if (editingAddressId) {
      setAddresses((prev) => prev.map((item) => (item.id === editingAddressId ? { ...item, ...addressForm } : item)));
      setSelectedAddressId(editingAddressId);
    } else {
      const newAddress = { id: Date.now(), ...addressForm };
      setAddresses((prev) => [newAddress, ...prev]);
      setSelectedAddressId(newAddress.id);
    }
    resetAddressForm();
    setAppScreen("addresses");
  };

  const pushInAppNotification = (title: string, message: string, type = "system") => {
    const newNotification = {
      id: Date.now(),
      title,
      message,
      time: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
      read: false,
      type,
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const updateSmtpField = (field: string, value: string) => {
    setSmtpSettings((prev) => ({ ...prev, [field]: value }));
  };

  const renderTemplatePreview = (templateKey: string, variables: Record<string, string>) => {
    const template = editableTemplates.find((item) => item.key === templateKey);
    if (!template) return { subject: "", body: "" };
    const replaceVars = (text: string) =>
      Object.entries(variables).reduce((acc, [key, value]) => acc.replaceAll(`{{${key}}}`, value), text);
    return {
      subject: replaceVars(template.subject),
      body: replaceVars(template.preview),
    };
  };

  const addEmailLog = (title: string, detail: string, type: "success" | "error" | "info" = "info") => {
    setEmailLogs((prev) => [
      {
        id: Date.now(),
        type,
        title,
        detail,
        time: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
      },
      ...prev,
    ]);
  };

  const sendCustomEmail = async (recipientEmail: string, subject: string, body: string) => {
    if (!recipientEmail) {
      addEmailLog("Mail gönderilemedi", "Alıcı e-posta adresi boş.", "error");
      return;
    }

    setEmailSending(true);
    try {
      const response = await fetch(emailApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          smtp: smtpSettings,
          to: recipientEmail,
          subject,
          html: `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.7"><h2>${subject}</h2><p>${body}</p></div>`,
        }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      addEmailLog("Kampanya maili gönderildi", `${recipientEmail} adresine ${subject} gönderildi.`, "success");
    } catch (error: any) {
      addEmailLog("Kampanya maili gönderilemedi", `${recipientEmail} adresine gönderim başarısız. Hata: ${error?.message || "Bilinmiyor"}`, "error");
    } finally {
      setEmailSending(false);
    }
  };

  const pushPhoneNotification = (audience: "customer" | "admin", title: string, detail: string) => {
    if (!phoneNotificationsEnabled[audience]) return;
    setPhoneNotificationLogs((prev) => [
      {
        id: Date.now() + Math.random(),
        audience,
        title,
        detail,
        time: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
      },
      ...prev,
    ]);
  };

  const buildWhatsAppUrl = (message: string) => {
    const normalizedPhone = String(whatsAppSettings.adminPhone || "")
      .split("")
      .filter((char) => char >= "0" && char <= "9")
      .join("");
    if (!normalizedPhone) return "";
    return "https://wa.me/" + normalizedPhone + "?text=" + message;
  };

  const sendWhatsAppOrderNotification = (order: any) => {
    if (!whatsAppSettings.enabled) return;
    const noteText = order.note?.trim() ? order.note : "Yok";
    const templateMessage = whatsAppSettings.template
      .replaceAll("{{order_no}}", String(order.orderNumber))
      .replaceAll("{{customer}}", order.customerName)
      .replaceAll("{{delivery_type}}", order.deliveryType === "pickup" ? "Gel-Al" : "Teslimat")
      .replaceAll("{{total}}", currency(order.total))
      .replaceAll("{{address}}", order.addressText)
      .replaceAll("{{items}}", order.items.map((item: any) => String(item.qty) + "x " + item.name).join(", "))
      .replaceAll("{{note}}", noteText);
    const url = buildWhatsAppUrl(templateMessage);
    setWhatsAppLogs((prev) => [
      {
        id: Date.now(),
        title: "Yeni sipariş #" + String(order.orderNumber),
        detail: order.customerName + " • " + currency(order.total),
        time: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
        url,
      },
      ...prev,
    ]);
    pushInAppNotification("WhatsApp sipariş bildirimi hazır", "Sipariş #" + String(order.orderNumber) + " için işletme hattına mesaj linki oluşturuldu.", "system");
    if (whatsAppSettings.autoOpen && url && typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const sendWhatsAppTestMessage = () => {
    const url = buildWhatsAppUrl("Miraç Büfe test bildirimi%0AWhatsApp sipariş sistemi aktif.");
    setWhatsAppLogs((prev) => [
      {
        id: Date.now(),
        title: "WhatsApp test mesajı",
        detail: "İşletme hattı için test linki oluşturuldu.",
        time: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
        url,
      },
      ...prev,
    ]);
    if (url && typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const sendRealEmail = async (templateKey: string, recipientEmail: string, variables: Record<string, string>) => {
    if (!recipientEmail) {
      addEmailLog("Mail gönderilemedi", "Alıcı e-posta adresi boş.", "error");
      return;
    }

    const preview = renderTemplatePreview(templateKey, variables);
    setEmailSending(true);
    try {
      const response = await fetch(emailApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          smtp: smtpSettings,
          to: recipientEmail,
          subject: preview.subject,
          html: `<div style=\"font-family:Arial,sans-serif;font-size:14px;line-height:1.6\"><h2>${preview.subject}</h2><p>${preview.body}</p></div>`,
          templateKey,
          variables,
        }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      addEmailLog("Mail gönderildi", `${recipientEmail} adresine ${preview.subject} gönderildi.`, "success");
      pushInAppNotification("E-posta gönderildi", `${recipientEmail} adresine ${preview.subject} maili gönderildi.`, "system");
    } catch (error: any) {
      addEmailLog(
        "Mail gönderilemedi",
        `${recipientEmail} adresine gönderim başarısız. Backend endpoint gerekli. Hata: ${error?.message || "Bilinmiyor"}`,
        "error",
      );
    } finally {
      setEmailSending(false);
    }
  };

  const sendBroadcastCampaign = async () => {
    const title = broadcastForm.title.trim();
    const message = broadcastForm.message.trim();
    if (!title || !message) return;

    const recipients = [...new Set(orders.map((order) => order.customerPhone).filter(Boolean).concat(profile.email ? [profile.email] : []))];

    if (broadcastForm.sendPhone) {
      recipients.forEach(() => {
        pushPhoneNotification("customer", title, message);
      });
      pushPhoneNotification("admin", `Kampanya yayını: ${title}`, "Toplu telefon bildirimi gönderim akışı başlatıldı.");
    }

    if (broadcastForm.sendEmail) {
      for (const email of recipients) {
        await sendCustomEmail(email, title, message);
      }
    }

    pushInAppNotification("Kampanya yayını oluşturuldu", `${title} başlıklı kampanya tüm kullanıcılara gönderim akışına alındı.`, "system");
    setBroadcastForm({ title: "", message: "", sendPhone: true, sendEmail: true });
  };

  const submitOrder = () => {
    if (!cart.length || belowMinimumForDelivery) return;
    const nextOrderNumber = orderCounter + 1;
    setOrderCounter(nextOrderNumber);

    const paymentLabelMap: Record<string, string> = {
      online: `Online ${paymentProvider === "paytr" ? "PayTR" : "iyzico"}`,
      "cash-door": "Kapıda Nakit",
      "card-door": "Kapıda Kart",
    };

    const createdOrder = {
      id: Date.now(),
      orderNumber: nextOrderNumber,
      customerName: profile.fullName,
      customerPhone: profile.email,
      deliveryType,
      paymentMethod,
      paymentLabel: paymentLabelMap[paymentMethod],
      status: deliveryType === "pickup" ? "Hazır" : "Yeni",
      total,
      subtotal,
      deliveryFee,
      bagFee,
      discount,
      note,
      addressText:
        deliveryType === "pickup"
          ? "Gel-Al sipariş"
          : `${selectedAddress?.title || "Adres"} • ${selectedAddress?.neighborhood || ""} ${selectedAddress?.street || ""} ${selectedAddress?.building || ""}`,
      createdAt: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
      items: cart.map((item) => ({ id: item.id, name: item.name, qty: item.qty, price: item.price, note: cartItemNotes[item.id] || "" })),
    };

    setOrders((prev) => [createdOrder, ...prev]);
    const earnedPoints = Math.max(5, Math.floor(total / 10));
    setProfile((prev) => ({ ...prev, loyaltyPoints: (prev.loyaltyPoints || 0) + earnedPoints }));
    setProducts((prev) => prev.map((product) => {
      const orderedItem = cart.find((item) => item.id === product.id);
      if (!orderedItem) return product;
      const nextStock = Math.max(0, (product.stockCount || 0) - orderedItem.qty);
      return { ...product, stockCount: nextStock, inStock: nextStock > 0 };
    }));
    pushPhoneNotification(
      "customer",
      `Sipariş #${nextOrderNumber} alındı`,
      deliveryType === "pickup" ? "Gel-Al siparişin hazırlanıyor." : "Siparişin hazırlanıyor, durum değiştikçe telefon bildirimi alacaksın.",
    );
    pushPhoneNotification(
      "admin",
      `Yeni sipariş #${nextOrderNumber}`,
      `${profile.fullName || "Müşteri"} tarafından yeni sipariş bırakıldı.`,
    );
    sendWhatsAppOrderNotification(createdOrder);
    sendRealEmail("order-created", profile.email, {
      order_no: String(nextOrderNumber),
      delivery_type: deliveryType === "pickup" ? "Gel-Al" : "Teslimat",
      total: currency(total),
      items: cart.map((item) => `${item.qty}x ${item.name}`).join(", "),
      eta: deliveryType === "pickup" ? "15-20 dk" : "15-25 dk",
      address: deliveryType === "pickup" ? "Miraç Büfe Şubesi" : `${selectedAddress?.street || ""} ${selectedAddress?.building || ""}`,
      name: profile.fullName || "Müşteri",
      reset_link: "",
    });
    pushInAppNotification(
      `+${Math.max(5, Math.floor(total / 10))} sadakat puanı kazandın`,
      `Siparişinle birlikte hesabına yeni puan eklendi. Toplam puanın: ${(profile.loyaltyPoints || 0) + Math.max(5, Math.floor(total / 10))}`,
      "system",
    );
    pushInAppNotification(
      `Sipariş #${nextOrderNumber} oluşturuldu`,
      deliveryType === "pickup"
        ? "Gel-Al siparişin alındı. Hazır olduğunda uygulama içinden bildirim göndereceğiz."
        : "Siparişin alındı. Hazırlık ve teslimat durumlarını uygulama içinden takip edebilirsin.",
      "order",
    );
    setCurrentOrderId(createdOrder.id);
    setCart([]);
    setCartItemNotes({});
    setAppliedCoupon(null);
    setCouponCode("");
    setNote("");
    setBottomTab("home");
    setAppScreen("success");
  };

  const updateOrderStatus = (id: number, status: string) => {
    const targetOrder = orders.find((order) => order.id === id);
    setOrders((prev) => prev.map((order) => (order.id === id ? { ...order, status } : order)));
    if (targetOrder) {
      pushInAppNotification(`Sipariş #${targetOrder.orderNumber} durumu güncellendi`, `Yeni durum: ${status}`, "order");
      pushPhoneNotification("customer", `Sipariş #${targetOrder.orderNumber} ${status}`, `Yeni durum: ${status}`);
      pushPhoneNotification("admin", `Sipariş #${targetOrder.orderNumber} güncellendi`, `Admin cihazında yeni durum: ${status}`);
      const templateKeyMap: Record<string, string> = {
        Onaylandı: "order-confirmed",
        Yolda: "order-on-the-way",
        Hazır: "order-ready",
        "Teslim Edildi": "order-delivered",
      };
      const templateKey = templateKeyMap[status];
      if (templateKey) {
        sendRealEmail(templateKey, targetOrder.customerPhone, {
          order_no: String(targetOrder.orderNumber),
          delivery_type: targetOrder.deliveryType === "pickup" ? "Gel-Al" : "Teslimat",
          total: currency(targetOrder.total),
          items: targetOrder.items.map((item: any) => `${item.qty}x ${item.name}`).join(", "),
          eta: status === "Yolda" ? "10-15 dk" : "15-25 dk",
          address: targetOrder.addressText,
          name: targetOrder.customerName,
          reset_link: "",
        });
      }
    }
  };

  const activeOrder = orders.find((item) => item.id === currentOrderId);

  const updateHomeBanner = (id: number, field: string, value: string) => {
    setHomeBanners((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const updateProductBanner = (id: number, field: string, value: string) => {
    setProductBanners((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const getDragScrollProps = () => ({
    onMouseDown: (e: React.MouseEvent<HTMLDivElement>) => {
      const slider = e.currentTarget;
      const startX = e.pageX - slider.offsetLeft;
      const startScrollLeft = slider.scrollLeft;

      slider.style.cursor = "grabbing";
      slider.style.userSelect = "none";

      const onMouseMove = (moveEvent: MouseEvent) => {
        const x = moveEvent.pageX - slider.offsetLeft;
        const walk = (x - startX) * 1.4;
        slider.scrollLeft = startScrollLeft - walk;
      };

      const stopDragging = () => {
        slider.style.cursor = "grab";
        slider.style.removeProperty("user-select");
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseup", stopDragging);
      };

      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", stopDragging);
    },
    onDragStart: (e: React.DragEvent<HTMLDivElement>) => e.preventDefault(),
  });

  function renderNotificationsScreen() {
    const orderNotifications = notifications.filter((item) => item.type === "order");
    const latestOrder = orders.find((item) => item.status !== "Teslim Edildi");
    const latestStatusTone = latestOrder
      ? orderStatusMeta[latestOrder.status]?.tone || "bg-zinc-50 text-zinc-700 ring-zinc-100"
      : "bg-zinc-50 text-zinc-700 ring-zinc-100";

    return (
      <div>
        <ScreenHeader
          title="Bildirimler"
          onBack={() => setBottomTab("home")}
          right={
            <div className="flex items-center gap-2">
              <button
                onClick={markAllNotificationsRead}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/20 transition hover:bg-white/25"
                aria-label="Hepsini Oku"
                title="Hepsini Oku"
              >
                <CheckCircle2 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setAppScreen("notification-settings")}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/20 transition hover:bg-white/25"
                aria-label="Ayarlar"
                title="Ayarlar"
              >
                <Settings className="h-4 w-4" />
              </button>
            </div>
          }
        />
        <div className="space-y-4 p-4">
          {latestOrder ? (
            <button
              onClick={() => setBottomTab("notifications")}
              className="w-full rounded-3xl border border-orange-100 bg-white p-4 text-left shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm text-zinc-500">Aktif sipariş takibi</div>
                  <div className="mt-1 text-lg font-semibold">Sipariş #{latestOrder.orderNumber} • {latestOrder.status}</div>
                  <div className="mt-1 text-sm text-zinc-500">Push bildirimlerini açarak anlık durum güncellemelerini takip et.</div>
                </div>
                <div className="rounded-2xl bg-orange-100 p-3 text-orange-600"><Bell className="h-5 w-5" /></div>
              </div>
            </button>
          ) : null}
          <Card className="rounded-3xl border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-zinc-900">Sipariş durumu push sistemi</div>
                  <div className="mt-1 text-sm text-zinc-500">Bu alanda sadece müşterinin kendi sipariş durum bildirimleri görünür.</div>
                </div>
                <Badge className="bg-orange-500">Aktif</Badge>
              </div>
              {latestOrder ? (
                <div className={`mt-4 rounded-2xl p-4 ring-1 ${latestStatusTone}`}>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold">Son sipariş #{latestOrder.orderNumber}</div>
                      <div className="mt-1 text-sm opacity-80">{orderStatusMeta[latestOrder.status]?.desc || latestOrder.status}</div>
                    </div>
                    <Badge variant="outline" className="bg-white/70">{latestOrder.status}</Badge>
                  </div>
                </div>
              ) : null}
            </CardContent>
          </Card>

          <div className="space-y-3">
            {orderNotifications.length === 0 ? (
              <Card className="rounded-3xl border-0 shadow-sm">
                <CardContent className="p-6 text-center text-sm text-zinc-500">Henüz sipariş bildirimi yok</CardContent>
              </Card>
            ) : (
              orderNotifications.map((item) => (
                <Card key={item.id} className={`rounded-3xl border-0 shadow-sm ${item.read ? "bg-white" : "bg-orange-50"}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-semibold">{item.title}</div>
                        <div className="mt-1 text-sm text-zinc-600">{item.message}</div>
                      </div>
                      {!item.read ? <Badge className="bg-orange-500">Yeni</Badge> : <Badge variant="outline">Okundu</Badge>}
                    </div>
                    <div className="mt-3 text-xs text-zinc-500">{item.time}</div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  function renderNotificationSettingsScreen() {
    const customerOrderNotifications = notifications.filter((item) => item.type === "order");

    return (
      <div>
        <ScreenHeader
          title="Bildirim Ayarları"
          onBack={() => setAppScreen("main")}
          right={<Settings className="h-5 w-5" />}
        />
        <div className="space-y-4 p-4">
          <Card className="rounded-3xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Bell className="h-5 w-5 text-orange-500" /> Sipariş Bildirimleri
              </CardTitle>
              <CardDescription>
                Sadece bu müşterinin kendi sipariş durum bildirimleri gösterilir.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                <div>
                  <div className="font-medium">Bildirim izni</div>
                  <div className="text-sm text-zinc-500">Sipariş alındı, hazırlanıyor, yolda, hazır ve teslim edildi bildirimleri</div>
                </div>
                <Switch
                  checked={phoneNotificationsEnabled.customer}
                  onCheckedChange={(checked) => setPhoneNotificationsEnabled((prev) => ({ ...prev, customer: checked }))}
                />
              </div>

              <div className="rounded-2xl bg-orange-50 p-4 text-sm text-zinc-600 ring-1 ring-orange-100">
                Bu ekranda sadece müşteri bildirim izni ve kendi sipariş bildirim geçmişi gösterilir.
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl">
            <CardHeader>
              <CardTitle className="text-lg">Sipariş Bildirim Geçmişi</CardTitle>
              <CardDescription>Bu müşteriye ait son sipariş bildirimleri</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {customerOrderNotifications.length === 0 ? (
                <div className="rounded-2xl bg-zinc-50 p-4 text-sm text-zinc-500 ring-1 ring-zinc-100">
                  Henüz sipariş bildirimi yok.
                </div>
              ) : (
                customerOrderNotifications.map((item) => (
                  <div key={item.id} className={`rounded-2xl p-4 ring-1 ${item.read ? "bg-white ring-zinc-100" : "bg-orange-50 ring-orange-100"}`}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-medium">{item.title}</div>
                      {!item.read ? <Badge className="bg-orange-500">Yeni</Badge> : <Badge variant="outline">Okundu</Badge>}
                    </div>
                    <div className="mt-1 text-sm text-zinc-600">{item.message}</div>
                    <div className="mt-2 text-xs text-zinc-400">{item.time}</div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  function renderLoginScreen() {
    return (
      <div className="relative min-h-[760px] overflow-hidden bg-gradient-to-br from-orange-50 via-white to-purple-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(161,161,170,0.14)_1px,transparent_1px)] [background-size:18px_18px]" />
        <div className="absolute -left-16 top-16 h-40 w-40 rounded-full bg-orange-300/25 blur-3xl" />
        <div className="absolute -right-12 top-24 h-44 w-44 rounded-full bg-purple-400/20 blur-3xl" />
        <div className="absolute bottom-10 left-1/2 h-52 w-52 -translate-x-1/2 rounded-full bg-amber-300/20 blur-3xl" />

        <div className="relative flex min-h-[760px] flex-col items-center justify-center px-5 py-8">
          <div className="w-full max-w-[460px] rounded-[36px] border border-white/70 bg-white/85 p-7 shadow-[0_20px_60px_rgba(0,0,0,0.08)] backdrop-blur-sm">
            <div className="mb-7 flex flex-col items-center">
              <div className="mb-5 flex h-32 w-32 items-center justify-center overflow-hidden rounded-[30px] bg-gradient-to-br from-orange-500 to-amber-400 p-1 shadow-[0_16px_35px_rgba(249,115,22,0.35)]">
                <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-[28px] bg-white/15 backdrop-blur-sm">
                  <img src={brandLogo} alt="Miraç Büfe Logo" className="h-full w-full object-contain" />
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black tracking-tight text-zinc-900">Miraç Büfe Giriş</div>
                <div className="mt-2 max-w-[320px] text-sm leading-6 text-zinc-500">Telefon doğrulama kaldırıldı. Güvenli e-posta girişi ile sipariş ve kampanyalarını tek yerden yönet.</div>
              </div>
            </div>

            <div className="mb-5 grid grid-cols-3 gap-2 rounded-2xl bg-zinc-50 p-2 ring-1 ring-zinc-100">
              <div className="rounded-2xl bg-white px-3 py-2 text-center shadow-sm ring-1 ring-zinc-100">
                <div className="text-xs text-zinc-500">Mağaza</div>
                <div className={`mt-1 text-sm font-semibold ${businessSettings.isOpen ? "text-emerald-600" : "text-red-600"}`}>
                  {businessSettings.isOpen ? "Açık" : "Kapalı"}
                </div>
              </div>
              <div className="rounded-2xl bg-white px-3 py-2 text-center shadow-sm ring-1 ring-zinc-100">
                <div className="text-xs text-zinc-500">Yoğunluk</div>
                <div className={`mt-1 text-sm font-semibold ${prepMode === "busy" ? "text-orange-600" : "text-zinc-800"}`}>
                  {prepMode === "busy" ? "Yoğun" : "Normal"}
                </div>
              </div>
              <div className="rounded-2xl bg-white px-3 py-2 text-center shadow-sm ring-1 ring-zinc-100">
                <div className="text-xs text-zinc-500">Giriş</div>
                <div className="mt-1 text-sm font-semibold text-zinc-800">E-posta</div>
              </div>
            </div>

            <div className="w-full space-y-4">
              <Input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="E-posta adresi"
                className="h-14 rounded-2xl border-orange-200 bg-white/95 pl-4 shadow-sm focus-visible:ring-orange-300"
              />
              <Input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Şifre"
                className="h-14 rounded-2xl border-orange-200 bg-white/95 pl-4 shadow-sm focus-visible:ring-orange-300"
              />
              <Button
                className="h-14 w-full rounded-full bg-gradient-to-r from-purple-800 to-fuchsia-700 text-lg font-semibold shadow-lg shadow-purple-300/40 hover:from-purple-900 hover:to-fuchsia-800"
                onClick={() => {
                  setProfile((p) => ({
                    ...p,
                    email: loginEmail,
                    fullName:
                      loginEmail.trim().toLowerCase() === adminEmail ? "Miraç Büfe Admin" : p.fullName || "Miraç Büfe Müşterisi",
                  }));
                  setBottomTab("home");
                  setAppScreen("main");
                }}
              >
                E-posta ile Giriş Yap
              </Button>
              <Button
                variant="ghost"
                className="h-10 w-full rounded-full text-purple-800 hover:bg-purple-50"
                onClick={() => {
                  setResetEmail(loginEmail || profile.email || "");
                  setAppScreen("forgot-password");
                }}
              >
                Şifremi Unuttum
              </Button>
              <Button
                variant="ghost"
                className="h-10 w-full rounded-full text-purple-800 hover:bg-purple-50"
                onClick={() => {
                  setRegisterForm((p) => ({ ...p, email: loginEmail || p.email }));
                  setAppScreen("register");
                }}
              >
                Kayıt Ol
              </Button>
              <Button
                variant="outline"
                className="h-12 w-full rounded-full border-purple-200 bg-white text-purple-800 shadow-sm hover:bg-purple-50"
                onClick={() => {
                  setLoginEmail("mirac@kiliswebtasarim.com");
                  setLoginPassword("");
                }}
              >
                Formu Temizle
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function renderForgotPasswordScreen() {
    return (
      <div className="min-h-[760px] bg-[radial-gradient(circle_at_1px_1px,#e7e7e7_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="px-6 py-8">
          <div className="mb-8 flex items-center justify-between">
            <button onClick={() => setAppScreen("login")} className="rounded-full bg-white p-2 shadow-sm ring-1 ring-zinc-200" aria-label="Geri">
              <ChevronLeft className="h-5 w-5 text-zinc-700" />
            </button>
            <div className="text-lg font-semibold text-zinc-900">Şifre Sıfırla</div>
            <div className="w-9" />
          </div>

          <div className="flex flex-col items-center pb-6 pt-2">
            <div className="mb-6 flex h-24 w-24 items-center justify-center overflow-hidden rounded-[24px] bg-white shadow-lg ring-1 ring-orange-100">
              <img src={brandLogo} alt="Miraç Büfe Logo" className="h-full w-full object-contain" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-zinc-900">Şifreni mi unuttun?</div>
              <div className="mt-2 text-sm leading-6 text-zinc-500">
                E-posta adresini gir. Şifre sıfırlama bağlantısını mail olarak gönderelim.
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Input
              type="email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="Kayıtlı e-posta adresi"
              className="h-14 rounded-2xl border-orange-300"
            />
            <Button
              className="h-14 w-full rounded-full bg-purple-800 text-lg hover:bg-purple-900"
              onClick={() => {
                pushInAppNotification(
                  "Şifre sıfırlama maili hazırlandı",
                  `${resetEmail} adresi için şifre sıfırlama bağlantısı e-posta şablonları üzerinden gönderilecek.`,
                  "system",
                );
                sendRealEmail("reset-password", resetEmail, {
                  name: profile.fullName || "Müşteri",
                  reset_link: "https://mirac.kiliswebtasarim.com/reset-password?token=demo-token",
                });
                setProfile((p) => ({ ...p, email: resetEmail || p.email }));
                setAppScreen("login");
              }}
            >
              Şifre Sıfırlama Bağlantısı Gönder
            </Button>
            <Button
              variant="outline"
              className="h-12 w-full rounded-full border-purple-800 text-purple-800"
              onClick={() => setAppScreen("login")}
            >
              Girişe Dön
            </Button>
          </div>

          <div className="mt-6 rounded-3xl bg-orange-50 p-4 text-sm leading-6 text-zinc-600 ring-1 ring-orange-100">
            Gönderilecek mail şablonu: <span className="font-semibold">Şifre sıfırlama bağlantınız</span>
            <br />
            Değişkenler: <span className="font-medium">{"{{name}}"}</span> ve <span className="font-medium">{"{{reset_link}}"}</span>
          </div>
        </div>
      </div>
    );
  }

  function renderRegisterScreen() {
    return (
      <div className="min-h-[760px] bg-[radial-gradient(circle_at_1px_1px,#e7e7e7_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="px-6 py-8">
          <div className="mb-8 flex items-center justify-between">
            <button onClick={() => setAppScreen("login")} className="rounded-full bg-white p-2 shadow-sm ring-1 ring-zinc-200" aria-label="Geri">
              <ChevronLeft className="h-5 w-5 text-zinc-700" />
            </button>
            <div className="text-lg font-semibold text-zinc-900">Kayıt Ol</div>
            <div className="w-9" />
          </div>

          <div className="flex flex-col items-center pb-6 pt-2">
            <div className="mb-6 flex h-24 w-24 items-center justify-center overflow-hidden rounded-[24px] bg-white shadow-lg ring-1 ring-orange-100">
              <img src={brandLogo} alt="Miraç Büfe Logo" className="h-full w-full object-contain" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-zinc-900">Yeni Hesap Oluştur</div>
              <div className="mt-2 text-sm leading-6 text-zinc-500">
                E-posta ile kayıt ol, adreslerini kaydet ve siparişlerini uygulamadan takip et.
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Input
              value={registerForm.fullName}
              onChange={(e) => setRegisterForm((p) => ({ ...p, fullName: e.target.value }))}
              placeholder="Ad Soyad"
              className="h-14 rounded-2xl border-orange-300"
            />
            <Input
              type="email"
              value={registerForm.email}
              onChange={(e) => setRegisterForm((p) => ({ ...p, email: e.target.value }))}
              placeholder="E-posta adresi"
              className="h-14 rounded-2xl border-orange-300"
            />
            <Input
              type="password"
              value={registerForm.password}
              onChange={(e) => setRegisterForm((p) => ({ ...p, password: e.target.value }))}
              placeholder="Şifre"
              className="h-14 rounded-2xl border-orange-300"
            />
            <Input
              type="password"
              value={registerForm.confirmPassword}
              onChange={(e) => setRegisterForm((p) => ({ ...p, confirmPassword: e.target.value }))}
              placeholder="Şifre Tekrar"
              className="h-14 rounded-2xl border-orange-300"
            />
            <Button
              className="h-14 w-full rounded-full bg-purple-800 text-lg hover:bg-purple-900"
              onClick={() => {
                const fullName = registerForm.fullName.trim() || "Yeni Müşteri";
                const email = registerForm.email.trim() || loginEmail;
                setProfile((p) => ({ ...p, fullName, email }));
                setLoginEmail(email);
                pushInAppNotification(
                  "Kayıt maili hazırlandı",
                  `${email} adresi için hoş geldin e-postası gönderim akışına alındı.`,
                  "system",
                );
                sendRealEmail("welcome", email, {
                  name: fullName,
                });
                setRegisterForm({ fullName: "", email: "", password: "", confirmPassword: "" });
                setAppScreen("login");
              }}
            >
              Hesap Oluştur
            </Button>
            <Button
              variant="outline"
              className="h-12 w-full rounded-full border-purple-800 text-purple-800"
              onClick={() => setAppScreen("login")}
            >
              Girişe Dön
            </Button>
          </div>

          <div className="mt-6 rounded-3xl bg-orange-50 p-4 text-sm leading-6 text-zinc-600 ring-1 ring-orange-100">
            Gönderilecek mail şablonu: <span className="font-semibold">Miraç Büfe'ye hoş geldiniz</span>
          </div>
        </div>
      </div>
    );
  }

  function renderAddressesScreen() {
    return (
      <div>
        <ScreenHeader title="Adreslerim" onBack={() => setAppScreen("main")} right={<MapPinned className="h-5 w-5" />} />
        <div className="space-y-4 p-4">
          <div className="grid gap-3">
            {addresses.map((address) => (
              <div
                key={address.id}
                className={`rounded-3xl border p-4 ${selectedAddressId === address.id ? "border-orange-500 bg-orange-50" : "border-zinc-200 bg-white"}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <button
                    onClick={() => setSelectedAddressId(address.id)}
                    className="flex flex-1 items-center gap-3 text-left"
                  >
                    <div className="rounded-2xl bg-purple-100 p-3 text-purple-700">
                      <MapPinned className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-semibold">{address.title}</div>
                      <div className="text-sm text-zinc-500">{address.neighborhood}, {address.street} {address.building}</div>
                    </div>
                  </button>
                  <div className="flex items-center gap-2">
                    {selectedAddressId === address.id ? <Badge className="bg-orange-500">Seçili</Badge> : null}
                    <button
                      onClick={() => startAddressEdit(address)}
                      className="rounded-full bg-white p-2 text-purple-700 ring-1 ring-zinc-200 transition hover:bg-purple-50"
                      aria-label="Adresi düzenle"
                      title="Düzenle"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button className="h-12 w-full rounded-full bg-purple-800 hover:bg-purple-900" onClick={startNewAddress}>
            Yeni Adres Ekle
          </Button>
        </div>
      </div>
    );
  }

  function renderAddressEditScreen() {
    return (
      <div>
        <ScreenHeader title={editingAddressId ? "Adresi Düzenle" : "Yeni Adres Ekle"} onBack={() => { resetAddressForm(); setAppScreen("addresses"); }} />
        <div className="space-y-3 p-4">
          <Button className="h-12 w-full rounded-full bg-purple-800 hover:bg-purple-900" onClick={saveAddress}>
            {editingAddressId ? "Güncelle" : "Kaydet"}
          </Button>
          <Input value={addressForm.title} onChange={(e) => setAddressForm((p) => ({ ...p, title: e.target.value }))} placeholder="Adres Başlığı" className="h-12 rounded-2xl border-orange-300" />
          <Input value={addressForm.city} onChange={(e) => setAddressForm((p) => ({ ...p, city: e.target.value }))} placeholder="İl" className="h-12 rounded-2xl border-orange-300" />
          <Input value={addressForm.district} onChange={(e) => setAddressForm((p) => ({ ...p, district: e.target.value }))} placeholder="İlçe" className="h-12 rounded-2xl border-orange-300" />
          <Input value={addressForm.neighborhood} onChange={(e) => setAddressForm((p) => ({ ...p, neighborhood: e.target.value }))} placeholder="Mahalle" className="h-12 rounded-2xl border-orange-300" />
          <Input value={addressForm.street} onChange={(e) => setAddressForm((p) => ({ ...p, street: e.target.value }))} placeholder="Cadde / Sokak" className="h-12 rounded-2xl border-orange-300" />
          <Input value={addressForm.building} onChange={(e) => setAddressForm((p) => ({ ...p, building: e.target.value }))} placeholder="Bina - Kat - Daire" className="h-12 rounded-2xl border-orange-300" />
          <Textarea value={addressForm.note} onChange={(e) => setAddressForm((p) => ({ ...p, note: e.target.value }))} placeholder="Adres notu" className="min-h-[100px] rounded-2xl border-orange-300" />
        </div>
      </div>
    );
  }

  function renderCheckoutScreen() {
    const orderBlockedByClosedStore = !businessSettings.isOpen;
    const orderBlockedByMinimum = belowMinimumForDelivery;
    const orderBlocked = orderBlockedByClosedStore || orderBlockedByMinimum;

    return (
      <div>
        <ScreenHeader title="Ödeme Yap" onBack={() => setAppScreen("main")} />
        <div className="space-y-4 pb-4">
          <div className="border-b bg-white px-4 py-4">
            <button onClick={() => setAppScreen("addresses")} className="flex w-full items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-purple-100 p-3 text-purple-700">
                  <MapPinned className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="font-semibold">{deliveryType === "pickup" ? "Gel-Al Seçildi" : selectedAddress?.title}</div>
                  <div className="text-sm text-zinc-500">
                    {deliveryType === "pickup" ? "Miraç Büfe şubesinden teslim al" : `${selectedAddress?.street} ${selectedAddress?.building}`}
                  </div>
                </div>
              </div>
              <Pencil className="h-4 w-4 text-zinc-500" />
            </button>
          </div>

          <div className="space-y-2 px-4 text-sm">
            <div className="flex justify-between"><span>Sepet Tutarı</span><span>{currency(subtotal)}</span></div>
            <div className="flex justify-between"><span>{deliveryType === "delivery" ? "Kurye Ücreti" : "Teslimat"}</span><span>{currency(deliveryFee)}</span></div>
            <div className="flex justify-between"><span>Poşet Ücreti</span><span>{currency(bagFee)}</span></div>
            {discount > 0 ? <div className="flex justify-between"><span>İndirim</span><span>- {currency(discount)}</span></div> : null}
            <div className="pt-2 text-2xl font-semibold text-purple-800">
              Toplam Tutar <span className="ml-2 inline-block rounded-l-full rounded-r-md bg-purple-800 px-4 py-2 text-white">{currency(total)}</span>
            </div>
          </div>

          <div className="space-y-3 border-y bg-zinc-50 px-4 py-4">
            <div className="text-sm font-semibold">Teslimat Şekli</div>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => setDeliveryType("delivery")} className={`rounded-2xl border p-3 text-left ${deliveryType === "delivery" ? "border-purple-800 bg-white ring-2 ring-purple-200" : "border-zinc-200 bg-white"}`}>
                <div className="flex items-center gap-2 font-semibold"><Truck className="h-4 w-4" /> Siparişle Teslim</div>
              </button>
              <button onClick={() => setDeliveryType("pickup")} className={`rounded-2xl border p-3 text-left ${deliveryType === "pickup" ? "border-purple-800 bg-white ring-2 ring-purple-200" : "border-zinc-200 bg-white"}`}>
                <div className="flex items-center gap-2 font-semibold"><PackageCheck className="h-4 w-4" /> Gel-Al</div>
              </button>
            </div>
          </div>

          <div className="space-y-3 px-4">
            <div className="text-sm font-semibold">Ödeme</div>
            <button onClick={() => setPaymentMethod("online")} className={`flex w-full items-center gap-3 rounded-2xl border p-4 ${paymentMethod === "online" ? "border-purple-800 bg-white" : "border-zinc-200 bg-white"}`}>
              <div className={`h-5 w-5 rounded-full border-2 ${paymentMethod === "online" ? "border-purple-800 bg-purple-800" : "border-zinc-400"}`} />
              <div className="font-medium">Online Kredi Kartı / Banka Kartı</div>
            </button>
            {paymentMethod === "online" ? (
              <div className="space-y-3 rounded-3xl border border-orange-200 bg-orange-50 p-4">
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => setPaymentProvider("paytr")} className={`rounded-2xl p-3 text-sm font-semibold ${paymentProvider === "paytr" ? "bg-purple-800 text-white" : "bg-white text-zinc-700"}`}>PayTR Demo</button>
                  <button onClick={() => setPaymentProvider("iyzico")} className={`rounded-2xl p-3 text-sm font-semibold ${paymentProvider === "iyzico" ? "bg-purple-800 text-white" : "bg-white text-zinc-700"}`}>iyzico Demo</button>
                </div>
                <Input placeholder="Kart Sahibi" className="h-12 rounded-2xl border-orange-300 bg-white" />
                <Input placeholder="4560 0000 0000 0000" className="h-12 rounded-2xl border-orange-300 bg-white" />
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="11/28" className="h-12 rounded-2xl border-orange-300 bg-white" />
                  <Input placeholder="000" className="h-12 rounded-2xl border-orange-300 bg-white" />
                </div>
              </div>
            ) : null}
            <button onClick={() => setPaymentMethod("cash-door")} className={`flex w-full items-center gap-3 rounded-2xl border p-4 ${paymentMethod === "cash-door" ? "border-purple-800 bg-white" : "border-zinc-200 bg-white"}`}>
              <div className={`h-5 w-5 rounded-full border-2 ${paymentMethod === "cash-door" ? "border-purple-800 bg-purple-800" : "border-zinc-400"}`} />
              <div className="font-medium">Kapıda Nakit</div>
            </button>
            <button onClick={() => setPaymentMethod("card-door")} className={`flex w-full items-center gap-3 rounded-2xl border p-4 ${paymentMethod === "card-door" ? "border-purple-800 bg-white" : "border-zinc-200 bg-white"}`}>
              <div className={`h-5 w-5 rounded-full border-2 ${paymentMethod === "card-door" ? "border-purple-800 bg-purple-800" : "border-zinc-400"}`} />
              <div className="font-medium">Kapıda Kredi Kartı</div>
            </button>
            <Textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Sipariş notu buradan iletebilirsiniz" className="min-h-[110px] rounded-2xl border-orange-300" />
            {orderBlockedByClosedStore ? (
              <div className="rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-700 ring-1 ring-red-100">
                Mağaza kapalı. Şu anda sipariş veremezsiniz.
              </div>
            ) : null}
            {orderBlockedByMinimum ? (
              <div className="rounded-2xl bg-amber-50 p-4 text-sm font-medium text-amber-700 ring-1 ring-amber-100">
                Teslimat siparişi için minimum sepet tutarı {currency(minimumOrderTotal)} olmalıdır.
              </div>
            ) : null}
            <Button className="h-14 w-full rounded-full bg-purple-800 text-lg hover:bg-purple-900 disabled:opacity-50" onClick={submitOrder} disabled={orderBlocked}>
              {orderBlockedByClosedStore ? "Mağaza Kapalı" : "Sipariş Ver"}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  function renderOrderHistoryScreen() {
    const recentOrders = orders.slice(0, 5);

    return (
      <div>
        <ScreenHeader
          title="Eski Siparişlerim"
          onBack={() => {
            setBottomTab("profile");
            setAppScreen("main");
          }}
        />
        <div className="space-y-4 p-4 pb-24">
          {recentOrders.length === 0 ? (
            <Card className="rounded-3xl border-0 shadow-sm">
              <CardContent className="p-6 text-center text-sm text-zinc-500">Henüz sipariş geçmişin yok.</CardContent>
            </Card>
          ) : (
            recentOrders.map((order) => (
              <Card key={order.id} className="rounded-3xl border-0 shadow-sm">
                <CardContent className="space-y-3 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold">Sipariş #{order.orderNumber}</div>
                      <div className="mt-1 text-sm text-zinc-500">{order.createdAt} • {order.deliveryType === "pickup" ? "Gel-Al" : "Teslimat"}</div>
                    </div>
                    <Badge className="bg-orange-500">{order.status}</Badge>
                  </div>
                  <div className="rounded-2xl bg-zinc-50 p-3 text-sm ring-1 ring-zinc-100">
                    {order.items.slice(0, 3).map((item: any, index: number) => (
                      <div key={`${order.id}-history-${index}`} className="flex items-center justify-between py-1">
                        <span>{item.qty}x {item.name}</span>
                        <span className="font-medium">{currency(item.qty * item.price)}</span>
                      </div>
                    ))}
                    {order.items.length > 3 ? <div className="pt-2 text-xs text-zinc-500">+ {order.items.length - 3} ürün daha</div> : null}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-zinc-500">Toplam</div>
                    <div className="font-semibold text-orange-600">{currency(order.total)}</div>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <Button
                      variant="outline"
                      className="w-full rounded-2xl border-purple-200 text-purple-700"
                      onClick={() => reorderItems(order)}
                    >
                      <RotateCcw className="mr-2 h-4 w-4" /> Tekrar Sipariş Ver
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full rounded-2xl border-orange-200 text-orange-600"
                      onClick={() => {
                        setCurrentOrderId(order.id);
                        setOrderDetailReturnTo("order-history");
                        setAppScreen("order-detail");
                      }}
                    >
                      Siparişi Gör
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    );
  }

  function renderOrderDetailScreen() {
    if (!activeOrder) {
      return (
        <div>
          <ScreenHeader title="Sipariş Detayı" onBack={() => setBottomTab("home")} />
          <div className="p-4">
            <Card className="rounded-3xl"><CardContent className="p-6 text-center text-sm text-zinc-500">Aktif sipariş bulunamadı.</CardContent></Card>
          </div>
        </div>
      );
    }

    const statusIndex = ownerStatuses.indexOf(activeOrder.status);

    return (
      <div>
        <ScreenHeader
          title={`Sipariş #${activeOrder.orderNumber}`}
          onBack={() => {
            if (orderDetailReturnTo === "order-history") {
              setAppScreen("order-history");
            } else {
              setAppScreen("main");
              setBottomTab("home");
            }
          }}
          right={<button onClick={() => printOrderReceipt(activeOrder)} aria-label="Yazdır"><Printer className="h-5 w-5" /></button>}
        />
        <div className="space-y-4 p-4 pb-24">
          <Card className="rounded-3xl border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm text-zinc-500">Sipariş Durumu</div>
                  <div className="mt-1 text-xl font-bold">{activeOrder.status}</div>
                  <div className="mt-1 text-sm text-zinc-500">{orderStatusMeta[activeOrder.status]?.desc}</div>
                </div>
                <Badge className="bg-orange-500">{currency(activeOrder.total)}</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Sipariş Takibi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {ownerStatuses.map((status, index) => {
                const reached = index <= statusIndex;
                return (
                  <div key={status} className={`flex items-start gap-3 rounded-2xl p-3 ring-1 ${reached ? "bg-orange-50 ring-orange-100" : "bg-zinc-50 ring-zinc-100"}`}>
                    <div className={`mt-0.5 rounded-full p-1 ${reached ? "bg-orange-500 text-white" : "bg-zinc-200 text-zinc-500"}`}>
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-medium">{orderStatusMeta[status]?.label || status}</div>
                      <div className="text-sm text-zinc-500">{orderStatusMeta[status]?.desc}</div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <div className="grid gap-2 sm:grid-cols-2">
            <Button
              variant="outline"
              className="rounded-2xl border-red-200 text-red-600"
              onClick={() => cancelOrder(activeOrder.id)}
              disabled={!['Yeni','Onaylandı','Hazırlanıyor'].includes(activeOrder.status)}
            >
              <Ban className="mr-2 h-4 w-4" /> Siparişi İptal Et
            </Button>
            <Button
              variant="outline"
              className="rounded-2xl border-purple-200 text-purple-700"
              onClick={() => reorderItems(activeOrder)}
            >
              <RotateCcw className="mr-2 h-4 w-4" /> Tekrar Sipariş Ver
            </Button>
          </div>

          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Ürünler</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeOrder.items.map((item: any, index: number) => (
                <div key={`${activeOrder.id}-${index}`} className="rounded-2xl bg-zinc-50 p-3 ring-1 ring-zinc-100">
                  <div className="flex items-center justify-between text-sm">
                    <span>{item.qty}x {item.name}</span>
                    <span className="font-medium">{currency(item.qty * item.price)}</span>
                  </div>
                  {item.note ? <div className="mt-2 text-xs text-zinc-500">Not: {item.note}</div> : null}
                </div>
              ))}
              <div className="rounded-2xl bg-white p-3 text-sm ring-1 ring-zinc-100">
                <div className="flex justify-between"><span>Ara Toplam</span><span>{currency(activeOrder.subtotal)}</span></div>
                <div className="mt-2 flex justify-between"><span>Kurye</span><span>{currency(activeOrder.deliveryFee)}</span></div>
                <div className="mt-2 flex justify-between"><span>Poşet</span><span>{currency(activeOrder.bagFee)}</span></div>
                {activeOrder.discount > 0 ? <div className="mt-2 flex justify-between text-emerald-600"><span>İndirim</span><span>- {currency(activeOrder.discount)}</span></div> : null}
                <div className="mt-3 flex justify-between border-t pt-3 font-semibold"><span>Toplam</span><span>{currency(activeOrder.total)}</span></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  function renderSuccessScreen() {
    const selectedRating = activeOrder ? orderRatings[activeOrder.id] || 0 : 0;

    return (
      <div>
        <ScreenHeader title="Siparişiniz Tamamlandı" />
        <div className="space-y-5 px-5 py-8 text-center">
          <div className="text-4xl text-purple-800">Siparişiniz Alındı</div>
          <div className="mx-auto flex max-w-[280px] items-center gap-3 rounded-full bg-orange-500 px-3 py-2 text-white">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-orange-500"><Bike className="h-7 w-7" /></div>
            <div className="text-left">
              <div className="rounded-full bg-purple-800 px-3 py-1 text-xs">Durum</div>
              <div className="text-xl font-semibold">{activeOrder?.status || "Yeni"}</div>
            </div>
          </div>
          <div className="text-lg font-medium">Sipariş numaranız #{activeOrder?.orderNumber}</div>
          <div className="rounded-3xl bg-zinc-50 p-4 text-sm text-zinc-600 ring-1 ring-zinc-100">Tahmini hazırlık süresi: <span className="font-semibold text-orange-600">{estimatedPrepTime}</span></div>
          <Button variant="outline" className="h-12 w-full rounded-full border-orange-500 text-orange-600" onClick={() => {
            setOrderDetailReturnTo("main");
            setAppScreen("order-detail");
          }}>Siparişi Takip Et</Button>
          <div>
            <div className="mb-3 text-sm font-medium text-zinc-600">Siparişi puanla</div>
            <div className="grid grid-cols-5 gap-2 text-orange-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <button key={i} onClick={() => activeOrder && setOrderRatings((prev) => ({ ...prev, [activeOrder.id]: i + 1 }))}>
                  <Star className={`h-10 w-10 ${selectedRating >= i + 1 ? "fill-orange-500" : ""}`} />
                </button>
              ))}
            </div>
          </div>
          <Textarea placeholder="Sipariş deneyimini puanla ve yorum bırak" className="min-h-[120px] rounded-2xl border-orange-300" />
          <Button className="h-12 w-full rounded-full bg-purple-800 hover:bg-purple-900" onClick={() => setAppScreen("main")}>Tamamla</Button>
          <Button variant="outline" className="h-12 w-full rounded-full border-purple-800 text-purple-800" onClick={() => setAppScreen("main")}>Anasayfa</Button>
        </div>
      </div>
    );
  }

  function renderSelectedProductModal() {
    if (!selectedProduct) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-end bg-black/40 p-3">
        <div className="w-full rounded-[28px] bg-white p-4 shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-lg font-bold">{selectedProduct.name}</div>
              <div className="mt-1 text-sm text-zinc-500">{selectedProduct.desc}</div>
            </div>
            <button onClick={() => setSelectedProduct(null)} className="rounded-full bg-zinc-100 px-3 py-1 text-sm">Kapat</button>
          </div>
          {selectedProduct.isCombo ? (
            <div className="mt-4 rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-700 ring-1 ring-emerald-100">
              Menü içeriği: {(selectedProduct.comboItems || []).join(", ")}
            </div>
          ) : null}
          {selectedProduct.options?.length ? (
            <div className="mt-4 space-y-2">
              <div className="text-sm font-semibold">Varyasyonlar</div>
              {selectedProduct.options.map((option: any) => {
                const active = selectedExtras.includes(option.label);
                return (
                  <button key={option.label} onClick={() => toggleExtra(option.label)} className={`flex w-full items-center justify-between rounded-2xl p-3 ring-1 ${active ? "bg-orange-50 ring-orange-200" : "bg-zinc-50 ring-zinc-100"}`}>
                    <span className="text-sm font-medium">{option.label}</span>
                    <span className={`text-sm font-medium ${option.price > 0 ? "text-zinc-500" : "text-emerald-600"}`}>{option.price > 0 ? `+ ${currency(option.price)}` : "Ücretsiz"}</span>
                  </button>
                );
              })}
            </div>
          ) : null}
          <div className="mt-4 flex items-center justify-between">
            <div className="text-lg font-bold text-orange-600">
              {currency(selectedProduct.price + (selectedProduct.options || []).filter((opt: any) => selectedExtras.includes(opt.label)).reduce((sum: number, item: any) => sum + item.price, 0))}
            </div>
            <Button className="rounded-2xl bg-purple-800 hover:bg-purple-900" onClick={confirmConfiguredProduct}>Sepete Ekle</Button>
          </div>
        </div>
      </div>
    );
  }

  function renderProductsScreen() {
    const favoriteProducts = products.filter((item) => item.isFavorite);
    const topProductBanner = productBanners[0];
    const middleProductBanner = productBanners[1];
    const firstGridChunk = filteredProducts.slice(0, 4);
    const secondGridChunk = filteredProducts.slice(4);

    const renderProductCard = (product: any) => (
      <div key={product.id} className="overflow-hidden rounded-3xl border bg-white shadow-sm">
        <div className="relative h-32 bg-zinc-100">
          <button onClick={() => toggleFavorite(product.id)} className="absolute right-2 top-2 z-10 rounded-full bg-white/90 p-2 shadow-sm">
            <Heart className={`h-4 w-4 ${product.isFavorite ? "fill-rose-500 text-rose-500" : "text-zinc-500"}`} />
          </button>
          <img src={product.image} alt={product.name} className={`h-full w-full object-cover ${product.inStock === false ? "grayscale opacity-60" : ""}`} />
          {product.inStock === false ? <div className="absolute inset-0 flex items-center justify-center bg-black/30 text-xs font-semibold text-white">STOKTA YOK</div> : null}
        </div>
        <div className="space-y-2 p-3">
          <div className="font-semibold leading-tight">{product.name}</div>
          <div className="flex flex-wrap gap-1">
            {product.campaign ? <div className="text-[11px] font-medium text-purple-700">{product.campaign}</div> : null}
            {product.isCombo ? <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Menü</Badge> : null}
            {product.rating ? <Badge variant="outline">⭐ {product.rating}</Badge> : null}
          </div>
          <div className="text-xs text-zinc-500">{product.desc}</div>
          <div className="flex items-center justify-between">
            <div className="font-bold text-orange-600">{currency(product.price)}</div>
            <Button size="sm" className="rounded-full bg-purple-800 hover:bg-purple-900" onClick={() => openProductConfigurator(product)} disabled={product.inStock === false}>Seç</Button>
          </div>
        </div>
      </div>
    );

    const renderProductBanner = (banner: any) => (
      <button
        onClick={() => banner?.cta && setBottomTab("home")}
        className="w-full overflow-hidden rounded-3xl bg-gradient-to-r from-zinc-900 via-purple-900 to-purple-700 p-5 text-left text-white shadow-lg"
      >
        <div className="grid grid-cols-[1.1fr_0.9fr] items-center gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">{banner.subtitle || "Reklam"}</div>
            <div className="mt-2 text-2xl font-black leading-tight">{banner.title}</div>
            <div className="mt-3 flex items-center gap-2">
              <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-medium">{banner.badge}</span>
              {banner.cta ? <span className="text-xs font-medium text-orange-200">{banner.cta}</span> : null}
            </div>
          </div>
          <div className="flex h-24 items-center justify-center rounded-3xl bg-white/10 p-4">
            {banner.image ? <img src={banner.image} alt={banner.title} className="h-full w-full object-contain" /> : <PackageCheck className="h-12 w-12" />}
          </div>
        </div>
      </button>
    );

    return (
      <div className="space-y-4 p-4 pb-28">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ürün ara" className="rounded-2xl pl-10" />
        </div>

        {favoriteProducts.length ? (
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-zinc-700"><Heart className="h-4 w-4 text-rose-500" /> Favorilerim</div>
            <div className="flex gap-2 overflow-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab select-none" {...getDragScrollProps()}>
              {favoriteProducts.map((item) => (
                <button key={`fav-${item.id}`} onClick={() => openProductConfigurator(item)} className="min-w-[160px] rounded-2xl border bg-white p-3 text-left shadow-sm">
                  <div className="font-medium">{item.name}</div>
                  <div className="mt-1 text-xs text-zinc-500">{currency(item.price)}</div>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {topProductBanner ? renderProductBanner(topProductBanner) : null}

        <div className="grid grid-cols-2 gap-3">
          {firstGridChunk.map((product) => renderProductCard(product))}
        </div>

        {middleProductBanner ? renderProductBanner(middleProductBanner) : null}

        <div className="grid grid-cols-2 gap-3">
          {secondGridChunk.map((product) => renderProductCard(product))}
        </div>

        {renderSelectedProductModal()}
      </div>
    );
  }

  function renderCartScreen() {
    return (
      <div>
        <ScreenHeader title="Sepetim" right={<button onClick={() => setCart([])} className="text-sm">Tümünü Sil</button>} />
        <div className="space-y-3 bg-zinc-100 p-3 pb-28">
          <Card className="rounded-3xl border-0 shadow-sm">
            <CardContent className="space-y-3 p-4">
              <div className="text-sm font-semibold">Kupon / İndirim</div>
              <div className="flex gap-2">
                <Input value={couponCode} onChange={(e) => setCouponCode(e.target.value.toUpperCase())} placeholder="Kupon kodu" className="rounded-2xl bg-white" />
                <Button className="rounded-2xl bg-purple-800 hover:bg-purple-900" onClick={applyCoupon}>Uygula</Button>
              </div>
              {appliedCoupon ? (
                <div className="flex items-center justify-between rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-700 ring-1 ring-emerald-100">
                  <span>{appliedCoupon.code} • {appliedCoupon.label}</span>
                  <button onClick={removeCoupon} className="font-medium">Kaldır</button>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {discountCoupons.map((coupon) => (
                    <button key={coupon.code} onClick={() => setCouponCode(coupon.code)} className="rounded-full bg-white px-3 py-1.5 text-xs font-medium ring-1 ring-zinc-200">
                      {coupon.code}
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
          {cart.length === 0 ? (
            <Card className="rounded-3xl">
              <CardContent className="p-6 text-center text-sm text-zinc-500">Sepetin boş</CardContent>
            </Card>
          ) : (
            cart.map((item) => (
              <Card key={`${item.id}-${item.price}`} className="overflow-hidden rounded-3xl border-orange-100">
                <CardContent className="grid grid-cols-[88px_1fr] gap-3 p-3">
                  <div className="h-20 w-20 overflow-hidden rounded-2xl border border-orange-300"><img src={item.image} alt={item.name} className="h-full w-full object-cover" /></div>
                  <div className="space-y-2">
                    <div className="font-semibold text-orange-600">{item.name}</div>
                    <div className="text-sm text-zinc-500">{item.desc}</div>
                    {item.selectedOptions?.length ? <div className="text-xs text-purple-700">{item.selectedOptions.map((opt: any) => opt.label).join(", ")}</div> : null}
                    <div className="flex items-center justify-between gap-2">
                      <button className="rounded-xl p-2 text-zinc-500" onClick={() => setCart((prev) => prev.filter((cartItem) => cartItem.id !== item.id))}><Trash2 className="h-4 w-4" /></button>
                      <div className="font-bold text-purple-800">{currency(item.price * item.qty)}</div>
                      <div className="flex items-center gap-2">
                        <button className="rounded-xl bg-zinc-100 p-2" onClick={() => updateQty(item.id, "dec")}><Minus className="h-4 w-4" /></button>
                        <div className="rounded-md bg-purple-800 px-3 py-1 font-semibold text-white">{item.qty}</div>
                        <button className="rounded-xl bg-zinc-100 p-2" onClick={() => updateQty(item.id, "inc")}><Plus className="h-4 w-4" /></button>
                      </div>
                    </div>
                    <Textarea value={cartItemNotes[item.id] || ""} onChange={(e) => updateCartItemNote(item.id, e.target.value)} placeholder="Ürün notu ekle" className="mt-3 min-h-[70px] rounded-2xl border-orange-200 bg-zinc-50 text-sm" />
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
        {cart.length ? (
          <div className="sticky bottom-[72px] mx-4 -mt-20 rounded-full bg-purple-800 px-4 py-3 text-white shadow-xl">
            <button className="flex w-full items-center justify-between" onClick={() => setAppScreen("checkout")}>
              <div>
                <div className="rounded-full bg-orange-500 px-3 py-1 text-sm font-semibold">{currency(total)}</div>
                {discount > 0 ? <div className="text-xs text-orange-100">İndirim uygulandı</div> : null}
              </div>
              <div className="text-2xl font-bold">Sipariş Ver</div>
            </button>
          </div>
        ) : null}
      </div>
    );
  }

  function renderProfileScreen() {
    const recentOrders = orders.slice(0, 3);

    return (
      <div>
        <ScreenHeader title="Hesabım" />
        <div className="space-y-4 p-4 pb-24">
          <Card className="rounded-3xl border-0 shadow-sm">
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600"><User className="h-7 w-7" /></div>
                <div>
                  <div className="text-xl font-semibold">{profile.fullName}</div>
                  <div className="text-sm text-zinc-500">{profile.email}</div>
                </div>
              </div>
              <button><Pencil className="h-5 w-5 text-purple-800" /></button>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 bg-gradient-to-r from-amber-50 to-orange-50 shadow-sm ring-1 ring-orange-100">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm text-zinc-500">Sadakat Cüzdanı</div>
                  <div className="mt-1 text-2xl font-black text-zinc-900">{profile.loyaltyPoints || 0} puan</div>
                  <div className="mt-1 text-sm font-medium text-orange-600">Seviye: {loyaltyTier}</div>
                </div>
                <Badge className="bg-orange-500">Puan Sistemi</Badge>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/90 ring-1 ring-orange-100">
                <div className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400" style={{ width: `${loyaltyProgress}%` }} />
              </div>
              <div className="mt-2 text-xs text-zinc-500">Her siparişte puan kazanırsın. Puanlar ileride ödül ve indirim olarak kullanılabilir.</div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg"><Heart className="h-5 w-5 text-rose-500" /> Favori Ürünler</CardTitle>
              <CardDescription>{favoriteProducts.length} ürün favorilere eklendi</CardDescription>
            </CardHeader>
            <CardContent>
              {favoriteProducts.length ? (
                <div className="flex gap-2 overflow-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab select-none" {...getDragScrollProps()}>
                  {favoriteProducts.map((item) => (
                    <button key={`profile-fav-${item.id}`} onClick={() => { setBottomTab("products"); setAppScreen("main"); openProductConfigurator(item); }} className="min-w-[180px] rounded-2xl border bg-white p-3 text-left shadow-sm ring-1 ring-zinc-100">
                      <div className="font-medium">{item.name}</div>
                      <div className="mt-1 text-xs text-zinc-500">{item.desc}</div>
                      <div className="mt-2 font-semibold text-orange-600">{currency(item.price)}</div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl bg-zinc-50 p-4 text-sm text-zinc-500 ring-1 ring-zinc-100">Henüz favori ürün eklenmedi.</div>
              )}
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg"><RotateCcw className="h-5 w-5 text-purple-700" /> Tek Tıkla Tekrar Sipariş</CardTitle>
              <CardDescription>Son siparişlerinden birini hızlıca sepete taşı</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentOrders.map((order) => (
                <div key={`profile-order-${order.id}`} className="rounded-2xl bg-zinc-50 p-3 ring-1 ring-zinc-100">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-medium">Sipariş #{order.orderNumber}</div>
                      <div className="mt-1 text-xs text-zinc-500">{order.items.map((item: any) => item.name).join(", ")}</div>
                    </div>
                    <Button size="sm" className="rounded-full bg-purple-800 hover:bg-purple-900" onClick={() => reorderItems(order)}>Tekrarla</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {[
            { label: "Adreslerim", icon: MapPinned, action: () => setAppScreen("addresses") },
            { label: "Eski Siparişlerim", icon: ClipboardList, action: () => setAppScreen("order-history") },
            { label: "Bildirim Ayarları", icon: Bell, action: () => setAppScreen("notification-settings") },
            { label: "İletişim", icon: Info, action: () => setBottomTab("contact") },
            { label: "Çıkış Yap", icon: LogOut, action: () => setAppScreen("login") },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.label} onClick={item.action} className="flex w-full items-center gap-4 rounded-3xl border bg-white p-4 text-left shadow-sm">
                <Icon className="h-5 w-5 text-purple-800" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  function renderContactScreen() {
    return (
      <div>
        <ScreenHeader title="İletişim" onBack={() => setBottomTab("profile")} />
        <div className="space-y-3 p-4">
          <a href="https://wa.me/905422290079" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-3xl border bg-white p-4 shadow-sm">
            <Info className="h-5 w-5 text-purple-800" />
            <span>WhatsApp Destek</span>
          </a>
          <a href="https://www.google.com/maps/search/?api=1&query=Mehmet+Rifat+Kazancioglu+Kilis+Kucuk+Sanayi+Sitesi+79000+Kilis+Merkez+Kilis" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-3xl border bg-white p-4 shadow-sm">
            <MapPin className="h-5 w-5 text-purple-800" />
            <span>Konumu Aç</span>
          </a>
        </div>
      </div>
    );
  }

  function renderHomeScreen() {
    const latestOrder = orders.find((item) => item.status !== "Teslim Edildi");
    const topBanner = homeBanners[0];
    const bottomBanner = homeBanners[1];
    const featuredCampaigns = products
      .filter((item) => item.showOnHomeCampaigns)
      .slice(0, 6)
      .map((item) => ({
        id: item.id,
        title: item.campaign || item.name,
        subtitle: item.desc || `${item.name} fırsatı`,
        image: item.image,
      }));

    const featuredProducts = products.filter((item) => item.featured || item.popular).slice(0, 6);

    return (
      <div className="pb-4">
        <div className="bg-white px-4 pb-4 pt-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-orange-400" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Restoran, ürün veya mutfak ara"
                className="h-11 rounded-full border-zinc-200 bg-zinc-50 pl-10"
              />
            </div>
            <button className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 ring-1 ring-zinc-200">
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-5 px-4 pb-24">
          <button
            onClick={() => setAppScreen("addresses")}
            className="flex w-full items-center justify-between rounded-2xl bg-white px-3 py-3 text-left shadow-sm ring-1 ring-zinc-100"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-orange-50 ring-1 ring-orange-100">
                <img src={brandLogo} alt="Miraç Büfe Logo" className="h-full w-full object-contain p-1" />
              </div>
              <div>
                <div className="font-semibold">{deliveryType === "pickup" ? "Gel-Al" : selectedAddress?.title}</div>
                <div className="text-sm text-zinc-500">{deliveryType === "pickup" ? "Şubeden teslim al" : `${selectedAddress?.street} ${selectedAddress?.building}`}</div>
              </div>
            </div>
            <Pencil className="h-4 w-4 text-zinc-500" />
          </button>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <div className="text-base font-semibold text-zinc-900">Kampanyalar ({featuredCampaigns.length})</div>
              <button className="text-sm font-medium text-orange-500">Tümünü Gör</button>
            </div>
            <div
              className="flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab select-none"
              {...getDragScrollProps()}
            >
              {featuredCampaigns.length === 0 ? (
                <div className="min-w-full rounded-3xl bg-white p-6 text-sm text-zinc-500 shadow-sm ring-1 ring-zinc-100">
                  Ana sayfa kampanyalarında gösterilecek ürün seçilmedi.
                </div>
              ) : featuredCampaigns.map((campaign) => (
                <button
                  key={campaign.id}
                  onClick={() => setBottomTab("products")}
                  className="min-w-[280px] overflow-hidden rounded-3xl bg-white text-left shadow-sm ring-1 ring-zinc-100"
                >
                  <div className="h-32 w-full overflow-hidden">
                    <img src={campaign.image} alt={campaign.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="space-y-1 p-4">
                    <div className="font-semibold text-zinc-900">{campaign.title}</div>
                    <div className="text-sm text-zinc-500">{campaign.subtitle}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 text-base font-semibold text-zinc-900">Mutfaklar</div>
            <div
              className="flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab select-none"
              {...getDragScrollProps()}
            >
              {categories.map((cat) => {
                const Icon = cat.icon;
                const active = activeCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    onClick={() => {
                      setActiveCategory(cat.name);
                      setBottomTab("products");
                    }}
                    className={`min-w-[88px] rounded-3xl p-3 text-center shadow-sm ring-1 ${active ? "bg-orange-50 ring-orange-200" : "bg-white ring-zinc-100"}`}
                  >
                    <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${active ? "bg-orange-500 text-white" : "bg-orange-100 text-orange-600"}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className={`mt-2 text-xs font-medium ${active ? "text-orange-600" : "text-zinc-700"}`}>{cat.name}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {latestOrder ? (
            <button
              onClick={() => {
                setCurrentOrderId(latestOrder.id);
                setOrderDetailReturnTo("main");
                setAppScreen("order-detail");
              }}
              className="w-full rounded-3xl border border-orange-100 bg-white p-4 text-left shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm text-zinc-500">Aktif sipariş takibi</div>
                  <div className="mt-1 text-lg font-semibold">Sipariş #{latestOrder.orderNumber} • {latestOrder.status}</div>
                  <div className="mt-1 text-sm text-zinc-500">Tahmini hazırlık süresi: {estimatedPrepTime}</div>
                </div>
                <div className="rounded-2xl bg-orange-100 p-3 text-orange-600"><Clock3 className="h-5 w-5" /></div>
              </div>
            </button>
          ) : null}

          {topBanner ? (
            <button
              onClick={() => topBanner?.cta && setBottomTab("products")}
              className="w-full overflow-hidden rounded-3xl bg-gradient-to-r from-zinc-900 via-purple-900 to-purple-700 p-5 text-left text-white shadow-lg"
            >
              <div className="grid grid-cols-[1.1fr_0.9fr] items-center gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">{topBanner.subtitle || "Reklam"}</div>
                  <div className="mt-2 text-2xl font-black leading-tight">{topBanner.title}</div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-medium">{topBanner.badge}</span>
                    {topBanner.cta ? <span className="text-xs font-medium text-orange-200">{topBanner.cta}</span> : null}
                  </div>
                </div>
                <div className="flex h-24 items-center justify-center rounded-3xl bg-white/10 p-4">
                  {topBanner.image ? (
                    <img src={topBanner.image} alt={topBanner.title} className="h-full w-full object-contain" />
                  ) : (
                    <PackageCheck className="h-12 w-12" />
                  )}
                </div>
              </div>
            </button>
          ) : null}

          <div>
            <div className="mb-3 flex items-center justify-between">
              <div className="text-base font-semibold text-zinc-900">Öne Çıkan Ürünler</div>
              <button onClick={() => setBottomTab("products")} className="text-sm font-medium text-orange-500">Tüm Ürünler</button>
            </div>
            <div className="space-y-3">
              {featuredProducts.map((product) => (
                <div
                  key={`home-${product.id}`}
                  onClick={() => openProductConfigurator(product)}
                  className="grid w-full cursor-pointer grid-cols-[92px_1fr] gap-3 rounded-3xl bg-white p-3 text-left shadow-sm ring-1 ring-zinc-100"
                >
                  <div className="h-24 overflow-hidden rounded-2xl bg-zinc-100">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="font-semibold text-zinc-900">{product.name}</div>
                      <div className="mt-1 text-sm text-zinc-500">{product.desc}</div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {product.campaign ? <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">{product.campaign}</Badge> : null}
                        {product.popular ? <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">Popüler</Badge> : null}
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="font-bold text-orange-600">{currency(product.price)}</div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          quickAddProduct(product);
                        }}
                        className="rounded-full bg-purple-800 px-3 py-1 text-xs font-semibold text-white transition hover:bg-purple-900"
                      >
                        Sepete Ekle
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {bottomBanner ? (
            <button
              onClick={() => bottomBanner?.cta && setBottomTab("products")}
              className="w-full overflow-hidden rounded-3xl bg-gradient-to-r from-zinc-900 via-purple-900 to-purple-700 p-5 text-left text-white shadow-lg"
            >
              <div className="grid grid-cols-[1.1fr_0.9fr] items-center gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">{bottomBanner.subtitle || "Reklam"}</div>
                  <div className="mt-2 text-2xl font-black leading-tight">{bottomBanner.title}</div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-medium">{bottomBanner.badge}</span>
                    {bottomBanner.cta ? <span className="text-xs font-medium text-orange-200">{bottomBanner.cta}</span> : null}
                  </div>
                </div>
                <div className="flex h-24 items-center justify-center rounded-3xl bg-white/10 p-4">
                  {bottomBanner.image ? (
                    <img src={bottomBanner.image} alt={bottomBanner.title} className="h-full w-full object-contain" />
                  ) : (
                    <PackageCheck className="h-12 w-12" />
                  )}
                </div>
              </div>
            </button>
          ) : null}

          {renderSelectedProductModal()}
        </div>
      </div>
    );
  }

  function renderLiveOrdersPanel() {
    const ordersPerPage = 6;
    const totalPages = Math.max(1, Math.ceil(filteredAdminOrders.length / ordersPerPage));
    const safePage = Math.min(liveOrdersPage, totalPages);
    const paginatedOrders = filteredAdminOrders.slice((safePage - 1) * ordersPerPage, safePage * ordersPerPage);

    const toggleLiveOrderExpand = (orderId: number) => {
      setExpandedLiveOrderIds((prev) =>
        prev.includes(orderId) ? prev.filter((id) => id !== orderId) : [...prev, orderId],
      );
    };

    return (
      <div className="space-y-6">
        <Card className="rounded-3xl border-0 shadow-md">
          <CardHeader>
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <CardTitle>Canlı Sipariş Yönetimi</CardTitle>
                <CardDescription>İşletme panelinden ayrı, sadece adminin görebildiği sipariş yönetim alanı</CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: "all", label: "Tümü" },
                  { key: "active", label: "Aktif" },
                  { key: "completed", label: "Teslim" },
                  { key: "pickup", label: "Gel-Al" },
                ].map((item) => (
                  <button key={item.key} onClick={() => {
                    setOrderFilter(item.key);
                    setLiveOrdersPage(1);
                  }} className={`rounded-full px-3 py-1.5 text-xs font-medium ${orderFilter === item.key ? "bg-orange-500 text-white" : "bg-zinc-100 text-zinc-700"}`}>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex items-center justify-between rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
              <div>
                <div className="font-medium">Yoğunluk modu</div>
                <div className="text-sm text-zinc-500">Hazırlık süresi: {prepMode === "busy" ? "30-40 dk" : "15-25 dk"}</div>
              </div>
              <Switch checked={prepMode === "busy"} onCheckedChange={(checked) => setPrepMode(checked ? "busy" : "normal")} />
            </div>
            <div className="space-y-4">
              {paginatedOrders.map((order) => {
                const expanded = expandedLiveOrderIds.includes(order.id);
                return (
                  <div key={order.id} className="rounded-3xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                    <button
                      onClick={() => toggleLiveOrderExpand(order.id)}
                      className="flex w-full items-center justify-between gap-3 text-left"
                    >
                      <div className="flex min-w-0 flex-wrap items-center gap-2">
                        <div className="text-lg font-bold">Sipariş #{order.orderNumber}</div>
                        <Badge className="bg-purple-800">{order.status}</Badge>
                        <Badge variant="outline">{order.deliveryType === "pickup" ? "Gel-Al" : "Teslimat"}</Badge>
                      </div>
                      <div className="text-xs font-medium text-zinc-500">{expanded ? "Detayı Gizle" : "Detayı Aç"}</div>
                    </button>

                    {expanded ? (
                      <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div className="space-y-3">
                          <div className="text-sm text-zinc-500">{order.customerName} • {order.customerPhone} • {order.createdAt}</div>
                          <div className="rounded-2xl bg-white p-3 text-sm text-zinc-600 ring-1 ring-zinc-100">{order.addressText}</div>
                          <div className="space-y-2">
                            {order.items.map((item: any, index: number) => (
                              <div key={`${order.id}-${index}`} className="flex items-center justify-between text-sm">
                                <span>{item.qty}x {item.name}</span>
                                <span className="font-medium">{currency(item.qty * item.price)}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 lg:max-w-[340px] lg:justify-end">
                          <button onClick={() => printOrderReceipt(order)} className="rounded-2xl bg-white px-3 py-2 text-sm font-medium ring-1 ring-zinc-200"><Printer className="mr-2 inline h-4 w-4" /> Yazdır</button>
                          {ownerStatuses.map((status) => (
                            <Button key={status} variant={order.status === status ? "default" : "outline"} className={`rounded-2xl ${order.status === status ? "bg-orange-500 text-white hover:bg-orange-600" : ""}`} onClick={() => updateOrderStatus(order.id, status)}>
                              {status}
                            </Button>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            {totalPages > 1 ? (
              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-white p-3 ring-1 ring-zinc-200">
                <div className="text-sm text-zinc-500">Sayfa {safePage} / {totalPages}</div>
                <div className="flex gap-2">
                  <Button variant="outline" className="rounded-2xl" onClick={() => setLiveOrdersPage((prev) => Math.max(1, prev - 1))} disabled={safePage === 1}>
                    Önceki
                  </Button>
                  <Button variant="outline" className="rounded-2xl" onClick={() => setLiveOrdersPage((prev) => Math.min(totalPages, prev + 1))} disabled={safePage === totalPages}>
                    Sonraki
                  </Button>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
    );
  }

  function renderAdminPanel() {
    const selectedTemplate = editableTemplates.find((item) => item.key === selectedTemplateKey) || editableTemplates[0];

    const updateTemplateField = (field: "subject" | "preview", value: string) => {
      setEditableTemplates((prev) => prev.map((item) => (item.key === selectedTemplateKey ? { ...item, [field]: value } : item)));
    };

    const adminMenu = [
      { key: "dashboard", label: "Anasayfa", icon: Home, desc: "İstatistik ve canlı sipariş" },
      { key: "add-product", label: "Ürün Ekle", icon: Plus, desc: "Yeni ürün oluştur" },
      { key: "edit-products", label: "Ürün Düzenleme", icon: Pencil, desc: "Stok ve içerik yönet" },
      { key: "notifications", label: "Bildirimler", icon: Bell, desc: "Kampanya ve toplu gönderim" },
      { key: "mail-templates", label: "Mail Şablonları", icon: Mail, desc: "Şablon içeriklerini düzenle" },
      { key: "settings", label: "Ayarlar", icon: Settings, desc: "İşletme yapılandırması" },
    ];

    return (
      <div className="space-y-6">
        <Card className="rounded-3xl border-0 shadow-md">
          <CardContent className="p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="text-sm font-medium text-orange-600">İşletme Paneli</div>
                <div className="mt-1 text-2xl font-bold text-zinc-900">Miraç Büfe yönetim alanı</div>
                <div className="mt-1 text-sm text-zinc-500">Menüler arasında geçiş yap, siparişleri yönet, kampanya gönder ve içerikleri düzenle.</div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-orange-500">{ownerStats.activeOrders} aktif sipariş</Badge>
                <Badge variant="outline">{ownerStats.totalProducts} ürün</Badge>
                <Badge variant="outline">{phoneNotificationLogs.length} push logu</Badge>
              </div>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-3 xl:grid-cols-6">
              {adminMenu.map((item) => {
                const Icon = item.icon;
                const active = adminSection === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => setAdminSection(item.key)}
                    className={`rounded-3xl p-4 text-left ring-1 transition ${active ? "bg-orange-500 text-white ring-orange-500 shadow-md" : "bg-zinc-50 text-zinc-800 ring-zinc-100 hover:bg-white"}`}
                  >
                    <div className={`inline-flex rounded-2xl p-3 ${active ? "bg-white/20 text-white" : "bg-white text-orange-600"}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="mt-4 font-semibold">{item.label}</div>
                    <div className={`mt-1 text-xs ${active ? "text-white/80" : "text-zinc-500"}`}>{item.desc}</div>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {adminSection === "dashboard" ? (
          <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-5 xl:grid-cols-6">
              {[
                { label: "Toplam Ürün", value: String(ownerStats.totalProducts), icon: Receipt },
                { label: "Popüler Ürün", value: String(ownerStats.popularCount), icon: Star },
                { label: "Öne Çıkan", value: String(ownerStats.featuredCount), icon: Truck },
                { label: "Aktif Sipariş", value: String(ownerStats.activeOrders), icon: ClipboardList },
                { label: "Stokta Yok", value: String(ownerStats.outOfStockCount), icon: Trash2 },
                { label: "Günlük Ciro", value: currency(orders.reduce((sum, item) => sum + item.total, 0)), icon: CreditCard },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <Card key={stat.label} className="rounded-3xl border-0 shadow-md">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-zinc-500">{stat.label}</div>
                          <div className="mt-2 text-2xl font-bold">{stat.value}</div>
                        </div>
                        <div className="rounded-2xl bg-orange-100 p-3 text-orange-600"><Icon className="h-5 w-5" /></div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-6">
                <Card className="rounded-3xl border-0 shadow-md">
                  <CardHeader>
                    <CardTitle>Hızlı Özet</CardTitle>
                    <CardDescription>İşletme ekranının üst menüsünden tüm işlemlere hızlı geçiş</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                      <div className="text-sm text-zinc-500">Okunmamış Bildirim</div>
                      <div className="mt-2 text-2xl font-bold">{ownerStats.unreadNotifications}</div>
                    </div>
                    <div className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                      <div className="text-sm text-zinc-500">Toplam Cihaz Bildirimi</div>
                      <div className="mt-2 text-2xl font-bold">{phoneNotificationLogs.length}</div>
                    </div>
                    <div className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                      <div className="text-sm text-zinc-500">En Çok Satan</div>
                      <div className="mt-2 text-lg font-bold">{products.find((item) => item.popular)?.name || "-"}</div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="rounded-3xl border-0 shadow-md">
                  <CardHeader>
                    <CardTitle>Son 5 Sipariş</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    {orders.slice(0, 5).map((order) => (
                      <div key={`mini-${order.id}`} className="flex items-center justify-between rounded-2xl bg-zinc-50 p-3 ring-1 ring-zinc-100">
                        <span>#{order.orderNumber} • {order.customerName}</span>
                        <span className="font-semibold">{currency(order.total)}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="rounded-3xl border-0 shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5 text-orange-500" /> Müşteri Listesi</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    {customerSummary.slice(0, 6).map((customer: any) => (
                      <div key={customer.contact} className="rounded-2xl bg-zinc-50 p-3 ring-1 ring-zinc-100">
                        <div className="font-medium">{customer.name}</div>
                        <div className="mt-1 text-zinc-500">{customer.contact}</div>
                        <div className="mt-2 flex items-center justify-between">
                          <span>{customer.count} sipariş</span>
                          <span className="font-semibold text-orange-600">{currency(customer.total)}</span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        ) : null}

        {adminSection === "add-product" ? (
          <Card className="rounded-3xl border-0 shadow-md">
            <CardHeader>
              <CardTitle>{editingId ? "Ürünü Düzenle" : "Yeni Ürün Ekle"}</CardTitle>
              <CardDescription>Yeni ürünleri bu menüden kolayca ekle</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2"><Label>Ürün adı</Label><Input value={productForm.name} onChange={(e) => handleFormChange("name", e.target.value)} placeholder="Örn: Karışık Tost" className="rounded-2xl" /></div>
                <div className="space-y-2"><Label>Fiyat</Label><Input type="number" value={productForm.price} onChange={(e) => handleFormChange("price", e.target.value)} placeholder="Örn: 120" className="rounded-2xl" /></div>
                <div className="space-y-2"><Label>Ücretsiz için Puan</Label><Input type="number" value={productForm.rewardPoints} onChange={(e) => handleFormChange("rewardPoints", e.target.value)} placeholder="Örn: 250" className="rounded-2xl" /></div>
                <div className="space-y-2"><Label>Kategori</Label><Input value={productForm.category} onChange={(e) => handleFormChange("category", e.target.value)} placeholder="Tostlar / İçecekler / Atıştırmalıklar" className="rounded-2xl" /></div>
                <div className="space-y-2 sm:col-span-2">
                  <Label>Ürün Görseli</Label>
                  <input type="file" accept="image/*" capture="environment" onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const url = URL.createObjectURL(file);
                    handleFormChange("image", url);
                  }} className="w-full rounded-2xl border p-2 text-sm" />
                  {productForm.image ? <div className="mt-2 h-28 overflow-hidden rounded-xl bg-zinc-100"><img src={productForm.image} alt="preview" className="h-full w-full object-cover" /></div> : null}
                </div>
                <div className="space-y-2 sm:col-span-2"><Label>Açıklama</Label><Textarea value={productForm.desc} onChange={(e) => handleFormChange("desc", e.target.value)} placeholder="Ürün detayını yaz" className="min-h-[96px] rounded-2xl" /></div>
                <div className="space-y-2 sm:col-span-2"><Label>Etiketler</Label><Input value={productForm.tags} onChange={(e) => handleFormChange("tags", e.target.value)} placeholder="Soğuk, Çok Satan, Yeni" className="rounded-2xl" /></div>
                <div className="space-y-3 sm:col-span-2">
                  <div className="flex items-center justify-between gap-3">
                    <Label>Varyantlar</Label>
                    <Button type="button" variant="outline" className="rounded-2xl" onClick={addVariantRow}>
                      <Plus className="mr-2 h-4 w-4" /> Yeni Varyant
                    </Button>
                  </div>
                  <div className="space-y-3 rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                    {getVariantRows().length ? (
                      getVariantRows().map((row, index) => (
                        <div key={`variant-row-${index}`} className="grid gap-3 sm:grid-cols-[1fr_180px_52px]">
                          <Input
                            value={row.label}
                            onChange={(e) => updateVariantRow(index, "label", e.target.value)}
                            placeholder="Varyant ismi"
                            className="rounded-2xl bg-white"
                          />
                          <Input
                            type="number"
                            value={row.price}
                            onChange={(e) => updateVariantRow(index, "price", e.target.value)}
                            placeholder="Fiyat"
                            className="rounded-2xl bg-white"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            className="h-10 rounded-2xl px-0 text-red-600 hover:text-red-700"
                            onClick={() => removeVariantRow(index)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-2xl bg-white p-4 text-sm text-zinc-500 ring-1 ring-zinc-100">
                        Henüz varyant eklenmedi. Üstteki butonla yeni varyant oluştur.
                      </div>
                    )}
                  </div>
                  <div className="text-xs text-zinc-500">İlk kutuya varyant adı, ikinci kutuya ek fiyat yaz. Ücretsiz seçenek için fiyatı 0 bırak.</div>
                </div>
              </div>

              <div className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                <Label className="mb-3 block">Kampanya Etiketi</Label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { title: "Bugüne özel indirim" },
                    { title: "Gece kampanyası" },
                    { title: "Yeni ürünler geldi" },
                  ].map((preset) => {
                    const active = productForm.campaign === preset.title;
                    return (
                      <button
                        key={preset.title}
                        type="button"
                        onClick={() => handleFormChange("campaign", active ? "" : preset.title)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${active ? "bg-orange-500 text-white" : "bg-zinc-100 text-zinc-700"}`}
                      >
                        {preset.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-3 rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                <div className="flex items-center justify-between"><div><Label className="font-medium">Ana sayfa kampanyalarında göster</Label><div className="text-xs text-zinc-500">Seçilirse üstteki kampanyalar slider alanında görünür</div></div><Switch checked={productForm.showOnHomeCampaigns} onCheckedChange={(checked) => handleFormChange("showOnHomeCampaigns", checked)} /></div>
                <div className="flex items-center justify-between"><div><Label className="font-medium">Stok durumu</Label></div><Switch checked={productForm.inStock} onCheckedChange={(checked) => handleFormChange("inStock", checked)} /></div>
                <div className="flex items-center justify-between"><div><Label className="font-medium">Popüler etiketi</Label></div><Switch checked={productForm.popular} onCheckedChange={(checked) => handleFormChange("popular", checked)} /></div>
                <div className="flex items-center justify-between"><div><Label className="font-medium">Öne çıkan ürün</Label></div><Switch checked={productForm.featured} onCheckedChange={(checked) => handleFormChange("featured", checked)} /></div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button onClick={handleSaveProduct} className="rounded-2xl bg-orange-500 text-white hover:bg-orange-600">{editingId ? "Güncelle" : "Ürünü Ekle"}</Button>
                <Button variant="outline" onClick={resetProductForm} className="rounded-2xl">Formu Temizle</Button>
              </div>
            </CardContent>
          </Card>
        ) : null}

        {adminSection === "edit-products" ? (
          <Card className="rounded-3xl border-0 shadow-md">
            <CardHeader>
              <CardTitle>Ürün Düzenleme</CardTitle>
              <CardDescription>Mevcut ürünleri düzenle, sil ve stok yönetimi yap</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {products.map((product) => (
                  <div key={product.id} className="flex flex-col gap-4 rounded-3xl bg-zinc-50 p-4 ring-1 ring-zinc-100 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-20 w-20 overflow-hidden rounded-2xl bg-zinc-100"><img src={product.image} alt={product.name} className={`h-full w-full object-cover ${product.inStock === false ? "grayscale opacity-60" : ""}`} /></div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-lg font-semibold">{product.name}</h4>
                          <Badge variant="outline" className="rounded-full">{product.category}</Badge>
                          {product.popular ? <Badge className="rounded-full bg-orange-100 text-orange-700 hover:bg-orange-100">Popüler</Badge> : null}
                          {product.campaign ? <Badge className="rounded-full bg-purple-100 text-purple-700 hover:bg-purple-100">{product.campaign}</Badge> : null}
                          {product.showOnHomeCampaigns ? <Badge className="rounded-full bg-amber-100 text-amber-700 hover:bg-amber-100">Ana Sayfa Kampanya</Badge> : null}
                          {product.featured ? <Badge className="rounded-full bg-zinc-900 text-white hover:bg-zinc-900">Öne Çıkan</Badge> : null}
                          {product.inStock === false ? <Badge className="rounded-full bg-red-100 text-red-700 hover:bg-red-100">Stokta Yok</Badge> : null}
                        </div>
                        <p className="mt-1 text-sm text-zinc-500">{product.desc}</p>
                        {product.options?.length ? <div className="mt-2 text-xs text-zinc-500">Varyantlar: {product.options.map((option: any) => `${option.label} (+${option.price} TL)`).join(", ")}</div> : null}
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                          <span className="font-semibold text-orange-600">{currency(product.price)}</span>
                          {(product.rewardPoints || 0) > 0 ? <Badge className="rounded-full bg-emerald-100 text-emerald-700 hover:bg-emerald-100">{product.rewardPoints} puana ücretsiz</Badge> : null}
                          {!!product.tags?.length ? <span className="flex flex-wrap gap-2">{product.tags.map((tag: string) => <Badge key={tag} variant="secondary" className="rounded-full">#{tag}</Badge>)}</span> : null}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 md:justify-end">
                      <Button variant="outline" onClick={() => { handleEditProduct(product); setAdminSection("add-product"); }} className="rounded-2xl"><Pencil className="mr-2 h-4 w-4" /> Düzenle</Button>
                      <Button variant="outline" onClick={() => handleDeleteProduct(product.id)} className="rounded-2xl text-red-600 hover:text-red-700"><Trash2 className="mr-2 h-4 w-4" /> Sil</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : null}

        {adminSection === "notifications" ? (
          <div className="space-y-6">
            <Card className="rounded-3xl border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Send className="h-5 w-5 text-emerald-600" /> WhatsApp Sipariş Bildirimi</CardTitle>
                <CardDescription>Yeni siparişlerde işletme hattına hazır WhatsApp mesaj linki oluştur</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>İşletme WhatsApp Numarası</Label>
                    <Input value={whatsAppSettings.adminPhone} onChange={(e) => setWhatsAppSettings((prev) => ({ ...prev, adminPhone: e.target.value }))} placeholder="905xxxxxxxxx" className="rounded-2xl" />
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                    <div>
                      <div className="font-medium">Sistem aktif</div>
                      <div className="text-sm text-zinc-500">Yeni siparişte WhatsApp linki oluştur</div>
                    </div>
                    <Switch checked={whatsAppSettings.enabled} onCheckedChange={(checked) => setWhatsAppSettings((prev) => ({ ...prev, enabled: checked }))} />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>Mesaj Şablonu</Label>
                    <Textarea value={whatsAppSettings.template} onChange={(e) => setWhatsAppSettings((prev) => ({ ...prev, template: e.target.value }))} className="min-h-[130px] rounded-2xl" />
                    <div className="text-xs text-zinc-500">Kullanılabilir değişkenler: order_no, customer, delivery_type, total, address, items, note</div>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100 md:col-span-2">
                    <div>
                      <div className="font-medium">Mesaj linkini otomatik aç</div>
                      <div className="text-sm text-zinc-500">Yeni sipariş geldiğinde WhatsApp sekmesi otomatik açılsın</div>
                    </div>
                    <Switch checked={whatsAppSettings.autoOpen} onCheckedChange={(checked) => setWhatsAppSettings((prev) => ({ ...prev, autoOpen: checked }))} />
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button className="rounded-2xl bg-emerald-600 text-white hover:bg-emerald-700" onClick={sendWhatsAppTestMessage}>
                    <Send className="mr-2 h-4 w-4" /> Test WhatsApp Mesajı
                  </Button>
                  <Badge variant="outline" className="rounded-full px-4 py-2">Durum: {whatsAppSettings.enabled ? "Aktif" : "Pasif"}</Badge>
                </div>
                <div className="space-y-3 rounded-3xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                  <div className="font-medium">Son WhatsApp Logları</div>
                  {whatsAppLogs.slice(0, 5).map((log) => (
                    <div key={log.id} className="rounded-2xl bg-white p-3 ring-1 ring-zinc-100">
                      <div className="flex items-center justify-between gap-3">
                        <div className="font-medium">{log.title}</div>
                        <div className="text-xs text-zinc-400">{log.time}</div>
                      </div>
                      <div className="mt-1 text-sm text-zinc-500">{log.detail}</div>
                      {log.url ? <a href={log.url} target="_blank" rel="noreferrer" className="mt-2 inline-flex text-sm font-medium text-emerald-700">WhatsApp'ta Aç</a> : null}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-0 shadow-md">
              <CardHeader>
                <CardTitle>Kampanya ve Toplu Mesaj Gönder</CardTitle>
                <CardDescription>Yazdığın metni tüm kullanıcılara mail ve telefon push bildirimi olarak gönder</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2 md:col-span-2">
                    <Label>Başlık</Label>
                    <Input value={broadcastForm.title} onChange={(e) => setBroadcastForm((prev) => ({ ...prev, title: e.target.value }))} placeholder="Örn: Bugüne özel %10 indirim" className="rounded-2xl" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>Mesaj</Label>
                    <Textarea value={broadcastForm.message} onChange={(e) => setBroadcastForm((prev) => ({ ...prev, message: e.target.value }))} placeholder="Kampanya veya duyuru mesajını yaz" className="min-h-[140px] rounded-2xl" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { title: "Bugüne özel indirim", message: "%10 indirim başladı. Hemen sipariş ver!" },
                    { title: "Gece kampanyası", message: "Gece siparişlerinde seçili ürünlerde fırsat var." },
                    { title: "Yeni ürünler geldi", message: "Yeni tost ve içecek seçeneklerini uygulamada keşfet." },
                  ].map((preset) => (
                    <button
                      key={preset.title}
                      onClick={() => setBroadcastForm((prev) => ({ ...prev, title: preset.title, message: preset.message }))}
                      className="rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-700"
                    >
                      {preset.title}
                    </button>
                  ))}
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center justify-between rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                    <div>
                      <div className="font-medium">Telefon bildirimi gönder</div>
                      <div className="text-sm text-zinc-500">Tüm müşterilere telefon bildirimi simülasyonu</div>
                    </div>
                    <Switch checked={broadcastForm.sendPhone} onCheckedChange={(checked) => setBroadcastForm((prev) => ({ ...prev, sendPhone: checked }))} />
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                    <div>
                      <div className="font-medium">Mail olarak gönder</div>
                      <div className="text-sm text-zinc-500">Tüm kayıtlı kullanıcılara mail gönderim akışı</div>
                    </div>
                    <Switch checked={broadcastForm.sendEmail} onCheckedChange={(checked) => setBroadcastForm((prev) => ({ ...prev, sendEmail: checked }))} />
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button className="rounded-2xl bg-orange-500 text-white hover:bg-orange-600" onClick={sendBroadcastCampaign}>
                    <Send className="mr-2 h-4 w-4" /> Tüm Kullanıcılara Gönder
                  </Button>
                  <Badge variant="outline" className="rounded-full px-4 py-2">Alıcı sayısı: {[...new Set(orders.map((order) => order.customerPhone).filter(Boolean).concat(profile.email ? [profile.email] : []))].length}</Badge>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
              <Card className="rounded-3xl border-0 shadow-md">
                <CardHeader>
                  <CardTitle>Müşteri ve Sistem Bildirimleri</CardTitle>
                  <CardDescription>Uygulama içi bildirim akışını buradan takip et</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-zinc-500">Toplam bildirim</div>
                    <Button variant="outline" className="rounded-2xl" onClick={markAllNotificationsRead}>Tümünü Okundu Yap</Button>
                  </div>
                  {notifications.map((item) => (
                    <div key={item.id} className={`rounded-2xl p-4 ring-1 ${item.read ? "bg-white ring-zinc-100" : "bg-orange-50 ring-orange-100"}`}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="font-medium">{item.title}</div>
                        {!item.read ? <Badge className="bg-orange-500">Yeni</Badge> : <Badge variant="outline">Okundu</Badge>}
                      </div>
                      <div className="mt-1 text-sm text-zinc-600">{item.message}</div>
                      <div className="mt-2 text-xs text-zinc-400">{item.time}</div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="rounded-3xl border-0 shadow-md">
                <CardHeader>
                  <CardTitle>Telefon Bildirim Logları</CardTitle>
                  <CardDescription>Admin ve müşteri cihazına giden bildirimlerin özeti</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {phoneNotificationLogs.map((log) => (
                    <div key={log.id} className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                      <div className="flex items-center justify-between gap-3">
                        <div className="font-medium">{log.title}</div>
                        <Badge variant="outline">{log.audience === "admin" ? "Admin" : "Müşteri"}</Badge>
                      </div>
                      <div className="mt-1 text-sm text-zinc-600">{log.detail}</div>
                      <div className="mt-2 text-xs text-zinc-400">{log.time}</div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        ) : null}

        {adminSection === "mail-templates" ? (
          <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
            <Card className="rounded-3xl border-0 shadow-md">
              <CardHeader>
                <CardTitle>Mail Şablonları</CardTitle>
                <CardDescription>Konuyu ve içeriği düzenleyebilirsin</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {editableTemplates.map((template) => (
                  <button
                    key={template.key}
                    onClick={() => setSelectedTemplateKey(template.key)}
                    className={`w-full rounded-2xl p-3 text-left ring-1 ${selectedTemplateKey === template.key ? "bg-orange-50 ring-orange-200" : "bg-zinc-50 ring-zinc-100"}`}
                  >
                    <div className="font-medium">{template.subject}</div>
                    <div className="mt-1 text-xs text-zinc-500">{template.trigger}</div>
                  </button>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-0 shadow-md">
              <CardHeader>
                <CardTitle>Şablon Düzenle</CardTitle>
                <CardDescription>Seçilen mail şablonunu canlı olarak güncelle</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Konu</Label>
                  <Input value={selectedTemplate?.subject || ""} onChange={(e) => updateTemplateField("subject", e.target.value)} className="rounded-2xl" />
                </div>
                <div className="space-y-2">
                  <Label>İçerik</Label>
                  <Textarea value={selectedTemplate?.preview || ""} onChange={(e) => updateTemplateField("preview", e.target.value)} className="min-h-[180px] rounded-2xl" />
                </div>
                <div className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                  <div className="text-sm font-medium text-zinc-700">Canlı Önizleme</div>
                  <div className="mt-2 font-semibold">{selectedTemplate?.subject}</div>
                  <div className="mt-2 text-sm leading-6 text-zinc-600">{selectedTemplate?.preview}</div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : null}

        {adminSection === "settings" ? (
          <div className="space-y-6">
            <Card className="rounded-3xl border-0 shadow-md">
              <CardHeader>
                <CardTitle>İşletme Ayarları</CardTitle>
                <CardDescription>İşletme bilgileri ve sipariş ayarları</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>İşletme Adı</Label>
                    <Input value={businessSettings.businessName} onChange={(e) => setBusinessSettings((p) => ({ ...p, businessName: e.target.value }))} className="rounded-2xl" />
                  </div>
                  <div className="space-y-2">
                    <Label>Admin E-posta</Label>
                    <Input value={businessSettings.adminEmail} onChange={(e) => setBusinessSettings((p) => ({ ...p, adminEmail: e.target.value }))} className="rounded-2xl" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>Logo URL</Label>
                    <Input value={businessSettings.logo} onChange={(e) => setBusinessSettings((p) => ({ ...p, logo: e.target.value }))} className="rounded-2xl" />
                  </div>
                  <div className="space-y-2">
                    <Label>Kurye Ücreti</Label>
                    <Input value={businessSettings.deliveryFee} onChange={(e) => setBusinessSettings((p) => ({ ...p, deliveryFee: e.target.value }))} className="rounded-2xl" />
                  </div>
                  <div className="space-y-2">
                    <Label>Poşet Ücreti</Label>
                    <Input value={businessSettings.bagFee} onChange={(e) => setBusinessSettings((p) => ({ ...p, bagFee: e.target.value }))} className="rounded-2xl" />
                  </div>
                  <div className="space-y-2">
                    <Label>Çalışma Saatleri</Label>
                    <Input value={businessSettings.workingHours} onChange={(e) => setBusinessSettings((p) => ({ ...p, workingHours: e.target.value }))} className="rounded-2xl" />
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                    <div>
                      <div className="font-medium">İşletme Açık mı?</div>
                      <div className="text-sm text-zinc-500">Kapalı olursa sipariş alma pasiflenir</div>
                    </div>
                    <Switch checked={businessSettings.isOpen} onCheckedChange={(checked) => setBusinessSettings((p) => ({ ...p, isOpen: checked }))} />
                  </div>
                </div>
                <div className="rounded-2xl bg-orange-50 p-4 text-sm text-zinc-600 ring-1 ring-orange-100">
                  Bu alanlar şu an demo ayarlardır. İleride veritabanına bağlanınca kalıcı olarak saklanacak.
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-0 shadow-md">
              <CardHeader>
                <CardTitle>Ana Sayfa Banner Yönetimi</CardTitle>
                <CardDescription>Öne çıkan ürünler üstündeki ve sayfanın en altındaki reklam bannerlarını buradan düzenle</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {homeBanners.map((banner, index) => (
                  <div key={banner.id} className="rounded-3xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{index === 0 ? "Öne Çıkan Ürünler Üstü Reklam" : "En Alt Reklam Bannerı"}</div>
                        <div className="text-sm text-zinc-500">Ana sayfada gösterilecek içerik</div>
                      </div>
                      <Badge className={index === 0 ? "bg-orange-500" : "bg-purple-700"}>{index === 0 ? "Üst Reklam" : "Alt Reklam"}</Badge>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2 md:col-span-2">
                        <Label>Başlık</Label>
                        <Input value={banner.title} onChange={(e) => updateHomeBanner(banner.id, "title", e.target.value)} className="rounded-2xl" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label>Üst Küçük Yazı</Label>
                        <Input value={banner.subtitle} onChange={(e) => updateHomeBanner(banner.id, "subtitle", e.target.value)} className="rounded-2xl" />
                      </div>
                      <div className="space-y-2">
                        <Label>Badge / Kısa Etiket</Label>
                        <Input value={banner.badge} onChange={(e) => updateHomeBanner(banner.id, "badge", e.target.value)} className="rounded-2xl" />
                      </div>
                      <div className="space-y-2">
                        <Label>Buton / CTA Yazısı</Label>
                        <Input value={banner.cta} onChange={(e) => updateHomeBanner(banner.id, "cta", e.target.value)} className="rounded-2xl" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label>Görsel URL</Label>
                        <Input value={banner.image} onChange={(e) => updateHomeBanner(banner.id, "image", e.target.value)} className="rounded-2xl" placeholder="https://..." />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-0 shadow-md">
              <CardHeader>
                <CardTitle>Ürünler Sayfası Reklam Yönetimi</CardTitle>
                <CardDescription>Favoriler altındaki ve ürün listesi ortasındaki reklam alanlarını buradan düzenle</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {productBanners.map((banner, index) => (
                  <div key={banner.id} className="rounded-3xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{index === 0 ? "Favoriler Altı Reklam" : "Ürün Listesi Orta Reklam"}</div>
                        <div className="text-sm text-zinc-500">Ürünler ekranında gösterilecek içerik</div>
                      </div>
                      <Badge className={index === 0 ? "bg-orange-500" : "bg-purple-700"}>{index === 0 ? "Üst Alan" : "Orta Alan"}</Badge>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2 md:col-span-2">
                        <Label>Başlık</Label>
                        <Input value={banner.title} onChange={(e) => updateProductBanner(banner.id, "title", e.target.value)} className="rounded-2xl" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label>Üst Küçük Yazı</Label>
                        <Input value={banner.subtitle} onChange={(e) => updateProductBanner(banner.id, "subtitle", e.target.value)} className="rounded-2xl" />
                      </div>
                      <div className="space-y-2">
                        <Label>Badge / Kısa Etiket</Label>
                        <Input value={banner.badge} onChange={(e) => updateProductBanner(banner.id, "badge", e.target.value)} className="rounded-2xl" />
                      </div>
                      <div className="space-y-2">
                        <Label>Buton / CTA Yazısı</Label>
                        <Input value={banner.cta} onChange={(e) => updateProductBanner(banner.id, "cta", e.target.value)} className="rounded-2xl" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label>Görsel URL</Label>
                        <Input value={banner.image} onChange={(e) => updateProductBanner(banner.id, "image", e.target.value)} className="rounded-2xl" placeholder="https://..." />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        ) : null}
      </div>
    );
  }

  function renderMobileScreen() {
    const fullScreenAppViews = ["login", "register", "forgot-password", "addresses", "address-edit", "checkout", "success", "notification-settings", "order-history", "order-detail"];
    const shouldShowBottomNav = !fullScreenAppViews.includes(appScreen);

    let mobileContent: React.ReactNode;

    if (bottomTab === "notifications") mobileContent = renderNotificationsScreen();
    else if (appScreen === "notification-settings") mobileContent = renderNotificationSettingsScreen();
    else if (appScreen === "login") mobileContent = renderLoginScreen();
    else if (appScreen === "forgot-password") mobileContent = renderForgotPasswordScreen();
    else if (appScreen === "register") mobileContent = renderRegisterScreen();
    else if (appScreen === "addresses") mobileContent = renderAddressesScreen();
    else if (appScreen === "address-edit") mobileContent = renderAddressEditScreen();
    else if (appScreen === "order-history") mobileContent = renderOrderHistoryScreen();
    else if (appScreen === "checkout") mobileContent = renderCheckoutScreen();
    else if (appScreen === "success") mobileContent = renderSuccessScreen();
    else if (appScreen === "order-detail") mobileContent = renderOrderDetailScreen();
    else if (bottomTab === "products") mobileContent = renderProductsScreen();
    else if (bottomTab === "cart") mobileContent = renderCartScreen();
    else if (bottomTab === "profile") mobileContent = renderProfileScreen();
    else if (bottomTab === "contact") mobileContent = renderContactScreen();
    else mobileContent = renderHomeScreen();

    return (
      <div className="bg-zinc-50">
        {mobileContent}
        {shouldShowBottomNav ? (
          <BottomNav
            active={bottomTab}
            setActive={setBottomTab}
            cartCount={cartCount}
            unreadNotifications={ownerStats.unreadNotifications}
          />
        ) : null}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-zinc-50 text-zinc-900">
      <div className="mx-auto max-w-7xl p-4 md:p-8">
        <div className="mb-6 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
          <Card className="rounded-3xl border-0 shadow-lg shadow-orange-100">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-700"><Store className="h-4 w-4" /> Miraç Büfe</div>
                  <h1 className="text-3xl font-bold tracking-tight md:text-5xl">Gelişmiş müşteri akışı + işletme paneli</h1>
                  <p className="mt-3 max-w-2xl text-sm text-zinc-600 md:text-base">Tek büfe için müşteri kayıt, adres yönetimi, gel-al / teslim seçimi, demo PayTR ve iyzico akışı, sepet, ödeme ve sipariş yönetimi hazırlandı.</p>
                </div>
                <div className="hidden rounded-3xl bg-zinc-900 p-4 text-white md:block"><Smartphone className="h-8 w-8" /></div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-100"><div className="text-sm text-zinc-500">Teslimat modeli</div><div className="mt-1 font-semibold">Siparişle Teslim + Gel-Al</div></div>
                <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-100"><div className="text-sm text-zinc-500">Online ödeme</div><div className="mt-1 font-semibold">PayTR Demo + iyzico Demo</div></div>
                <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-100"><div className="text-sm text-zinc-500">Bildirim modeli</div><div className="mt-1 font-semibold">Uygulama içi + SMTP e-posta</div></div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 bg-zinc-900 text-white shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-400">Panel özeti</p>
                  <h2 className="text-2xl font-bold">Sipariş Takibi</h2>
                </div>
                <ShieldCheck className="h-6 w-6 text-orange-400" />
              </div>
              <div className="mt-5 space-y-3">
                {[`Aktif Sipariş: ${ownerStats.activeOrders}`, `Toplam Ürün: ${ownerStats.totalProducts}`, `Okunmamış Bildirim: ${ownerStats.unreadNotifications}`].map((step) => (
                  <div key={step} className="rounded-2xl bg-white/10 p-3 text-sm">{step}</div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-orange-500/15 p-4 text-sm text-zinc-200">Admin panelden sipariş durumunu Yeni, Onaylandı, Hazırlanıyor, Yolda, Hazır ve Teslim Edildi olarak değiştirebilirsin.</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="customer" className="w-full">
          <TabsList className={`mb-6 grid w-full rounded-2xl bg-white p-1 shadow-sm ring-1 ring-zinc-200 ${isAdminUser ? "grid-cols-4" : "grid-cols-1"}`}>
            <TabsTrigger value="customer" className="rounded-xl">Müşteri Uygulaması</TabsTrigger>
            {isAdminUser ? <TabsTrigger value="payments" className="rounded-xl">Ödeme Altyapısı</TabsTrigger> : null}
            {isAdminUser ? <TabsTrigger value="owner" className="rounded-xl">İşletme Paneli</TabsTrigger> : null}
            {isAdminUser ? <TabsTrigger value="live-orders" className="rounded-xl">Canlı Siparişler</TabsTrigger> : null}
          </TabsList>

          <TabsContent value="customer">
            <div className="mx-auto max-w-md overflow-hidden rounded-[36px] border border-zinc-200 bg-white shadow-2xl shadow-zinc-200/60">
              {renderMobileScreen()}
            </div>
          </TabsContent>

          {isAdminUser ? (
            <TabsContent value="payments">
              <div className="grid gap-5 lg:grid-cols-2">
                <Card className="rounded-3xl border-0 shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5 text-orange-500" /> Demo Online Ödeme Altyapısı</CardTitle>
                    <CardDescription>Gerçek entegrasyon öncesi kullanıcı akışı hazır</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className={`rounded-3xl border p-4 ${paymentProvider === "paytr" ? "border-purple-800 bg-purple-50" : "border-zinc-200"}`}>
                        <div className="font-semibold">PayTR</div>
                        <div className="mt-2 text-sm text-zinc-500">Iframe / token akışı için uygun ön hazırlık</div>
                      </div>
                      <div className={`rounded-3xl border p-4 ${paymentProvider === "iyzico" ? "border-purple-800 bg-purple-50" : "border-zinc-200"}`}>
                        <div className="font-semibold">iyzico</div>
                        <div className="mt-2 text-sm text-zinc-500">Checkout Form / callback akışı için uygun ön hazırlık</div>
                      </div>
                    </div>
                    <div className="rounded-3xl bg-zinc-50 p-4 text-sm text-zinc-600">Bu demo sürümde kart alanları önyüzde gösteriliyor. Gerçek projede sipariş oluşturma, hash/token üretme, callback doğrulama ve ödeme sonucu işleme backend üzerinden bağlanacak.</div>
                  </CardContent>
                </Card>

                <Card className="rounded-3xl border-0 shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Mail className="h-5 w-5 text-orange-500" /> Bildirim ve SMTP</CardTitle>
                    <CardDescription>Uygulama içi bildirim + e-posta bildirim altyapısı</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-2xl bg-orange-50 p-4 text-sm text-zinc-600 ring-1 ring-orange-100">
                      Giriş akışı telefon kodu yerine e-posta ve şifre mantığına çevrildi. SMTP gerçek projede sunucu tarafında tutulmalıdır.
                    </div>
                    <div className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">Uygulama içi bildirim</div>
                          <div className="text-sm text-zinc-500">Sipariş durumları kullanıcıya anlık görünür</div>
                        </div>
                        <Badge className="bg-orange-500">Aktif</Badge>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">E-posta bildirimleri</div>
                          <div className="text-sm text-zinc-500">SMTP ile sipariş, üyelik ve şifre işlemleri gönderilir</div>
                        </div>
                        <Switch checked={emailNotificationsEnabled} onCheckedChange={setEmailNotificationsEnabled} />
                      </div>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      <Input value={smtpSettings.host} onChange={(e) => updateSmtpField("host", e.target.value)} placeholder="SMTP Host" className="rounded-2xl" />
                      <Input value={smtpSettings.port} onChange={(e) => updateSmtpField("port", e.target.value)} placeholder="SMTP Port" className="rounded-2xl" />
                      <Input value={smtpSettings.username} onChange={(e) => updateSmtpField("username", e.target.value)} placeholder="SMTP Kullanıcı" className="rounded-2xl" />
                      <Input value={smtpSettings.password} onChange={(e) => updateSmtpField("password", e.target.value)} placeholder="SMTP Şifre" className="rounded-2xl" type="password" />
                      <Input value={smtpSettings.fromName} onChange={(e) => updateSmtpField("fromName", e.target.value)} placeholder="Gönderen Adı" className="rounded-2xl" />
                      <Input value={smtpSettings.fromEmail} onChange={(e) => updateSmtpField("fromEmail", e.target.value)} placeholder="Gönderen E-postası" className="rounded-2xl" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-5 rounded-3xl border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Send className="h-5 w-5 text-orange-500" /> E-posta Şablonları</CardTitle>
                  <CardDescription>Kayıt, şifre sıfırlama ve sipariş akışları için hazır şablonlar</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 lg:grid-cols-2">
                    {emailTemplates.map((template) => (
                      <div key={template.key} className="rounded-3xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="font-semibold text-zinc-900">{template.subject}</div>
                            <div className="mt-1 text-xs font-medium text-orange-600">{template.trigger}</div>
                          </div>
                          <Badge variant="outline">{template.key}</Badge>
                        </div>
                        <div className="mt-3 rounded-2xl bg-white p-4 text-sm leading-6 text-zinc-600 ring-1 ring-zinc-100">
                          {template.preview}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ) : null}

          {isAdminUser ? <TabsContent value="owner">{renderAdminPanel()}</TabsContent> : null}
          {isAdminUser ? <TabsContent value="live-orders">{renderLiveOrdersPanel()}</TabsContent> : null}
        </Tabs>
      </div>
    </div>
  );
}
