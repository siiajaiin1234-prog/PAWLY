import {
  ArrowRight,
  BadgeCheck,
  Bath,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Hand,
  Heart,
  PawPrint,
  Scissors,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { FormEvent, MouseEvent, useMemo, useState } from 'react';
import {
  ADOPTABLE_PETS,
  CATEGORIES,
  CATEGORY_CARDS,
  CUSTOMER_REVIEWS,
  formatINR,
  GROOMING_PACKAGES,
  GROOMING_QA_ITEMS,
  HOME_QA_ITEMS,
  PAWLY_CATALOG,
  PAWLY_IMAGES,
  SERVICE_OPTIONS,
} from '../data/pawlyData';
import { CATEGORY_SLUG_MAP } from '../seo';
import {
  BookingRecord,
  HomeSection,
  PageRoute,
  Product,
  ProductCategory,
} from '../types';
import { SafeImage } from './SafeImage';

interface HomePageProps {
  activeCategory: ProductCategory;
  wishlistIds: string[];
  onSelectCategory: (cat: ProductCategory, updateUrl?: boolean) => void;
  onNavigateHomeSection: (
    section: HomeSection,
    category?: ProductCategory
  ) => void;
  onAddToCart: (id: string, qty?: number) => void;
  onToggleWishlist: (id: string) => void;
  onOpenProduct: (product: Product) => void;
  onBookAppointment: (
    booking: Omit<BookingRecord, 'id' | 'createdAt'>
  ) => BookingRecord;
  onNavigatePage: (page: PageRoute, petId?: string) => void;
  onSubscribeNewsletter: (email: string) => void;
}

const WHY_PAWLY = [
  {
    icon: ClipboardCheck,
    title: 'Carefully Selected Products',
    desc: 'Every item is vetted for safe, non-toxic materials and thoughtful ergonomics.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality You Can Trust',
    desc: 'Clean ingredient labels and durable craftsmanship tested by real pets.',
  },
  {
    icon: Truck,
    title: 'Convenient Online Shopping',
    desc: 'Fast pan-India doorstep delivery with effortless reorder and bag tracking.',
  },
  {
    icon: PawPrint,
    title: 'Products for Every Pet',
    desc: 'Tailored sizes, formulas, and enrichment for puppies, senior dogs, and indoor cats.',
  },
  {
    icon: Sparkles,
    title: 'Premium Pet Care',
    desc: 'Gentle, fear-free salon grooming and everyday wellness guidance in one place.',
  },
];

const GROOMING_SERVICES = [
  {
    icon: Bath,
    title: 'Bathing',
    desc: 'Warm hydro-bath with soothing oatmeal and chamomile cleansers, followed by low-noise blow drying.',
  },
  {
    icon: Scissors,
    title: 'Hair Trimming',
    desc: 'Breed-standard scissor styling, sanitary trims, and paw-pad tidying for comfortable movement.',
  },
  {
    icon: PawPrint,
    title: 'Nail Trimming',
    desc: "Precision clipping and smooth filing to prevent snagging and protect your pet's posture.",
  },
  {
    icon: Sparkles,
    title: 'Coat Care',
    desc: 'Gentle de-shedding, tangle-free conditioning masks, and natural coat-shine misting.',
  },
  {
    icon: Hand,
    title: 'Basic Hygiene',
    desc: 'Gentle ear-canal wiping, tear-stain cleaning, and soothing paw-butter massage.',
  },
];

export function HomePage({
  activeCategory,
  wishlistIds,
  onSelectCategory,
  onNavigateHomeSection,
  onAddToCart,
  onToggleWishlist,
  onOpenProduct,
  onBookAppointment,
  onNavigatePage,
  onSubscribeNewsletter,
}: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState<
    'all' | 'under-800' | '800-1500' | 'over-1500'
  >('all');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc'>(
    'popular'
  );

  // Booking form state
  const [bookOwner, setBookOwner] = useState('');
  const [bookPhone, setBookPhone] = useState('');
  const [bookPet, setBookPet] = useState('');
  const [bookType, setBookType] = useState('Dog');
  const [bookService, setBookService] = useState(SERVICE_OPTIONS[0]);
  const [bookDate, setBookDate] = useState('');
  const [bookTime, setBookTime] = useState('10:00 AM');
  const [latestBooking, setLatestBooking] = useState<BookingRecord | null>(
    null
  );

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    fn();
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PAWLY_CATALOG.filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory)
        return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.desc.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (priceFilter === 'under-800' && p.price >= 800) return false;
      if (priceFilter === '800-1500' && (p.price < 800 || p.price > 1500))
        return false;
      if (priceFilter === 'over-1500' && p.price <= 1500) return false;
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc')
      return [...list].sort((a, b) => b.price - a.price);
    return [...list].sort((a, b) => b.pop - a.pop);
  }, [activeCategory, searchQuery, priceFilter, sortBy]);

  const handleChoosePackage = (pkgName: string) => {
    const match = SERVICE_OPTIONS.find((opt) => opt.includes(pkgName));
    if (match) setBookService(match);
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    const saved = onBookAppointment({
      owner: bookOwner.trim(),
      phone: bookPhone.trim(),
      pet: bookPet.trim(),
      petType: bookType,
      service: bookService,
      date: bookDate,
      time: bookTime,
    });
    setLatestBooking(saved);
    setBookOwner('');
    setBookPhone('');
    setBookPet('');
    setBookDate('');
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    onSubscribeNewsletter(newsletterEmail.trim());
    setNewsletterDone(true);
    setNewsletterEmail('');
  };

  return (
    <main className="flex-1">
      {/* HERO SECTION */}
      <section className="bg-surface py-section-sm lg:py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col items-start gap-6">
              <span className="inline-flex items-center gap-2 text-secondary font-label text-label-md">
                <BadgeCheck className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>Because They Deserve the Best</span>
              </span>
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                Everything They Need. All in One Place.
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
                Discover natural pet essentials, gentle studio grooming, and
                thoughtful care for your dogs and cats.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="/pet-shop"
                  onClick={(e) =>
                    handleLink(e, () => onNavigateHomeSection('shop'))
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-on-primary hover:bg-primary-container transition-colors duration-180 font-label text-label-lg whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Pet Essentials</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>
                <a
                  href="/pet-grooming-services"
                  onClick={(e) =>
                    handleLink(e, () => onNavigateHomeSection('services'))
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-7 py-3.5 text-on-surface hover:bg-warm-beige transition-colors duration-180 font-label text-label-lg whitespace-nowrap cursor-pointer"
                >
                  <span>Discover Grooming Services</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="relative rounded-[24px] overflow-hidden border border-outline-variant bg-warm-beige aspect-[16/10]">
                <SafeImage
                  src={PAWLY_IMAGES.heroDogCat}
                  alt="Calm golden retriever and warm tabby cat relaxing together on a cream bouclé sofa in a sunlit living room"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="bg-warm-beige py-section-sm lg:py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Shop by Category
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Thoughtfully curated essentials for daily nourishment, play,
                comfort, and style.
              </p>
            </div>
            <a
              href="/pet-shop"
              onClick={(e) =>
                handleLink(e, () => onNavigateHomeSection('shop', 'All'))
              }
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:underline whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              <span>Browse all pet products</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 items-stretch">
            {CATEGORY_CARDS.map((cat) => (
              <a
                key={cat.category}
                href={`/pet-shop/${CATEGORY_SLUG_MAP[cat.category]}`}
                onClick={(e) =>
                  handleLink(e, () =>
                    onNavigateHomeSection('shop', cat.category)
                  )
                }
                className="group h-full text-left rounded-[20px] bg-surface-container-lowest border border-outline-variant p-3 flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-180 cursor-pointer"
              >
                <div className="aspect-square w-full rounded-[12px] overflow-hidden bg-surface-container-low">
                  <SafeImage
                    src={cat.img}
                    alt={`${cat.label} — ${cat.subtitle}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-280"
                  />
                </div>
                <div className="flex flex-col gap-0.5 px-1 pb-1">
                  <h3 className="font-title text-title-md text-on-surface leading-snug">
                    {cat.label}
                  </h3>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {cat.subtitle}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FULL SHOP SECTION */}
      <section
        id="shop"
        className="scroll-mt-24 bg-surface py-section-sm lg:py-section"
      >
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant pb-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Shop PAWLY Essentials
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant">
                16 thoughtfully crafted products across nutrition, play,
                grooming, apparel, and rest.
              </p>
            </div>
            <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
              Showing {filteredProducts.length} product
              {filteredProducts.length === 1 ? '' : 's'}
            </span>
          </div>

          {/* Filters Bar */}
          <div className="rounded-[24px] bg-warm-beige border border-outline-variant p-5 flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-5 relative flex items-center">
                <Search
                  className="w-[18px] h-[18px] absolute left-4 text-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products by name or ingredient..."
                  className="w-full rounded-full border border-outline-variant bg-surface-container-lowest pl-11 pr-4 py-2.5 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
              <div className="md:col-span-4">
                <select
                  value={priceFilter}
                  onChange={(e) =>
                    setPriceFilter(
                      e.target.value as
                        | 'all'
                        | 'under-800'
                        | '800-1500'
                        | 'over-1500'
                    )
                  }
                  aria-label="Filter by price"
                  className="w-full rounded-full border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="all">All Prices (₹499 – ₹4,299)</option>
                  <option value="under-800">Under ₹800</option>
                  <option value="800-1500">₹800 – ₹1,500</option>
                  <option value="over-1500">Over ₹1,500</option>
                </select>
              </div>
              <div className="md:col-span-3">
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value as 'popular' | 'price-asc' | 'price-desc'
                    )
                  }
                  aria-label="Sort products"
                  className="w-full rounded-full border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="popular">Sort: Popularity</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {CATEGORIES.map((cat) => {
                const active = cat === activeCategory;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectCategory(cat, true)}
                    className={`rounded-full px-4 py-1.5 font-label text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-soft-peach'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-[24px] bg-warm-beige p-10 text-center flex flex-col items-center gap-3">
              <p className="font-body text-body-lg text-on-surface-variant">
                No products match your current filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setPriceFilter('all');
                  onSelectCategory('All', true);
                }}
                className="rounded-full bg-primary px-6 py-2.5 text-on-primary font-label text-label-md hover:bg-primary-container transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {filteredProducts.map((p) => {
                const wished = wishlistIds.includes(p.id);
                return (
                  <article
                    key={p.id}
                    className="h-full rounded-[24px] bg-surface-container-lowest border border-outline-variant p-4 flex flex-col justify-between gap-4 hover:-translate-y-0.5 transition-transform duration-180"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="relative aspect-square rounded-[16px] overflow-hidden bg-surface-container-low">
                        <button
                          type="button"
                          onClick={() => onOpenProduct(p)}
                          aria-label={`View details for ${p.name}`}
                          className="block w-full h-full cursor-pointer"
                        >
                          <SafeImage src={p.img} alt={p.name} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleWishlist(p.id)}
                          aria-label={`Toggle wishlist for ${p.name}`}
                          className="absolute top-2.5 right-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-soft-peach transition-colors cursor-pointer"
                        >
                          <Heart
                            className={`w-[17px] h-[17px] ${
                              wished ? 'text-error fill-error' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-label-sm">
                        <span className="font-label text-on-surface-variant">
                          {p.category}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-on-surface tabular-nums">
                          <Star
                            className="w-3.5 h-3.5 text-secondary fill-secondary"
                            aria-hidden="true"
                          />
                          {p.rating.toFixed(1)}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <button
                          type="button"
                          onClick={() => onOpenProduct(p)}
                          className="text-left font-title text-title-md text-on-surface hover:text-primary transition-colors cursor-pointer"
                        >
                          {p.name}
                        </button>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {p.desc}
                        </p>
                      </div>
                    </div>
                    <div className="pt-2 flex items-center justify-between gap-3">
                      <span className="font-mono text-mono-md text-primary tabular-nums">
                        {formatINR(p.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddToCart(p.id, 1)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2 text-on-primary hover:bg-primary-container transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                        <span className="font-label text-label-md">
                          Add to Cart
                        </span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* WHY PAWLY? */}
      <section className="bg-warm-beige py-section-sm lg:py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-10">
          <div className="max-w-2xl flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Why Do Pet Parents Choose PAWLY?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Five commitments that guide every natural pet product we stock and
              every grooming service we deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
            {WHY_PAWLY.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="h-full rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-3"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-soft-peach text-on-soft-peach">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-title text-title-md text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* GROOMING, WELLNESS & APPOINTMENT BOOKING */}
      <section
        id="services"
        className="scroll-mt-24 bg-surface py-section-sm lg:py-section"
      >
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-16">
          {/* Grooming Promo Banner */}
          <div className="rounded-[24px] bg-warm-beige border border-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[360px] bg-surface-container-low">
              <SafeImage
                src={PAWLY_IMAGES.groomingPromo}
                alt="Gentle groomer brushing a fluffy cream poodle in a calm sage studio"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-center items-start gap-5">
              <span className="font-label text-label-md text-secondary">
                Grooming &amp; Wellness Studio
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Because Looking Good Feels Good.
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Calm, one-on-one grooming sessions using botanical oat shampoos,
                warm hydro-baths, and gentle coat care tailored to your
                pet&apos;s temperament.
              </p>
              <a
                href="/pet-grooming-services#booking"
                onClick={(e) =>
                  handleLink(e, () => onNavigateHomeSection('booking'))
                }
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-on-primary hover:bg-primary-container transition-colors duration-180 font-label text-label-lg whitespace-nowrap cursor-pointer"
              >
                <Calendar className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Book a Grooming Appointment</span>
              </a>
            </div>
          </div>

          {/* Professional Grooming Services */}
          <div className="flex flex-col gap-8">
            <div className="max-w-2xl flex flex-col gap-2">
              <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Professional Grooming Services
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Thoughtful hygiene and coat care performed in quiet, sanitized
                suites.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
              {GROOMING_SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.title}
                    className="h-full rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-3"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-soft-peach text-on-soft-peach">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <h4 className="font-title text-title-md text-on-surface">
                      {service.title}
                    </h4>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {service.desc}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Everyday Wellness Essentials */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 rounded-[24px] overflow-hidden border border-outline-variant aspect-square bg-warm-beige">
              <SafeImage
                src={PAWLY_IMAGES.careFlatlay}
                alt="Botanical pet shampoo, bamboo slicker brush, woven collar, and paw butter balm"
              />
            </div>
            <div className="lg:col-span-7 flex flex-col gap-5">
              <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Everyday Wellness Essentials
              </h3>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Consistent home care between salon visits keeps skin calm, teeth
                clean, and paws protected from hot pavements. We pair every
                grooming session with practical at-home rituals.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-[20px] bg-warm-beige p-5 flex flex-col gap-1.5">
                  <h4 className="font-title text-title-md text-on-surface">
                    Skin &amp; Paw Hydration
                  </h4>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Lick-safe shea butter balms and oat mist sprays for dry
                    urban apartments.
                  </p>
                </div>
                <div className="rounded-[20px] bg-warm-beige p-5 flex flex-col gap-1.5">
                  <h4 className="font-title text-title-md text-on-surface">
                    Oral &amp; Ear Routine
                  </h4>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Enzymatic dental chews and alcohol-free chamomile wipes for
                    weekly upkeep.
                  </p>
                </div>
              </div>
              <div>
                <a
                  href="/pet-shop/pet-care-essentials"
                  onClick={(e) =>
                    handleLink(e, () =>
                      onNavigateHomeSection('shop', 'Pet Care Essentials')
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-6 py-3 font-label text-label-lg text-on-surface hover:bg-warm-beige transition-colors cursor-pointer"
                >
                  <span>Shop Wellness Essentials</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Grooming Packages */}
          <div id="packages" className="scroll-mt-24 flex flex-col gap-8">
            <div className="max-w-2xl flex flex-col gap-2">
              <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Grooming Packages
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Transparent pricing for dogs and cats, with zero hidden add-ons.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {GROOMING_PACKAGES.map((pkg) => (
                <article
                  key={pkg.name}
                  className={`h-full rounded-[24px] bg-surface-container-lowest p-7 flex flex-col justify-between gap-6 ${
                    pkg.popular
                      ? 'border-2 border-primary'
                      : 'border border-outline-variant'
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      {pkg.popular ? (
                        <span className="font-label text-label-sm text-secondary">
                          Most Popular
                        </span>
                      ) : (
                        <h4 className="font-headline text-headline-sm text-on-surface">
                          {pkg.name}
                        </h4>
                      )}
                      <span className="font-mono text-title-lg text-primary tabular-nums">
                        {formatINR(pkg.price)}
                      </span>
                    </div>
                    {pkg.popular && (
                      <h4 className="font-headline text-headline-sm text-on-surface">
                        {pkg.name}
                      </h4>
                    )}
                    <p className="font-body text-body-md text-on-surface-variant">
                      {pkg.description}
                    </p>
                    <ul className="flex flex-col gap-2.5 text-body-sm text-on-surface">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <CheckCircle2
                            className="w-[18px] h-[18px] text-primary shrink-0"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleChoosePackage(pkg.name)}
                    className={`w-full text-center rounded-full px-6 py-3 font-label text-label-lg transition-colors cursor-pointer ${
                      pkg.popular
                        ? 'bg-primary text-on-primary hover:bg-primary-container'
                        : 'border border-outline-variant bg-surface text-on-surface hover:bg-soft-peach'
                    }`}
                  >
                    {pkg.ctaLabel}
                  </button>
                </article>
              ))}
            </div>

            {/* Grooming Q&A Subheadings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {GROOMING_QA_ITEMS.map((item) => (
                <div
                  key={item.question}
                  className="rounded-[20px] bg-warm-beige border border-outline-variant p-6 flex flex-col gap-2"
                >
                  <h4 className="font-headline text-headline-sm text-on-surface">
                    {item.question}
                  </h4>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Appointment Booking Form */}
          <div id="booking" className="scroll-mt-24 max-w-3xl w-full mx-auto">
            <div className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-8 lg:p-10 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-lg-mobile lg:text-headline-md text-on-surface">
                  Book a Grooming Appointment
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Request your preferred slot below. Our studio coordinator will
                  call to confirm.
                </p>
              </div>

              <form
                onSubmit={handleBookingSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Pet owner&apos;s name
                  </span>
                  <input
                    type="text"
                    required
                    value={bookOwner}
                    onChange={(e) => setBookOwner(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                    className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Contact number
                  </span>
                  <input
                    type="tel"
                    required
                    value={bookPhone}
                    onChange={(e) => setBookPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Pet&apos;s name
                  </span>
                  <input
                    type="text"
                    required
                    value={bookPet}
                    onChange={(e) => setBookPet(e.target.value)}
                    placeholder="e.g. Bruno"
                    className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Pet type
                  </span>
                  <select
                    value={bookType}
                    onChange={(e) => setBookType(e.target.value)}
                    className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option>Dog</option>
                    <option>Cat</option>
                    <option>Puppy / Kitten</option>
                  </select>
                </label>
                <label className="sm:col-span-2 flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Preferred service
                  </span>
                  <select
                    value={bookService}
                    onChange={(e) => setBookService(e.target.value)}
                    className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Preferred date
                  </span>
                  <input
                    type="date"
                    required
                    value={bookDate}
                    onChange={(e) => setBookDate(e.target.value)}
                    className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Preferred time
                  </span>
                  <select
                    value={bookTime}
                    onChange={(e) => setBookTime(e.target.value)}
                    className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option>10:00 AM</option>
                    <option>12:00 PM</option>
                    <option>02:30 PM</option>
                    <option>04:30 PM</option>
                  </select>
                </label>
                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="w-full rounded-full bg-primary px-7 py-3.5 text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
                  >
                    Confirm Grooming Slot
                  </button>
                </div>
              </form>

              {latestBooking && (
                <div className="rounded-[16px] bg-warm-beige border border-outline-variant p-5 text-body-md text-on-surface">
                  <strong>Appointment Request Received:</strong> Thank you,{' '}
                  {latestBooking.owner}! We have saved a{' '}
                  {latestBooking.service} request for{' '}
                  <strong>{latestBooking.pet}</strong> on{' '}
                  <span className="font-mono tabular-nums">
                    {latestBooking.date}
                  </span>{' '}
                  at{' '}
                  <span className="font-mono tabular-nums">
                    {latestBooking.time}
                  </span>
                  . Our studio coordinator will call to confirm.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ADOPTION SECTION */}
      <section className="bg-warm-beige py-section-sm lg:py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-xl flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Find a Friend. Give a Home.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                We partner with verified animal welfare shelters to connect
                loving families with rescued dogs and cats ready for their
                forever home.
              </p>
            </div>
            <a
              href="/pet-adoption"
              onClick={(e) => handleLink(e, () => onNavigatePage('adoption'))}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-on-primary hover:bg-primary-container transition-colors duration-180 font-label text-label-lg whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              <span>Browse Rescue Dogs &amp; Cats</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {ADOPTABLE_PETS.map((pet) => (
              <a
                key={pet.id}
                href={`/pet-adoption/${pet.id}`}
                onClick={(e) =>
                  handleLink(e, () => onNavigatePage('adoption', pet.id))
                }
                className="group h-full text-left rounded-[24px] bg-surface-container-lowest border border-outline-variant overflow-hidden flex flex-col hover:-translate-y-0.5 transition-transform duration-180 cursor-pointer"
              >
                <div className="aspect-[4/3] w-full bg-surface-container-low overflow-hidden">
                  <SafeImage
                    src={pet.img}
                    alt={`${pet.name}, ${pet.age} ${pet.breed} rescue ${pet.species.toLowerCase()}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-280"
                  />
                </div>
                <div className="p-5 flex flex-col gap-1.5 w-full">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title text-title-lg text-on-surface">
                      Adopt {pet.name}
                    </h3>
                    <span className="font-label text-label-sm text-secondary">
                      {pet.age}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {pet.summary}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY SECTION */}
      <section className="bg-surface py-section-sm lg:py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-5">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                More Than a Store. A Community of Pet Lovers.
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Share weekend park stories, swap nutrition tips, ask behaviour
                questions, and celebrate milestones with thousands of thoughtful
                pet parents.
              </p>
              <a
                href="/pet-community"
                onClick={(e) =>
                  handleLink(e, () => onNavigatePage('community'))
                }
                className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-7 py-3.5 text-on-surface hover:bg-warm-beige transition-colors duration-180 font-label text-label-lg whitespace-nowrap cursor-pointer"
              >
                <span>Join the Pet Community</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>
            </div>
            <div className="lg:col-span-6 rounded-[24px] overflow-hidden border border-outline-variant aspect-[16/10] bg-warm-beige">
              <SafeImage
                src={PAWLY_IMAGES.aboutLifestyle}
                alt="Young beagle mix dog and ginger tabby cat relaxing together on a warm woven blanket"
              />
            </div>
          </div>
        </div>
      </section>

      {/* QUESTIONS & ANSWERS SECTION */}
      <section className="bg-warm-beige py-section-sm lg:py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-10">
          <div className="max-w-2xl flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Quick Answers for Pet Parents
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Clear answers about our natural pet products, grooming studio
              visits, shelter adoption, and delivery across India.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOME_QA_ITEMS.map((qa) => (
              <article
                key={qa.question}
                className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-2.5"
              >
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {qa.question}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  {qa.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="bg-surface py-section-sm lg:py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Loved by Pet Parents
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Real stories from families who trust PAWLY every day.
              </p>
            </div>
            <a
              href="/pet-care-blog"
              onClick={(e) => handleLink(e, () => onNavigatePage('blog'))}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:underline whitespace-nowrap cursor-pointer"
            >
              <span>Read pet care blog guides</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {CUSTOMER_REVIEWS.map((review) => (
              <article
                key={review.author}
                className="h-full rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-3">
                  <div
                    className="flex items-center gap-1 text-secondary"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-[18px] h-[18px] fill-secondary text-secondary"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="font-body text-body-md text-on-surface text-pretty">
                    {review.quote}
                  </p>
                </div>
                <div className="pt-3 border-t border-outline-variant flex items-center justify-between">
                  <span className="font-title text-title-md text-on-surface">
                    {review.author}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {review.city}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-surface pb-section-sm lg:pb-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="rounded-[24px] bg-primary px-8 py-12 lg:px-14 lg:py-16 text-on-primary flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
                Stay Updated. Keep Those Tails Wagging.
              </h2>
              <p className="font-body text-body-md text-on-primary/90">
                Get weekly pet care guides, new product drops, and community
                adoption highlights.
              </p>
            </div>
            <form
              onSubmit={handleNewsletterSubmit}
              className="w-full max-w-md flex flex-col gap-2"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="flex-1 rounded-full border border-on-primary/25 bg-surface-container-lowest px-5 py-3 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-soft-peach"
                />
                <button
                  type="submit"
                  className="rounded-full bg-soft-peach px-6 py-3 text-on-soft-peach font-label text-label-lg hover:bg-surface-container-lowest transition-colors duration-180 whitespace-nowrap cursor-pointer"
                >
                  Subscribe
                </button>
              </div>
              {newsletterDone && (
                <p className="font-body text-body-sm text-soft-peach">
                  Thank you for joining the PAWLY newsletter!
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
