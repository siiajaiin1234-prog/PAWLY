import { Mail, PawPrint, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PageRoute, ProductCategory } from '../types';

interface FooterProps {
  onNavigatePage: (page: PageRoute) => void;
  onNavigateHomeSection: (
    section: 'top' | 'shop' | 'services' | 'packages' | 'booking'
  ) => void;
  onSelectCategory: (cat: ProductCategory) => void;
  onSubscribeNewsletter: (email: string) => void;
}

export function Footer({
  onNavigatePage,
  onNavigateHomeSection,
  onSelectCategory,
  onSubscribeNewsletter,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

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
            <button
              type="button"
              onClick={() => onNavigateHomeSection('top')}
              className="flex items-center gap-2.5 self-start cursor-pointer"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-on-primary">
                <PawPrint className="w-[18px] h-[18px]" aria-hidden="true" />
              </span>
              <span className="font-headline text-headline-sm text-on-surface">
                PAWLY
              </span>
            </button>
            <p className="font-body text-body-md text-on-surface-variant max-w-xs">
              Because They Deserve the Best. Premium pet essentials, gentle
              grooming, responsible adoption, and a caring community.
            </p>
            <div className="flex flex-col gap-1.5 pt-1 text-body-sm text-on-surface-variant">
              <a
                href="mailto:work.reaanshkothari@gmail.com"
                className="inline-flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>work.reaanshkothari@gmail.com</span>
              </a>
              <a
                href="tel:9820630814"
                className="inline-flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span className="font-mono tabular-nums">9820630814</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-surface">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2 text-body-sm text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection('top')}
                  className="hover:text-primary cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('about')}
                  className="hover:text-primary cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('blog')}
                  className="hover:text-primary cursor-pointer"
                >
                  The PAWLY Blog
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('community')}
                  className="hover:text-primary cursor-pointer"
                >
                  Pet Community
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('adoption')}
                  className="hover:text-primary cursor-pointer"
                >
                  Pet Adoption
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-surface">Shop</h3>
            <ul className="flex flex-col gap-2 text-body-sm text-on-surface-variant">
              {(
                [
                  'Pet Food',
                  'Toys',
                  'Accessories',
                  'Beds & Furniture',
                  'Pet Clothing',
                ] as Exclude<ProductCategory, 'All'>[]
              ).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat);
                      onNavigateHomeSection('shop');
                    }}
                    className="hover:text-primary cursor-pointer text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-surface">
              Services &amp; Support
            </h3>
            <ul className="flex flex-col gap-2 text-body-sm text-on-surface-variant">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection('services')}
                  className="hover:text-primary cursor-pointer"
                >
                  Professional Grooming
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection('packages')}
                  className="hover:text-primary cursor-pointer"
                >
                  Grooming Packages
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection('booking')}
                  className="hover:text-primary cursor-pointer"
                >
                  Book Appointment
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('contact')}
                  className="hover:text-primary cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('contact')}
                  className="hover:text-primary cursor-pointer"
                >
                  FAQs
                </button>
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
            <button
              type="button"
              onClick={() => onNavigatePage('contact')}
              className="hover:text-primary cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('contact')}
              className="hover:text-primary cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
