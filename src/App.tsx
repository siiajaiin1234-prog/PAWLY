import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import {
  AccountModal,
  CartDrawer,
  MobileNavDrawer,
  ProductDetailModal,
  SearchModal,
  ToastBanner,
  WishlistDrawer,
} from './components/Overlays';
import {
  AboutPage,
  AdoptionPage,
  BlogPage,
  CommunityPage,
  ContactPage,
} from './components/SubPages';
import { INITIAL_COMMUNITY_POSTS, PAWLY_CATALOG } from './data/pawlyData';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  applySeoMeta,
  getPagePath,
  getSeoMeta,
  parseRouteFromPath,
} from './seo';
import {
  AdoptionInquiry,
  BookingRecord,
  CartItem,
  CommunityPost,
  HomeSection,
  OrderRecord,
  PageRoute,
  Product,
  ProductCategory,
  UserAccount,
} from './types';

function pushUrl(path: string) {
  if (typeof window !== 'undefined' && window.location.pathname !== path) {
    window.history.pushState({}, '', path);
  }
}

export default function App() {
  const initialRoute =
    typeof window !== 'undefined'
      ? parseRouteFromPath(window.location.pathname)
      : {
          page: 'home' as PageRoute,
          section: 'home' as HomeSection,
          category: 'All' as ProductCategory,
          petId: null,
          articleSlug: null,
        };

  const [currentPage, setCurrentPage] = useState<PageRoute>(initialRoute.page);
  const [activeSection, setActiveSection] = useState<HomeSection>(
    initialRoute.section
  );
  const [activeCategory, setActiveCategory] = useState<ProductCategory>(
    initialRoute.category
  );
  const [focusedPetId, setFocusedPetId] = useState<string | null>(
    initialRoute.petId
  );
  const [focusedArticleSlug, setFocusedArticleSlug] = useState<string | null>(
    initialRoute.articleSlug
  );

  const [cart, setCart] = useLocalStorage<CartItem[]>('pawly_cart', []);
  const [wishlist, setWishlist] = useLocalStorage<string[]>(
    'pawly_wishlist',
    []
  );
  const [bookings, setBookings] = useLocalStorage<BookingRecord[]>(
    'pawly_bookings',
    []
  );
  const [orders, setOrders] = useLocalStorage<OrderRecord[]>(
    'pawly_orders',
    []
  );
  const [inquiries, setInquiries] = useLocalStorage<AdoptionInquiry[]>(
    'pawly_adoption_inquiries',
    []
  );
  const [communityPosts, setCommunityPosts] = useLocalStorage<CommunityPost[]>(
    'pawly_community_posts',
    INITIAL_COMMUNITY_POSTS
  );
  const [user, setUser] = useLocalStorage<UserAccount | null>(
    'pawly_user',
    null
  );

  // Overlay states
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | undefined>(undefined);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  // Sync dynamic SEO title, meta description, OpenGraph, Twitter & canonical URL
  useEffect(() => {
    applySeoMeta(
      getSeoMeta({
        page: currentPage,
        section: activeSection,
        category: activeCategory,
        petId: focusedPetId,
        articleSlug: focusedArticleSlug,
      })
    );
  }, [
    currentPage,
    activeSection,
    activeCategory,
    focusedPetId,
    focusedArticleSlug,
  ]);

  // Handle browser Back / Forward navigation
  useEffect(() => {
    const onPopState = () => {
      const next = parseRouteFromPath(window.location.pathname);
      setCurrentPage(next.page);
      setActiveSection(next.section);
      setActiveCategory(next.category);
      setFocusedPetId(next.petId);
      setFocusedArticleSlug(next.articleSlug);

      if (next.page === 'home' && next.section !== 'home') {
        const targetId = next.section === 'shop' ? 'shop' : 'services';
        window.setTimeout(() => {
          document
            .getElementById(targetId)
            ?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // On initial direct load to /pet-shop or /pet-grooming-services, scroll smoothly into view
  useEffect(() => {
    if (initialRoute.page === 'home' && initialRoute.section !== 'home') {
      const id = initialRoute.section === 'shop' ? 'shop' : 'services';
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'auto' });
      }, 80);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
        setWishlistOpen(false);
        setSearchOpen(false);
        setAccountOpen(false);
        setMobileNavOpen(false);
        setDetailProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigatePage = useCallback((page: PageRoute, petId?: string) => {
    const nextPetId = petId ?? null;
    setCurrentPage(page);
    setFocusedPetId(nextPetId);
    setFocusedArticleSlug(null);
    pushUrl(getPagePath(page, { petId: nextPetId }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateHomeSection = useCallback(
    (section: HomeSection, category?: ProductCategory) => {
      const nextCat = category ?? activeCategory;
      if (category) setActiveCategory(category);
      setActiveSection(section);
      setFocusedPetId(null);
      setFocusedArticleSlug(null);
      pushUrl(
        getPagePath('home', {
          section,
          category: section === 'shop' ? (category ?? nextCat) : 'All',
        })
      );

      const performScroll = () => {
        if (section === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const targetId =
            section === 'packages'
              ? 'packages'
              : section === 'booking'
              ? 'booking'
              : section;
          document
            .getElementById(targetId)
            ?.scrollIntoView({ behavior: 'smooth' });
        }
      };

      if (currentPage !== 'home') {
        setCurrentPage('home');
        window.setTimeout(performScroll, 60);
      } else {
        performScroll();
      }
    },
    [activeCategory, currentPage]
  );

  const handleSelectCategory = useCallback(
    (cat: ProductCategory, updateUrl = false) => {
      setActiveCategory(cat);
      if (updateUrl && currentPage === 'home') {
        setActiveSection('shop');
        pushUrl(getPagePath('home', { section: 'shop', category: cat }));
      }
    },
    [currentPage]
  );

  const handleSelectPetUrl = useCallback((petId: string | null) => {
    setFocusedPetId(petId);
    pushUrl(getPagePath('adoption', { petId }));
  }, []);

  const handleSelectArticleUrl = useCallback((slug: string | null) => {
    setFocusedArticleSlug(slug);
    pushUrl(getPagePath('blog', { articleSlug: slug }));
  }, []);

  const handleAddToCart = useCallback(
    (id: string, qty = 1) => {
      const prod = PAWLY_CATALOG.find((p) => p.id === id);
      if (!prod) return;
      setCart((prev) => {
        const existing = prev.find((c) => c.id === id);
        if (existing) {
          return prev.map((c) =>
            c.id === id ? { ...c, qty: c.qty + qty } : c
          );
        }
        return [...prev, { ...prod, qty }];
      });
      showToast(`${prod.name} added to bag`);
    },
    [setCart, showToast]
  );

  const handleUpdateQty = useCallback(
    (id: string, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.id === id ? { ...item, qty: item.qty + delta } : item
          )
          .filter((item) => item.qty > 0)
      );
    },
    [setCart]
  );

  const handleRemoveCartItem = useCallback(
    (id: string) => {
      setCart((prev) => prev.filter((item) => item.id !== id));
    },
    [setCart]
  );

  const handlePlaceOrder = useCallback(
    (orderData: Omit<OrderRecord, 'id' | 'createdAt'>): OrderRecord => {
      const order: OrderRecord = {
        ...orderData,
        id: `PW-${1040 + orders.length + 1}`,
        createdAt: new Date().toLocaleString(),
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      showToast(`Order ${order.id} confirmed`);
      return order;
    },
    [orders.length, setCart, setOrders, showToast]
  );

  const handleToggleWishlist = useCallback(
    (id: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(id);
        showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
        return exists ? prev.filter((x) => x !== id) : [...prev, id];
      });
    },
    [setWishlist, showToast]
  );

  const handleBookAppointment = useCallback(
    (data: Omit<BookingRecord, 'id' | 'createdAt'>): BookingRecord => {
      const booking: BookingRecord = {
        ...data,
        id: `BK-${Date.now().toString().slice(-4)}`,
        createdAt: new Date().toLocaleString(),
      };
      setBookings((prev) => [booking, ...prev]);
      showToast(`Grooming slot requested for ${booking.pet}`);
      return booking;
    },
    [setBookings, showToast]
  );

  const handleSubmitAdoptionInquiry = useCallback(
    (data: Omit<AdoptionInquiry, 'id' | 'createdAt'>): AdoptionInquiry => {
      const inquiry: AdoptionInquiry = {
        ...data,
        id: `AD-${Date.now().toString().slice(-4)}`,
        createdAt: new Date().toLocaleString(),
      };
      setInquiries((prev) => [inquiry, ...prev]);
      showToast(`Inquiry saved for ${inquiry.petName}`);
      return inquiry;
    },
    [setInquiries, showToast]
  );

  const handleCreatePost = useCallback(
    (
      postData: Pick<
        CommunityPost,
        'author' | 'petName' | 'city' | 'topic' | 'title' | 'body'
      >
    ) => {
      const newPost: CommunityPost = {
        ...postData,
        id: `cp-${Date.now()}`,
        time: 'Just now',
        likes: 1,
        likedByMe: true,
        comments: [],
      };
      setCommunityPosts((prev) => [newPost, ...prev]);
      showToast('Story shared with the PAWLY community');
    },
    [setCommunityPosts, showToast]
  );

  const handleToggleLike = useCallback(
    (postId: string) => {
      setCommunityPosts((prev) =>
        prev.map((post) =>
          post.id === postId
            ? {
                ...post,
                likedByMe: !post.likedByMe,
                likes: post.likedByMe ? post.likes - 1 : post.likes + 1,
              }
            : post
        )
      );
    },
    [setCommunityPosts]
  );

  const handleAddComment = useCallback(
    (postId: string, author: string, text: string) => {
      setCommunityPosts((prev) =>
        prev.map((post) =>
          post.id === postId
            ? {
                ...post,
                comments: [
                  ...post.comments,
                  {
                    id: `c-${Date.now()}`,
                    author,
                    text,
                    time: 'Just now',
                  },
                ],
              }
            : post
        )
      );
      showToast('Comment posted');
    },
    [setCommunityPosts, showToast]
  );

  const handleSignIn = useCallback(
    (name: string, email: string) => {
      const initials =
        name
          .split(/\s+/)
          .map((w) => w[0])
          .join('')
          .slice(0, 2)
          .toUpperCase() || 'PA';
      setUser({
        name,
        email,
        initials,
        signedInAt: new Date().toLocaleString(),
      });
      showToast(`Welcome, ${name}`);
    },
    [setUser, showToast]
  );

  const handleSubscribeNewsletter = useCallback(
    (email: string) => {
      showToast(`Subscribed ${email} to PAWLY`);
    },
    [showToast]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        currentPage={currentPage}
        activeSection={activeSection}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        user={user}
        onNavigatePage={navigatePage}
        onNavigateHomeSection={navigateHomeSection}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenMobileNav={() => setMobileNavOpen(true)}
      />

      {currentPage === 'home' && (
        <HomePage
          activeCategory={activeCategory}
          wishlistIds={wishlist}
          onSelectCategory={handleSelectCategory}
          onNavigateHomeSection={navigateHomeSection}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onOpenProduct={setDetailProduct}
          onBookAppointment={handleBookAppointment}
          onNavigatePage={navigatePage}
          onSubscribeNewsletter={handleSubscribeNewsletter}
        />
      )}

      {currentPage === 'adoption' && (
        <AdoptionPage
          initialPetId={focusedPetId}
          inquiries={inquiries}
          onSelectPetUrl={handleSelectPetUrl}
          onSubmitInquiry={handleSubmitAdoptionInquiry}
          onNavigateHomeSection={navigateHomeSection}
        />
      )}

      {currentPage === 'community' && (
        <CommunityPage
          posts={communityPosts}
          userName={user?.name}
          onCreatePost={handleCreatePost}
          onToggleLike={handleToggleLike}
          onAddComment={handleAddComment}
          onNavigateHomeSection={navigateHomeSection}
        />
      )}

      {currentPage === 'blog' && (
        <BlogPage
          initialArticleSlug={focusedArticleSlug}
          onSelectArticleUrl={handleSelectArticleUrl}
          onNavigateHomeSection={navigateHomeSection}
        />
      )}

      {currentPage === 'about' && (
        <AboutPage
          onNavigatePage={navigatePage}
          onNavigateHomeSection={navigateHomeSection}
        />
      )}

      {currentPage === 'contact' && (
        <ContactPage
          onNavigateHomeSection={navigateHomeSection}
          onSendMessage={(name) => showToast(`Message received, ${name}`)}
        />
      )}

      <Footer
        onNavigatePage={navigatePage}
        onNavigateHomeSection={navigateHomeSection}
        onSubscribeNewsletter={handleSubscribeNewsletter}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        user={user}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
      />

      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={wishlist}
        onClose={() => setWishlistOpen(false)}
        onAddToCart={(id) => handleAddToCart(id, 1)}
        onToggleWishlist={handleToggleWishlist}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenProduct={setDetailProduct}
      />

      <AccountModal
        open={accountOpen}
        user={user}
        orders={orders}
        bookings={bookings}
        onClose={() => setAccountOpen(false)}
        onSignIn={handleSignIn}
        onSignOut={() => {
          setUser(null);
          showToast('Signed out');
        }}
      />

      <ProductDetailModal
        product={detailProduct}
        wished={detailProduct ? wishlist.includes(detailProduct.id) : false}
        onClose={() => setDetailProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <MobileNavDrawer
        open={mobileNavOpen}
        currentPage={currentPage}
        onClose={() => setMobileNavOpen(false)}
        onNavigatePage={navigatePage}
        onNavigateHomeSection={navigateHomeSection}
      />

      <ToastBanner message={toast} />
    </div>
  );
}
