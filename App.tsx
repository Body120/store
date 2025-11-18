import { useMemo, useState, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  Settings,
  LogIn,
  LayoutDashboard,
  Palette,
  Link as LinkIcon,
  Plus,
  ChevronRight,
  Eye,
  PhoneCall,
  Facebook,
  Instagram,
  Send,
  Twitter,
} from "lucide-react";
import "./index.css";

// Types
interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  categoryId: string;
}

interface Category {
  id: string;
  name: string;
}

interface DesignSettings {
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  cardColor: string;
  textColor: string;
  fontSize: "sm" | "md" | "lg";
  cardAnimation: "float" | "scale" | "fade";
}

interface SocialLinks {
  facebook?: string;
  whatsapp?: string;
  telegram?: string;
  tiktok?: string;
  twitter?: string;
  instagram?: string;
}

interface AdminState {
  username: string;
  password: string;
}

interface AlertMessage {
  id: number;
  type: "success" | "error";
  message: string;
}

// Mock Data
const mockCategories: Category[] = [
  { id: "all", name: "كل المنتجات" },
  { id: "perfume", name: "عطور فاخرة" },
  { id: "skincare", name: "عناية بالبشرة" },
  { id: "decor", name: "ديكور منزلي" },
];

const mockProducts: Product[] = [
  {
    id: "1",
    name: "عطر العنبر الملكي",
    description:
      "مزيج غني من العنبر وخشب الصندل مع نفحات الفانيلا الدافئة لتجربة فاخرة تدوم طوال اليوم.",
    image:
      "https://cdn.pixabay.com/photo/2021/08/03/06/47/perfume-6518634_1280.jpg",
    categoryId: "perfume",
  },
  {
    id: "2",
    name: "مجموعة العناية الذهبية",
    description:
      "روتين متكامل للعناية بالبشرة مع خلاصات الورد الدمشقي والكولاجين البحري لنعومة وإشراقة فورية.",
    image:
      "https://cdn.pixabay.com/photo/2021/08/03/06/43/bottles-6518626_1280.jpg",
    categoryId: "skincare",
  },
  {
    id: "3",
    name: "مبخرة الأرابيسك",
    description:
      "قطعة ديكور معدنية مع تصميم أرابيسك محفور يدويًا ولمسات نحاسية تعطر المكان بأسلوب راقٍ.",
    image:
      "https://cdn.pixabay.com/photo/2021/10/30/08/23/desert-6753766_1280.jpg",
    categoryId: "decor",
  },
  {
    id: "4",
    name: "باقة المسك الأبيض",
    description:
      "توليفة عطرية خفيفة مع المسك الأبيض والياسمين الليلي تعكس إحساسًا نقيًا وأنيقًا طوال اليوم.",
    image:
      "https://cdn.pixabay.com/photo/2021/09/18/20/50/truffles-6636081_1280.jpg",
    categoryId: "perfume",
  },
];

const mockDesignSettings: DesignSettings = {
  primaryColor: "#b5976d",
  accentColor: "#d9c7a3",
  backgroundColor: "#f5f3ef",
  cardColor: "#ffffff",
  textColor: "#2d2a26",
  fontSize: "md",
  cardAnimation: "float",
};

const mockSocialLinks: SocialLinks = {
  facebook: "https://facebook.com/yourbrand",
  instagram: "https://instagram.com/yourbrand",
  whatsapp: "https://wa.me/966500000000",
  telegram: "https://t.me/yourbrand",
  twitter: "https://x.com/yourbrand",
  tiktok: "https://www.tiktok.com/@yourbrand",
};

const mockAdminState: AdminState = {
  username: "admin",
  password: "1234",
};

const fontSizeClassMap = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

const cardAnimationVariants = {
  float: { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } },
  scale: { initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 } },
  fade: { initial: { opacity: 0 }, animate: { opacity: 1 } },
};

const sidebarVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0 },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [designSettings, setDesignSettings] = useState<DesignSettings>(mockDesignSettings);
  const [whatsappLink, setWhatsappLink] = useState(mockSocialLinks.whatsapp || "");
  const [socialLinks, setSocialLinks] = useState<SocialLinks>(mockSocialLinks);
  const [adminCredentials, setAdminCredentials] = useState<AdminState>(mockAdminState);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [alerts, setAlerts] = useState<AlertMessage[]>([]);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [activeAdminTab, setActiveAdminTab] = useState<
    "products" | "categories" | "order" | "design" | "social" | "account"
  >("products");
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isMobileCategoriesOpen, setIsMobileCategoriesOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter((product) => product.categoryId === activeCategory);
  }, [activeCategory, products]);

  const selectedProduct = useMemo(() => {
    return products.find((product) => product.id === selectedProductId) || null;
  }, [products, selectedProductId]);

  const openAlert = (message: string, type: "success" | "error" = "success") => {
    const id = Date.now();
    setAlerts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setAlerts((prev) => prev.filter((alert) => alert.id !== id));
    }, 2200);
  };

  const handleLogin = () => {
    if (
      loginForm.username.trim() === adminCredentials.username &&
      loginForm.password === adminCredentials.password
    ) {
      setIsAdminAuthenticated(true);
      openAlert("تم تسجيل الدخول بنجاح");
    } else {
      openAlert("بيانات الدخول غير صحيحة", "error");
    }
  };

  const handleAddCategory = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) {
      openAlert("يرجى إدخال اسم التصنيف", "error");
      return;
    }

    const newCategory: Category = {
      id: `${Date.now()}`,
      name: trimmed,
    };

    setCategories((prev) => [...prev, newCategory]);
    openAlert("تم إضافة التصنيف بنجاح");
  };

  const handleAddProduct = (product: Omit<Product, "id">) => {
    const newProduct: Product = { ...product, id: `${Date.now()}` };
    setProducts((prev) => [...prev, newProduct]);
    openAlert("تم إضافة المنتج بنجاح");
  };

  const handleDesignChange = (changes: Partial<DesignSettings>) => {
    setDesignSettings((prev) => ({ ...prev, ...changes }));
    openAlert("تم تحديث التصميم");
  };

  const handleSocialChange = (changes: SocialLinks) => {
    setSocialLinks((prev) => ({ ...prev, ...changes }));
    if (changes.whatsapp) {
      setWhatsappLink(changes.whatsapp);
    }
    openAlert("تم حفظ الروابط الاجتماعية");
  };

  const handleAccountChange = (changes: Partial<AdminState>) => {
    setAdminCredentials((prev) => ({ ...prev, ...changes }));
    openAlert("تم تحديث بيانات الحساب");
  };

  const handleOrderLinkChange = (link: string) => {
    setWhatsappLink(link);
    setSocialLinks((prev) => ({ ...prev, whatsapp: link }));
    openAlert("تم حفظ رابط الطلب");
  };

  const resetAdmin = () => {
    setIsAdminAuthenticated(false);
    setLoginForm({ username: "", password: "" });
  };

  const renderAlerts = () => (
    <div className="fixed top-4 right-4 space-y-3 z-50">
      <AnimatePresence>
        {alerts.map((alert) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`rounded-2xl px-5 py-3 shadow-lg backdrop-blur-sm border text-sm flex items-center gap-3 ${
              alert.type === "success"
                ? "bg-emerald-50/90 border-emerald-200 text-emerald-900"
                : "bg-rose-50/90 border-rose-200 text-rose-900"
            }`}
          >
            {alert.type === "success" ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <X className="w-5 h-5" />
            )}
            <span>{alert.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );

  const renderSidebar = () => (
    <motion.aside
      className="hidden lg:block w-72 shrink-0"
      variants={sidebarVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div
        className="rounded-4xl p-6 shadow-2xl bg-white/90 border border-white/40 backdrop-blur-md sticky top-8"
        style={{ color: designSettings.textColor }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">التصنيفات</h2>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-full bg-white shadow-inner"
            onClick={() => setIsSidebarOpen((prev) => !prev)}
            aria-label="تبديل القائمة"
          >
            <Menu className="w-5 h-5" />
          </motion.button>
        </div>

        <AnimatePresence initial={false}>
          {(isSidebarOpen ? categories : categories.slice(0, 1)).map((category) => (
            <motion.button
              key={category.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              whileHover={{ x: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveCategory(category.id)}
              className={`w-full text-right rounded-3xl px-5 py-3 mb-3 transition-all border ${
                activeCategory === category.id
                  ? "bg-[var(--category-active-bg,#f2e7d8)] border-transparent shadow-lg"
                  : "bg-white/60 border-white/80 hover:bg-white"
              }`}
            >
              <span className="flex items-center justify-between gap-3">
                <ChevronRight className="w-4 h-4" />
                <span>{category.name}</span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>

        <p className="text-xs text-neutral-500 mt-6 leading-relaxed">
          البيانات هنا معبأة تجريبيًا ويمكن ربطها بنظام إدارة حقيقي عبر واجهات برمجة التطبيقات.
        </p>
      </div>
    </motion.aside>
  );

  const renderProductCard = (product: Product) => (
    <motion.div
      key={product.id}
      variants={cardAnimationVariants[designSettings.cardAnimation]}
      initial="initial"
      animate="animate"
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group rounded-4xl overflow-hidden shadow-[0_24px_45px_-20px_rgba(0,0,0,0.25)] border border-white/40 backdrop-blur-xl relative"
      style={{ background: designSettings.cardColor }}
    >
      <div className="relative overflow-hidden">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover"
          initial={{ scale: 1.05 }}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0" />
        <motion.button
          className="absolute top-4 left-4 bg-white/90 text-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setSelectedProductId(product.id)}
        >
          <Eye className="w-4 h-4" />
          <span>تفاصيل المنتج</span>
        </motion.button>
      </div>

      <div className="p-6 space-y-4" style={{ color: designSettings.textColor }}>
        <div className="space-y-2">
          <h3 className={`text-xl font-semibold ${fontSizeClassMap[designSettings.fontSize]}`}>
            {product.name}
          </h3>
          <p className="text-sm text-neutral-600 leading-relaxed">
            {product.description}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="flex-1 py-3 rounded-3xl text-center font-semibold text-white"
            style={{
              background: designSettings.primaryColor,
              boxShadow: "0 12px 30px -12px rgba(0,0,0,0.35)",
            }}
            onClick={() => {
              if (whatsappLink) {
                window.open(whatsappLink, "_blank");
              } else {
                openAlert("يرجى إضافة رابط الطلب من لوحة التحكم", "error");
              }
            }}
          >
            اطلب الآن
          </motion.button>
        </div>
      </div>
    </motion.div>
  );

  const renderProductModal = () => (
    <AnimatePresence>
      {selectedProduct && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <motion.div
            className="absolute inset-0 bg-black/50"
            onClick={() => setSelectedProductId(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="relative max-w-3xl w-full rounded-4xl overflow-hidden bg-white shadow-2xl"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0" />
              </div>
              <div className="p-8 space-y-6" style={{ color: designSettings.textColor }}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold">{selectedProduct.name}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed mt-2">
                      {selectedProduct.description}
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ rotate: -90 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 rounded-full bg-neutral-100"
                    onClick={() => setSelectedProductId(null)}
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>

                <div>
                  <p className="text-sm text-neutral-500">
                    يمكن تحديث محتوى هذه النافذة ديناميكيًا عبر الربط مع واجهة برمجة تطبيقات.
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="w-full py-3 rounded-3xl text-center font-semibold text-white"
                  style={{
                    background: designSettings.primaryColor,
                    boxShadow: "0 12px 30px -12px rgba(0,0,0,0.35)",
                  }}
                  onClick={() => {
                    if (whatsappLink) {
                      window.open(whatsappLink, "_blank");
                    } else {
                      openAlert("يرجى إضافة رابط الطلب من لوحة التحكم", "error");
                    }
                  }}
                >
                  تحدث معنا عبر واتساب
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const renderSocialLinks = () => {
    const socialItems = [
      { key: "facebook", label: "فيسبوك", icon: Facebook },
      { key: "whatsapp", label: "واتساب", icon: PhoneCall },
      { key: "telegram", label: "تيليجرام", icon: Send },
      { key: "tiktok", label: "تيك توك", icon: LinkIcon },
      { key: "twitter", label: "اكس", icon: Twitter },
      { key: "instagram", label: "إنستجرام", icon: Instagram },
    ] as const;

    return (
      <div className="flex flex-wrap-reverse gap-3 mt-10">
        {socialItems.map(({ key, label, icon: Icon }) => {
          const link = socialLinks[key];
          if (!link) return null;
          return (
            <motion.a
              key={key}
              href={link}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -4 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 border border-white/60 shadow-sm"
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm font-medium">{label}</span>
            </motion.a>
          );
        })}
      </div>
    );
  };

  const renderStorefront = () => (
    <section
      className="min-h-screen w-full relative overflow-hidden"
      style={{
        background: designSettings.backgroundColor,
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ffffff_0%,transparent_55%)]" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col lg:flex-row gap-12">
        {renderSidebar()}

        <div className="flex-1">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm tracking-wide"
                style={{
                  background: designSettings.accentColor,
                  color: designSettings.textColor,
                }}
              >
                متجر إلكتروني فاخر
              </span>
              <h1 className="text-3xl lg:text-5xl font-semibold mt-4" style={{ color: designSettings.textColor }}>
                اكتشف تشكيلة منتجاتنا المختارة بعناية
              </h1>
              <p className="mt-4 text-neutral-600 leading-relaxed">
                منصة حديثة لعرض المنتجات دون الحاجة إلى تسجيل دخول، مع تجربة بصرية مبهرة ومسارات تفاعلية سلسة تعكس هوية العلامة التجارية.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsAdmin(true)}
                className="px-6 py-3 rounded-3xl font-semibold text-white"
                style={{ background: designSettings.primaryColor }}
              >
                لوحة التحكم
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsMobileCategoriesOpen(true)}
                className="px-6 py-3 rounded-3xl font-semibold border border-neutral-200 bg-white text-neutral-800 lg:hidden"
              >
                التصنيفات
              </motion.button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <AnimatePresence>
              {filteredProducts.map((product) => renderProductCard(product))}
            </AnimatePresence>
          </div>

          {renderSocialLinks()}
        </div>
      </div>

      {renderProductModal()}

      <AnimatePresence>
        {isMobileCategoriesOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex items-end"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <motion.div
              className="absolute inset-0 bg-black/40"
              onClick={() => setIsMobileCategoriesOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="relative w-full bg-white rounded-t-[32px] border-t border-neutral-200 p-6 space-y-4"
              initial={{ y: 120 }}
              animate={{ y: 0 }}
              exit={{ y: 120 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">التصنيفات</h3>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsMobileCategoriesOpen(false)}
                  className="p-2 rounded-full bg-neutral-100"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {categories.map((category) => (
                  <motion.button
                    key={category.id}
                    whileTap={{ scale: 0.97 }}
                    className={`w-full text-right rounded-3xl px-5 py-3 border ${
                      activeCategory === category.id
                        ? "bg-neutral-900 text-white border-neutral-900"
                        : "bg-neutral-50 border-transparent"
                    }`}
                    onClick={() => {
                      setActiveCategory(category.id);
                      setIsMobileCategoriesOpen(false);
                    }}
                  >
                    {category.name}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );

  const renderTabButton = (
    key: typeof activeAdminTab,
    label: string,
    icon: ReactNode
  ) => (
    <motion.button
      key={key}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => setActiveAdminTab(key)}
      className={`flex items-center gap-3 px-5 py-3 rounded-3xl border text-sm font-medium transition-all ${
        activeAdminTab === key
          ? "bg-black text-white border-black"
          : "bg-white text-black border-neutral-200"
      }`}
    >
      {icon}
      <span>{label}</span>
    </motion.button>
  );

  const renderAdminTabs = () => (
    <div className="flex flex-wrap gap-3 mt-10">
      {renderTabButton("products", "إدارة المنتجات", <LayoutDashboard className="w-4 h-4" />)}
      {renderTabButton("categories", "التصنيفات", <Menu className="w-4 h-4" />)}
      {renderTabButton("order", "إعداد الطلب", <PhoneCall className="w-4 h-4" />)}
      {renderTabButton("design", "تصميم الواجهة", <Palette className="w-4 h-4" />)}
      {renderTabButton("social", "روابط التواصل", <LinkIcon className="w-4 h-4" />)}
      {renderTabButton("account", "إعدادات الحساب", <Settings className="w-4 h-4" />)}
    </div>
  );

  const renderAdminContent = () => {
    switch (activeAdminTab) {
      case "products":
        return (
          <div className="grid lg:grid-cols-2 gap-10 mt-12">
            <form
              className="rounded-4xl bg-white/80 border border-white/40 shadow-xl p-8 space-y-6"
              onSubmit={(event) => {
                event.preventDefault();

                const formData = new FormData(event.currentTarget);
                const newProduct = {
                  name: formData.get("name") as string,
                  description: formData.get("description") as string,
                  image: formData.get("image") as string,
                  categoryId: (formData.get("category") as string) || "all",
                };

                handleAddProduct(newProduct);
                event.currentTarget.reset();
              }}
            >
              <div className="flex items-center gap-3">
                <Plus className="w-5 h-5" />
                <h3 className="text-lg font-semibold">إضافة منتج جديد</h3>
              </div>

              <label className="block text-sm font-medium">اسم المنتج</label>
              <motion.input
                name="name"
                required
                className="w-full rounded-3xl border border-neutral-200 px-4 py-3 bg-white"
                whileFocus={{ borderColor: designSettings.primaryColor }}
              />

              <label className="block text-sm font-medium">رابط الصورة</label>
              <motion.input
                name="image"
                required
                className="w-full rounded-3xl border border-neutral-200 px-4 py-3 bg-white"
              />

              <label className="block text-sm font-medium">التصنيف</label>
              <motion.select
                name="category"
                className="w-full rounded-3xl border border-neutral-200 px-4 py-3 bg-white"
              >
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </motion.select>

              <label className="block text-sm font-medium">وصف مختصر</label>
              <motion.textarea
                name="description"
                className="w-full rounded-3xl border border-neutral-200 px-4 py-3 bg-white h-28"
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-3 rounded-3xl text-white font-semibold"
                style={{ background: designSettings.primaryColor }}
              >
                حفظ المنتج
              </motion.button>
            </form>

            <div className="rounded-4xl bg-white/60 border border-white/40 shadow-xl p-8">
              <h3 className="text-lg font-semibold mb-4">المنتجات الحالية</h3>
              <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-4 bg-white rounded-3xl border border-neutral-100 shadow-sm p-4"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-24 h-24 rounded-2xl object-cover"
                    />
                    <div>
                      <h4 className="text-base font-semibold">{product.name}</h4>
                      <p className="text-xs text-neutral-500 mt-1 line-clamp-2">
                        {product.description}
                      </p>
                      <span className="inline-flex items-center gap-2 text-[11px] bg-neutral-100 text-neutral-600 rounded-full px-3 py-1 mt-2">
                        <Menu className="w-3 h-3" />
                        {categories.find((cat) => cat.id === product.categoryId)?.name ||
                          "غير مصنف"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "categories":
        return (
          <div className="grid lg:grid-cols-2 gap-10 mt-12">
            <form
              className="rounded-4xl bg-white/80 border border-white/40 shadow-xl p-8 space-y-6"
              onSubmit={(event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                handleAddCategory(formData.get("name") as string);
                event.currentTarget.reset();
              }}
            >
              <div className="flex items-center gap-3">
                <Plus className="w-5 h-5" />
                <h3 className="text-lg font-semibold">إضافة تصنيف</h3>
              </div>

              <label className="block text-sm font-medium">اسم التصنيف</label>
              <motion.input
                name="name"
                required
                className="w-full rounded-3xl border border-neutral-200 px-4 py-3 bg-white"
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-3 rounded-3xl text-white font-semibold"
                style={{ background: designSettings.primaryColor }}
              >
                حفظ التصنيف
              </motion.button>
            </form>

            <div className="rounded-4xl bg-white/60 border border-white/40 shadow-xl p-8">
              <h3 className="text-lg font-semibold mb-4">التصنيفات الحالية</h3>
              <ul className="space-y-3">
                {categories.map((category) => (
                  <li
                    key={category.id}
                    className="flex items-center justify-between rounded-3xl bg-white px-4 py-3 border border-neutral-100"
                  >
                    <span>{category.name}</span>
                    <ChevronRight className="w-4 h-4 text-neutral-400" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case "order":
        return (
          <div className="mt-12">
            <form
              className="rounded-4xl bg-white/80 border border-white/40 shadow-xl p-8 space-y-6 max-w-2xl"
              onSubmit={(event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                handleOrderLinkChange(formData.get("whatsapp") as string);
              }}
            >
              <div className="flex items-center gap-3">
                <PhoneCall className="w-5 h-5" />
                <h3 className="text-lg font-semibold">رابط الطلب عبر واتساب</h3>
              </div>

              <p className="text-sm text-neutral-500 leading-relaxed">
                قم بإدخال رابط الطلب الخاص بالواتساب وسيظهر تلقائيًا على صفحة المستخدم.
              </p>

              <motion.input
                name="whatsapp"
                required
                defaultValue={whatsappLink}
                className="w-full rounded-3xl border border-neutral-200 px-4 py-3 bg-white"
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-3 rounded-3xl text-white font-semibold"
                style={{ background: designSettings.primaryColor }}
              >
                حفظ الرابط
              </motion.button>
            </form>
          </div>
        );

      case "design":
        return (
          <div className="grid lg:grid-cols-2 gap-10 mt-12">
            <form
              className="rounded-4xl bg-white/80 border border-white/40 shadow-xl p-8 space-y-6"
              onSubmit={(event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                handleDesignChange({
                  primaryColor: formData.get("primaryColor") as string,
                  accentColor: formData.get("accentColor") as string,
                  backgroundColor: formData.get("backgroundColor") as string,
                  cardColor: formData.get("cardColor") as string,
                  textColor: formData.get("textColor") as string,
                  fontSize: formData.get("fontSize") as DesignSettings["fontSize"],
                  cardAnimation: formData.get("cardAnimation") as DesignSettings["cardAnimation"],
                });
              }}
            >
              <div className="flex items-center gap-3">
                <Palette className="w-5 h-5" />
                <h3 className="text-lg font-semibold">ألوان الواجهة</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: "primaryColor", label: "اللون الرئيسي" },
                  { name: "accentColor", label: "لون اللمسات" },
                  { name: "backgroundColor", label: "لون الخلفية" },
                  { name: "cardColor", label: "لون البطاقات" },
                  { name: "textColor", label: "لون النص" },
                ].map(({ name, label }) => (
                  <label key={name} className="text-xs font-medium tracking-wide">
                    {label}
                    <motion.input
                      name={name}
                      defaultValue={(designSettings as Record<string, string>)[name]}
                      className="w-full rounded-3xl border border-neutral-200 px-4 py-3 bg-white mt-2"
                    />
                  </label>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <label className="text-xs font-medium">
                  حجم الخط
                  <motion.select
                    name="fontSize"
                    defaultValue={designSettings.fontSize}
                    className="w-full rounded-3xl border border-neutral-200 px-4 py-3 bg-white mt-2"
                  >
                    <option value="sm">صغير</option>
                    <option value="md">متوسط</option>
                    <option value="lg">كبير</option>
                  </motion.select>
                </label>

                <label className="text-xs font-medium">
                  حركة البطاقات
                  <motion.select
                    name="cardAnimation"
                    defaultValue={designSettings.cardAnimation}
                    className="w-full rounded-3xl border border-neutral-200 px-4 py-3 bg-white mt-2"
                  >
                    <option value="float">ارتفاع طفيف</option>
                    <option value="scale">تكبير لطيف</option>
                    <option value="fade">تلاشي ناعم</option>
                  </motion.select>
                </label>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-3 rounded-3xl text-white font-semibold"
                style={{ background: designSettings.primaryColor }}
              >
                حفظ التعديلات
              </motion.button>
            </form>

            <div
              className="rounded-4xl bg-white/50 border border-white/40 shadow-xl p-8"
              style={{ borderColor: designSettings.accentColor }}
            >
              <h3 className="text-lg font-semibold mb-4">معاينة فورية</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">
                يتم تطبيق التعديلات مباشرة على واجهة المتجر المعروضة على اليمين. يمكن ربط هذه الإعدادات بخادم إدارة لإعادة تحميل القيم من قاعدة البيانات.
              </p>
            </div>
          </div>
        );

      case "social":
        return (
          <form
            className="rounded-4xl bg-white/80 border border-white/40 shadow-xl p-8 space-y-6 mt-12 max-w-3xl"
            onSubmit={(event) => {
              event.preventDefault();
              const formData = new FormData(event.currentTarget);
              handleSocialChange({
                facebook: formData.get("facebook") as string,
                whatsapp: formData.get("whatsapp") as string,
                telegram: formData.get("telegram") as string,
                tiktok: formData.get("tiktok") as string,
                twitter: formData.get("twitter") as string,
                instagram: formData.get("instagram") as string,
              });
            }}
          >
            <div className="flex items-center gap-3">
              <LinkIcon className="w-5 h-5" />
              <h3 className="text-lg font-semibold">روابط التواصل الاجتماعي</h3>
            </div>

            <div className="grid lg:grid-cols-2 gap-4">
              {[
                { name: "facebook", label: "فيسبوك" },
                { name: "whatsapp", label: "واتساب" },
                { name: "telegram", label: "تيليجرام" },
                { name: "tiktok", label: "تيك توك" },
                { name: "twitter", label: "اكس" },
                { name: "instagram", label: "إنستجرام" },
              ].map(({ name, label }) => (
                <label key={name} className="text-xs font-medium">
                  {label}
                  <motion.input
                    name={name}
                    defaultValue={(socialLinks as Record<string, string | undefined>)[name] ?? ""}
                    className="w-full rounded-3xl border border-neutral-200 px-4 py-3 bg-white mt-2"
                  />
                </label>
              ))}
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-3 rounded-3xl text-white font-semibold"
              style={{ background: designSettings.primaryColor }}
            >
              حفظ الروابط
            </motion.button>
          </form>
        );

      case "account":
        return (
          <form
            className="rounded-4xl bg-white/80 border border-white/40 shadow-xl p-8 space-y-6 mt-12 max-w-2xl"
            onSubmit={(event) => {
              event.preventDefault();
              const formData = new FormData(event.currentTarget);
              handleAccountChange({
                username: formData.get("username") as string,
                password: formData.get("password") as string,
              });
            }}
          >
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5" />
              <h3 className="text-lg font-semibold">بيانات الحساب</h3>
            </div>

            <label className="text-xs font-medium">
              اسم المستخدم
              <motion.input
                name="username"
                defaultValue={adminCredentials.username}
                className="w-full rounded-3xl border border-neutral-200 px-4 py-3 bg-white mt-2"
              />
            </label>

            <label className="text-xs font-medium">
              كلمة المرور
              <motion.input
                name="password"
                type="password"
                defaultValue={adminCredentials.password}
                className="w-full rounded-3xl border border-neutral-200 px-4 py-3 bg-white mt-2"
              />
            </label>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-3 rounded-3xl text-white font-semibold"
              style={{ background: designSettings.primaryColor }}
            >
              حفظ البيانات
            </motion.button>
          </form>
        );

      default:
        return null;
    }
  };

  const renderAdminPanel = () => (
    <section className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-neutral-100 py-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm tracking-wide bg-black text-white">
              لوحة التحكم
            </span>
            <h1 className="text-3xl lg:text-4xl font-semibold mt-4">إدارة المحتوى والتصميم</h1>
            <p className="mt-3 text-neutral-500">
              تحكم بجميع جوانب المتجر من المنتجات والتصنيفات وحتى تجربة المستخدم والألوان.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setIsAdmin(false)}
            className="px-6 py-3 rounded-3xl font-semibold text-white"
            style={{ background: designSettings.primaryColor }}
          >
            عرض المتجر
          </motion.button>
        </div>

        {renderAdminTabs()}

        <div className="mt-8">
          <p className="text-xs text-neutral-400">
            البيانات الحالية مخزنة مؤقتًا في الذاكرة. <strong>TODO:</strong> ربط الطلبات والتعديلات بواجهة YouWare البرمجية بعد اعتماد هيكل الـ backend.
          </p>
        </div>

        {renderAdminContent()}
      </div>
    </section>
  );

  const renderAdminLogin = () => (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f7f4ef] via-white to-[#f2ece4] px-6 py-16">
      <div className="max-w-lg w-full rounded-4xl bg-white/80 backdrop-blur-xl shadow-2xl border border-white/40 p-12 space-y-8">
        <div className="space-y-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neutral-900 text-white"
          >
            <LogIn className="w-7 h-7" />
          </motion.div>
          <h1 className="text-3xl font-semibold">تسجيل دخول المدير</h1>
          <p className="text-sm text-neutral-500">
            أدخل بيانات الدخول للوصول إلى لوحة التحكم وإدارة المتجر.
          </p>
        </div>

        <form
          className="space-y-6"
          onSubmit={(event) => {
            event.preventDefault();
            handleLogin();
          }}
        >
          <label className="text-xs font-medium block">
            اسم المستخدم
            <motion.input
              value={loginForm.username}
              onChange={(event) =>
                setLoginForm((prev) => ({ ...prev, username: event.target.value }))
              }
              className="mt-2 w-full rounded-3xl border border-neutral-200 px-4 py-3 bg-white"
            />
          </label>

          <label className="text-xs font-medium block">
            كلمة المرور
            <motion.input
              type="password"
              value={loginForm.password}
              onChange={(event) =>
                setLoginForm((prev) => ({ ...prev, password: event.target.value }))
              }
              className="mt-2 w-full rounded-3xl border border-neutral-200 px-4 py-3 bg-white"
            />
          </label>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-3 rounded-3xl text-white font-semibold"
            style={{ background: designSettings.primaryColor }}
          >
            دخول
          </motion.button>
        </form>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            setIsAdmin(false);
            setIsAdminAuthenticated(false);
            resetAdmin();
          }}
          className="w-full py-3 rounded-3xl bg-neutral-100 text-neutral-600 font-semibold"
        >
          الرجوع إلى المتجر
        </motion.button>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen" style={{ background: designSettings.backgroundColor }}>
      {renderAlerts()}

      {!isAdmin ? (
        renderStorefront()
      ) : isAdminAuthenticated ? (
        renderAdminPanel()
      ) : (
        renderAdminLogin()
      )}
    </div>
  );
}

export default App;
