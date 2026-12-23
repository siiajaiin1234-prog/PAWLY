import { Mail, PawPrint, Phone } from 'lucide-react';
import { FormEvent, MouseEvent, useState } from 'react';
import { CATEGORY_SLUG_MAP, getPagePath } from '../seo';
import { HomeSection, PageRoute, ProductCategory } from '../types';

interface FooterProps {
  onNavigatePage: (page: PageRoute) => void;
  onNavigateHomeSection: (
    section: HomeSection,
    category?: ProductCategory
  ) => void;
  onSubscribeNewsletter: (email: string) => void;
}

const FOOTER_SHOP_LINKS: {
  category: Exclude<ProductCategory, 'All'>;
  anchorText: string;
}[] = [
  { category: 'Pet Food', anchorText: 'Natural pet food' },
  { category: 'Toys', anchorText: 'Interactive pet toys' },
  { category: 'Accessories', anchorText: 'Collars & harnesses' },
  { category: 'Beds & Furniture', anchorText: 'Orthopedic pet beds' },
  { category: 'Pet Clothing', anchorText: 'Dog sweaters & bandanas' },
];

export function Footer({
  onNavigatePage,
  onNavigateHomeSection,
  onSubscribeNewsletter,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    fn();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onSubscribeNewsletter(email.trim());
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-warm-beige border-t border-outline-variant pt-14 pb-8">
      <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, () => onNavigateHomeSection('home'))}
              className="flex items-center gap-2.5 self-start cursor-pointer"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-on-primary">
                <PawPrint className="w-[18px] h-[18px]" aria-hidden="true" />
              </span>
              <span className="font-headline text-headline-sm text-on-surface">
                PAWLY
              </span>
            </a>
            <p className="font-body text-body-md text-on-surface-variant max-w-xs">
              Because They Deserve the Best. Natural pet essentials, gentle
              studio grooming, rescue adoption, and a caring pet community.
            </p>
            <div className="flex flex-col gap-1.5 pt-1 text-body-sm text-on-surface-variant">
              <a
                href="mailto:work.reaanshkothari@gmail.com"
                className="inline-flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>Email PAWLY: work.reaanshkothari@gmail.com</span>
              </a>
              <a
                href="tel:9820630814"
                className="inline-flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span className="font-mono tabular-nums">
                  Call studio: 9820630814
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-surface">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2 text-body-sm text-on-surface-variant">
              <li>
                <a
                  href="/"
                  onClick={(e) =>
                    handleLink(e, () => onNavigateHomeSection('home'))
                  }
                  className="hover:text-primary cursor-pointer"
                >
                  PAWLY home
                </a>
              </li>
              <li>
                <a
                  href={getPagePath('about')}
                  onClick={(e) => handleLink(e, () => onNavigatePage('about'))}
                  className="hover:text-primary cursor-pointer"
                >
                  About our pet brand
                </a>
              </li>
              <li>
                <a
                  href={getPagePath('blog')}
                  onClick={(e) => handleLink(e, () => onNavigatePage('blog'))}
                  className="hover:text-primary cursor-pointer"
                >
                  Pet care blog guides
                </a>
              </li>
              <li>
                <a
                  href={getPagePath('community')}
                  onClick={(e) =>
                    handleLink(e, () => onNavigatePage('community'))
                  }
                  className="hover:text-primary cursor-pointer"
                >
                  Pet parent community
                </a>
              </li>
              <li>
                <a
                  href={getPagePath('adoption')}
                  onClick={(e) =>
                    handleLink(e, () => onNavigatePage('adoption'))
                  }
                  className="hover:text-primary cursor-pointer"
                >
                  Rescue pet adoption
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-surface">
              Shop Essentials
            </h3>
            <ul className="flex flex-col gap-2 text-body-sm text-on-surface-variant">
              {FOOTER_SHOP_LINKS.map((item) => (
                <li key={item.category}>
                  <a
                    href={`/pet-shop/${CATEGORY_SLUG_MAP[item.category]}`}
                    onClick={(e) =>
                      handleLink(e, () =>
                        onNavigateHomeSection('shop', item.category)
                      )
                    }
                    className="hover:text-primary cursor-pointer"
                  >
                    {item.anchorText}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-surface">
              Grooming &amp; Support
            </h3>
            <ul className="flex flex-col gap-2 text-body-sm text-on-surface-variant">
              <li>
                <a
                  href="/pet-grooming-services"
                  onClick={(e) =>
                    handleLink(e, () => onNavigateHomeSection('services'))
                  }
                  className="hover:text-primary cursor-pointer"
                >
                  Pet grooming studio
                </a>
              </li>
              <li>
                <a
                  href="/pet-grooming-services#packages"
                  onClick={(e) =>
                    handleLink(e, () => onNavigateHomeSection('packages'))
                  }
                  className="hover:text-primary cursor-pointer"
                >
                  Grooming packages
                </a>
              </li>
              <li>
                <a
                  href="/pet-grooming-services#booking"
                  onClick={(e) =>
                    handleLink(e, () => onNavigateHomeSection('booking'))
                  }
                  className="hover:text-primary cursor-pointer"
                >
                  Book grooming slot
                </a>
              </li>
              <li>
                <a
                  href={getPagePath('contact')}
                  onClick={(e) =>
                    handleLink(e, () => onNavigatePage('contact'))
                  }
                  className="hover:text-primary cursor-pointer"
                >
                  Contact pet support
                </a>
              </li>
              <li>
                <a
                  href="/contact-us#faq"
                  onClick={(e) =>
                    handleLink(e, () => onNavigatePage('contact'))
                  }
                  className="hover:text-primary cursor-pointer"
                >
                  Pet care FAQs
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-surface">
              Newsletter
            </h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                aria-label="Footer newsletter email"
                className="w-full rounded-[12px] border border-outline-variant bg-surface-container-lowest px-3.5 py-2 text-body-sm text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-primary px-4 py-2 text-on-primary font-label text-label-md hover:bg-primary-container transition-colors cursor-pointer"
              >
                Subscribe
              </button>
              {subscribed && (
                <span className="font-body text-body-sm text-primary">
                  Subscribed!
                </span>
              )}
            </form>
          </div>
        </div>

        <div className="pt-6 border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-4 text-body-sm text-on-surface-variant">
          <p>© 2026 PAWLY Pet Lifestyle Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="/contact-us#faq"
              onClick={(e) => handleLink(e, () => onNavigatePage('contact'))}
              className="hover:text-primary cursor-pointer"
            >
              Privacy Policy &amp; FAQs
            </a>
            <a
              href="/contact-us"
              onClick={(e) => handleLink(e, () => onNavigatePage('contact'))}
              className="hover:text-primary cursor-pointer"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
