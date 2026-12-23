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
import {
  CATEGORIES,
  INITIAL_COMMUNITY_POSTS,
  PAWLY_CATALOG,
} from './data/pawlyData';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  AdoptionInquiry,
  BookingRecord,
  CartItem,
  CommunityPost,
  OrderRecord,
  PageRoute,
  Product,
  ProductCategory,
  UserAccount,
} from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [activeSection, setActiveSection] = useState<
    'home' | 'shop' | 'services'
  >('home');
  const [focusedPetId, setFocusedPetId] = useState<string | null>(null);

  const [activeCategory, setActiveCategory] = useState<ProductCategory>(() => {
    try {
      const cat = new URLSearchParams(window.location.search).get('category');
      if (cat && (CATEGORIES as string[]).includes(cat)) {
        return cat as ProductCategory;
      }
    } catch {
      // ignore URL parsing issues
    }
    return 'All';
  });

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

  useEffect(() => {
    if (currentPage !== 'home') return;
    const handleScroll = () => {
      const shopEl = document.getElementById('shop');
      const servicesEl = document.getElementById('services');
      const scrollY = window.scrollY + 140;
      if (servicesEl && scrollY >= servicesEl.offsetTop) {
        setActiveSection('services');
      } else if (shopEl && scrollY >= shopEl.offsetTop) {
        setActiveSection('shop');
      } else {
        setActiveSection('home');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const navigatePage = useCallback((page: PageRoute, petId?: string) => {
    setCurrentPage(page);
    setFocusedPetId(petId ?? null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateHomeSection = useCallback(
    (section: 'top' | 'shop' | 'services' | 'packages' | 'booking') => {
      const performScroll = () => {
        if (section === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          setActiveSection('home');
        } else {
          document
            .getElementById(section)
            ?.scrollIntoView({ behavior: 'smooth' });
          if (section === 'shop') setActiveSection('shop');
          else setActiveSection('services');
        }
      };

      if (currentPage !== 'home') {
        setCurrentPage('home');
        window.setTimeout(performScroll, 60);
      } else {
        performScroll();
      }
    },
    [currentPage]
  );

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
          onSelectCategory={setActiveCategory}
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
        <BlogPage onNavigateHomeSection={navigateHomeSection} />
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
        onSelectCategory={setActiveCategory}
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
