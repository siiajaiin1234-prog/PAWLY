import { ADOPTABLE_PETS, BLOG_ARTICLES } from './data/pawlyData';
import { HomeSection, PageRoute, ProductCategory } from './types';

export interface RouteState {
  page: PageRoute;
  section: HomeSection;
  category: ProductCategory;
  petId: string | null;
  articleSlug: string | null;
}

export interface SeoMeta {
  title: string;
  description: string;
  path: string;
}

export const CATEGORY_SLUG_MAP: Record<Exclude<ProductCategory, 'All'>, string> = {
  'Pet Food': 'pet-food',
  Toys: 'toys',
  Accessories: 'accessories',
  'Grooming Products': 'grooming-products',
  'Beds & Furniture': 'beds-and-furniture',
  'Pet Clothing': 'pet-clothing',
  'Pet Care Essentials': 'pet-care-essentials',
};

const SLUG_TO_CATEGORY: Record<string, Exclude<ProductCategory, 'All'>> = {
  'pet-food': 'Pet Food',
  toys: 'Toys',
  accessories: 'Accessories',
  'grooming-products': 'Grooming Products',
  'beds-and-furniture': 'Beds & Furniture',
  'pet-clothing': 'Pet Clothing',
  'pet-care-essentials': 'Pet Care Essentials',
};

const CATEGORY_SEO: Record<
  Exclude<ProductCategory, 'All'>,
  { title: string; description: string }
> = {
  'Pet Food': {
    title: 'Natural Pet Food, Dog Kibble & Cat Meals | PAWLY',
    description:
      'Shop natural pet food, grain-free dog kibble, and hydrating cat meals made with named proteins. Fuel healthy coats and happy tummies with PAWLY today.',
  },
  Toys: {
    title: 'Enrichment Pet Toys, Tug Ropes & Cat Wands | PAWLY',
    description:
      'Explore safe enrichment pet toys, braided cotton tug ropes, and felt cat wands crafted without synthetic dyes. Inspire playful daily routines at PAWLY.',
  },
  Accessories: {
    title: 'Pet Accessories, Leather Collars & Harnesses | PAWLY',
    description:
      'Discover durable pet accessories including vegan leather collars and ergonomic no-pull harnesses with brushed brass hardware. Upgrade daily walks with PAWLY.',
  },
  'Grooming Products': {
    title: 'Pet Grooming Products, Shampoos & Brushes | PAWLY',
    description:
      'Shop gentle pet grooming products, oatmeal shampoos, and bamboo slicker brushes for sensitive skin and glossy coats. Build a calm home spa with PAWLY.',
  },
  'Beds & Furniture': {
    title: 'Orthopedic Pet Beds, Loungers & Furniture | PAWLY',
    description:
      'Browse orthopedic pet beds, solid oak loungers, and washable boucle cushions designed to support joint health and match modern interiors. Shop PAWLY now.',
  },
  'Pet Clothing': {
    title: 'Pet Clothing, Dog Sweaters & Linen Bandanas | PAWLY',
    description:
      'Shop breathable pet clothing, cable-knit dog sweaters, and soft organic linen bandanas for crisp morning walks and everyday comfort. Explore PAWLY styles.',
  },
  'Pet Care Essentials': {
    title: 'Pet Care Essentials, Paw Balms & Hygiene | PAWLY',
    description:
      'Find everyday pet care essentials including lick-safe shea paw balms, dental chews, and gentle chamomile hygiene wipes. Care gently every day with PAWLY.',
  },
};

export function getPagePath(
  page: PageRoute,
  options?: {
    section?: HomeSection;
    category?: ProductCategory;
    petId?: string | null;
    articleSlug?: string | null;
  }
): string {
  if (page === 'adoption') {
    return options?.petId ? `/pet-adoption/${options.petId}` : '/pet-adoption';
  }
  if (page === 'community') return '/pet-community';
  if (page === 'blog') {
    return options?.articleSlug
      ? `/pet-care-blog/${options.articleSlug}`
      : '/pet-care-blog';
  }
  if (page === 'about') return '/about-pawly';
  if (page === 'contact') return '/contact-us';

  const section = options?.section ?? 'home';
  if (section === 'shop') {
    if (options?.category && options.category !== 'All') {
      return `/pet-shop/${CATEGORY_SLUG_MAP[options.category]}`;
    }
    return '/pet-shop';
  }
  if (section === 'services' || section === 'packages' || section === 'booking') {
    return '/pet-grooming-services';
  }
  return '/';
}

export function parseRouteFromPath(pathname: string): RouteState {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const parts = clean.split('/').filter(Boolean);

  if (parts.length === 0) {
    return {
      page: 'home',
      section: 'home',
      category: 'All',
      petId: null,
      articleSlug: null,
    };
  }

  const [root, slug] = parts;

  if (root === 'pet-shop') {
    const category = slug && SLUG_TO_CATEGORY[slug] ? SLUG_TO_CATEGORY[slug] : 'All';
    return {
      page: 'home',
      section: 'shop',
      category,
      petId: null,
      articleSlug: null,
    };
  }

  if (root === 'pet-grooming-services') {
    return {
      page: 'home',
      section: 'services',
      category: 'All',
      petId: null,
      articleSlug: null,
    };
  }

  if (root === 'pet-adoption') {
    const petExists = slug && ADOPTABLE_PETS.some((p) => p.id === slug);
    return {
      page: 'adoption',
      section: 'home',
      category: 'All',
      petId: petExists ? slug : null,
      articleSlug: null,
    };
  }

  if (root === 'pet-community') {
    return {
      page: 'community',
      section: 'home',
      category: 'All',
      petId: null,
      articleSlug: null,
    };
  }

  if (root === 'pet-care-blog') {
    const articleExists = slug && BLOG_ARTICLES.some((a) => a.slug === slug);
    return {
      page: 'blog',
      section: 'home',
      category: 'All',
      petId: null,
      articleSlug: articleExists ? slug : null,
    };
  }

  if (root === 'about-pawly') {
    return {
      page: 'about',
      section: 'home',
      category: 'All',
      petId: null,
      articleSlug: null,
    };
  }

  if (root === 'contact-us') {
    return {
      page: 'contact',
      section: 'home',
      category: 'All',
      petId: null,
      articleSlug: null,
    };
  }

  return {
    page: 'home',
    section: 'home',
    category: 'All',
    petId: null,
    articleSlug: null,
  };
}

export function getSeoMeta(state: RouteState): SeoMeta {
  if (state.page === 'adoption') {
    if (state.petId) {
      const pet = ADOPTABLE_PETS.find((p) => p.id === state.petId);
      if (pet) {
        return {
          title: `Adopt ${pet.name}: ${pet.breed} Rescue ${pet.species} | PAWLY`,
          description: `Meet ${pet.name}, a ${pet.age.toLowerCase()} ${pet.breed.toLowerCase()} rescue ${pet.species.toLowerCase()} in ${pet.location}. Vaccinated, neutered, and ready for a loving home—inquire today.`,
          path: `/pet-adoption/${pet.id}`,
        };
      }
    }
    return {
      title: 'Pet Adoption: Rescue Dogs & Cats Near You | PAWLY',
      description:
        'Discover loving pet adoption profiles for vaccinated rescue dogs and cats from verified shelters. Request a gentle meet-and-greet and give a pet a home.',
      path: '/pet-adoption',
    };
  }

  if (state.page === 'community') {
    return {
      title: 'Pet Community, Care Tips & Dog Stories | PAWLY',
      description:
        'Join our warm pet community to share daily dog stories, swap practical care tips, and connect with thoughtful pet parents across India.',
      path: '/pet-community',
    };
  }

  if (state.page === 'blog') {
    if (state.articleSlug) {
      const article = BLOG_ARTICLES.find((a) => a.slug === state.articleSlug);
      if (article) {
        const trimmedTitle =
          article.title.length > 48
            ? `${article.category} Guide: ${article.title.slice(0, 32).trim()} | PAWLY`
            : `${article.title} | PAWLY`;
        const desc =
          article.excerpt.length >= 120 && article.excerpt.length <= 160
            ? article.excerpt
            : `${article.excerpt.slice(0, 130).trim()} Read the full guide on PAWLY.`.slice(
                0,
                158
              );
        return {
          title: trimmedTitle,
          description: desc,
          path: `/pet-care-blog/${article.slug}`,
        };
      }
    }
    return {
      title: 'Pet Care Blog: Nutrition & Grooming Guides | PAWLY',
      description:
        'Read our vet-informed pet care blog covering natural nutrition, gentle grooming guides, and apartment prep tips. Practical advice for happier pets.',
      path: '/pet-care-blog',
    };
  }

  if (state.page === 'about') {
    return {
      title: 'About Our Pet Brand: Safe Gear & Grooming | PAWLY',
      description:
        'Learn how our pet brand curates safe gear, botanical grooming care, and shelter-first adoption support for modern Indian pet homes. Explore our mission.',
      path: '/about-pawly',
    };
  }

  if (state.page === 'contact') {
    return {
      title: 'Contact Us: Pet Support, Orders & FAQs | PAWLY',
      description:
        'Contact PAWLY for friendly pet support, online orders, grooming bookings, and helpful FAQs. Reach our studio team Tuesday through Sunday for assistance.',
      path: '/contact-us',
    };
  }

  if (state.section === 'shop') {
    if (state.category !== 'All') {
      const catSeo = CATEGORY_SEO[state.category];
      return {
        title: catSeo.title,
        description: catSeo.description,
        path: `/pet-shop/${CATEGORY_SLUG_MAP[state.category]}`,
      };
    }
    return {
      title: 'Natural Pet Food, Toys & Accessories Shop | PAWLY',
      description:
        'Browse natural pet food, durable toys, and everyday accessories for dogs and cats. Enjoy fast pan-India delivery and free shipping on orders over ₹1,499.',
      path: '/pet-shop',
    };
  }

  if (
    state.section === 'services' ||
    state.section === 'packages' ||
    state.section === 'booking'
  ) {
    return {
      title: 'Pet Grooming Studio, Bathing & Coat Care | PAWLY',
      description:
        'Book calm one-on-one pet grooming studio sessions with warm oat bathing, gentle coat care, and nail trimming. Reserve your dog or cat slot online today.',
      path: '/pet-grooming-services',
    };
  }

  return {
    title: 'Pet Care Essentials, Grooming & Adoption | PAWLY',
    description:
      'Shop natural pet care essentials, book gentle studio grooming, and explore rescue pet adoption with PAWLY. Everything your dog or cat needs in one place.',
    path: '/',
  };
}

export function applySeoMeta(meta: SeoMeta) {
  document.title = meta.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  const fullUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${meta.path}`
      : meta.path;

  setMeta('meta[name="description"]', 'name', 'description', meta.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMeta(
    'meta[property="og:description"]',
    'property',
    'og:description',
    meta.description
  );
  setMeta('meta[property="og:url"]', 'property', 'og:url', fullUrl);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMeta(
    'meta[name="twitter:description"]',
    'name',
    'twitter:description',
    meta.description
  );

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', fullUrl);
}
