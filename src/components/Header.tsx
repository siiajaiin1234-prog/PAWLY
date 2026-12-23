import { Heart, Menu, PawPrint, Search, ShoppingBag, User } from 'lucide-react';
import { PageRoute, UserAccount } from '../types';

interface HeaderProps {
  currentPage: PageRoute;
  activeSection: 'home' | 'shop' | 'services';
  cartCount: number;
  wishlistCount: number;
  user: UserAccount | null;
  onNavigatePage: (page: PageRoute) => void;
  onNavigateHomeSection: (section: 'top' | 'shop' | 'services') => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onOpenMobileNav: () => void;
}

export function Header({
  currentPage,
  activeSection,
  cartCount,
  wishlistCount,
  user,
  onNavigatePage,
  onNavigateHomeSection,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
  onOpenAccount,
  onOpenMobileNav,
}: HeaderProps) {
  const linkBase =
    'font-label text-label-lg py-1 whitespace-nowrap shrink-0 transition-colors duration-180 cursor-pointer';
  const activeClass = 'text-primary border-b-2 border-primary';
  const inactiveClass =
    'text-on-surface-variant hover:text-primary border-b-2 border-transparent';

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl h-20 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigateHomeSection('top')}
          className="flex items-center gap-2.5 shrink-0 text-left cursor-pointer"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-on-primary">
            <PawPrint className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="font-headline text-headline-sm text-on-surface tracking-tight leading-none whitespace-nowrap">
              PAWLY
            </span>
            <span className="font-label text-label-sm text-on-surface-variant whitespace-nowrap">
              Pet Lifestyle
            </span>
          </span>
        </button>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigateHomeSection('top')}
            aria-current={
              currentPage === 'home' && activeSection === 'home'
                ? 'page'
                : undefined
            }
            className={`${linkBase} ${
              currentPage === 'home' && activeSection === 'home'
                ? activeClass
                : inactiveClass
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigateHomeSection('shop')}
            aria-current={
              currentPage === 'home' && activeSection === 'shop'
                ? 'page'
                : undefined
            }
            className={`${linkBase} ${
              currentPage === 'home' && activeSection === 'shop'
                ? activeClass
                : inactiveClass
            }`}
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() => onNavigateHomeSection('services')}
            aria-current={
              currentPage === 'home' && activeSection === 'services'
                ? 'page'
                : undefined
            }
            className={`${linkBase} ${
              currentPage === 'home' && activeSection === 'services'
                ? activeClass
                : inactiveClass
            }`}
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('adoption')}
            aria-current={currentPage === 'adoption' ? 'page' : undefined}
            className={`${linkBase} ${
              currentPage === 'adoption' ? activeClass : inactiveClass
            }`}
          >
            Adoption
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('community')}
            aria-current={currentPage === 'community' ? 'page' : undefined}
            className={`${linkBase} ${
              currentPage === 'community' ? activeClass : inactiveClass
            }`}
          >
            Community
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('blog')}
            aria-current={currentPage === 'blog' ? 'page' : undefined}
            className={`${linkBase} ${
              currentPage === 'blog' ? activeClass : inactiveClass
            }`}
          >
            Blog
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('about')}
            aria-current={currentPage === 'about' ? 'page' : undefined}
            className={`${linkBase} ${
              currentPage === 'about' ? activeClass : inactiveClass
            }`}
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => onNavigatePage('contact')}
            aria-current={currentPage === 'contact' ? 'page' : undefined}
            className={`${linkBase} ${
              currentPage === 'contact' ? activeClass : inactiveClass
            }`}
          >
            Contact
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search products"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-warm-beige transition-colors duration-180 cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label="Open wishlist"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-soft-peach transition-colors duration-180 cursor-pointer"
          >
            <Heart className="w-[18px] h-[18px]" aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-soft-peach px-1 text-on-soft-peach font-label text-label-sm tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open shopping cart"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-warm-beige transition-colors duration-180 cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1 text-on-primary font-label text-label-sm tabular-nums">
              {cartCount}
            </span>
          </button>
          <button
            type="button"
            onClick={onOpenAccount}
            aria-label={user ? `Account (${user.name})` : 'Account'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-180 cursor-pointer ${
              user
                ? 'border-primary bg-primary text-on-primary font-title text-label-md'
                : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-warm-beige'
            }`}
          >
            {user ? (
              <span>{user.initials}</span>
            ) : (
              <User className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="Open menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-warm-beige transition-colors duration-180 cursor-pointer"
          >
            <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
