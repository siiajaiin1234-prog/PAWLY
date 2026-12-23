import {
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { formatINR, PAWLY_CATALOG } from '../data/pawlyData';
import {
  BookingRecord,
  CartItem,
  OrderRecord,
  PageRoute,
  Product,
  UserAccount,
} from '../types';
import { SafeImage } from './SafeImage';

const FREE_SHIPPING_THRESHOLD = 1499;
const SHIPPING_FEE = 99;

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  user: UserAccount | null;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onPlaceOrder: (order: Omit<OrderRecord, 'id' | 'createdAt'>) => OrderRecord;
}

export function CartDrawer({
  open,
  items,
  user,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI' | 'Card'>(
    'COD'
  );
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (open) {
      setStep('bag');
      if (user?.name && !customerName) setCustomerName(user.name);
    }
  }, [open, user, customerName]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping =
    items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : SHIPPING_FEE;
  const total = subtotal + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const order = onPlaceOrder({
      items,
      subtotal,
      shipping,
      total,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      pincode: pincode.trim(),
      paymentMethod,
    });
    setLastOrder(order);
    setStep('confirmed');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-on-surface/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="relative z-10 h-full w-full max-w-md bg-surface-container-lowest border-l border-outline-variant p-6 text-on-surface flex flex-col justify-between gap-4 shadow-xl"
      >
        <header className="flex items-center justify-between pb-4 border-b border-outline-variant">
          <h2
            id="cart-drawer-title"
            className="font-headline text-headline-sm text-on-surface"
          >
            {step === 'bag'
              ? 'Your Shopping Bag'
              : step === 'checkout'
              ? 'Checkout Details'
              : 'Order Confirmed'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-warm-beige cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {step === 'bag' && (
          <>
            {items.length > 0 && (
              <div className="rounded-[12px] bg-warm-beige px-4 py-2.5 text-body-sm text-on-surface">
                {remaining === 0 ? (
                  <span className="text-primary font-title">
                    Complimentary pan-India shipping unlocked.
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <span className="font-mono tabular-nums text-primary">
                      {formatINR(remaining)}
                    </span>{' '}
                    more for free shipping.
                  </span>
                )}
              </div>
            )}

            <div className="flex-1 overflow-y-auto flex flex-col gap-3 py-1">
              {items.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center gap-3 py-12 text-center">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-warm-beige text-on-surface-variant">
                    <ShoppingBag className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Your shopping bag is currently empty.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[12px] border border-outline-variant p-3 flex items-center gap-3"
                  >
                    <div className="h-16 w-16 rounded-[8px] overflow-hidden bg-surface-container-low shrink-0">
                      <SafeImage src={item.img} alt={item.name} />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <p className="font-title text-body-md text-on-surface truncate">
                        {item.name}
                      </p>
                      <p className="font-mono text-body-sm text-primary tabular-nums">
                        {formatINR(item.price)}
                      </p>
                      <div className="flex items-center gap-2 pt-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-outline-variant hover:bg-warm-beige cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="font-mono text-body-sm tabular-nums w-5 text-center">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-outline-variant hover:bg-warm-beige cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="p-2 text-on-surface-variant hover:text-error cursor-pointer"
                    >
                      <Trash2 className="w-[18px] h-[18px]" aria-hidden="true" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <footer className="pt-4 border-t border-outline-variant flex flex-col gap-3">
              <div className="flex items-center justify-between text-body-sm text-on-surface-variant">
                <span>Shipping</span>
                <span className="font-mono tabular-nums">
                  {shipping === 0 ? 'Free' : formatINR(shipping)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-on-surface">
                  Subtotal
                </span>
                <span className="font-mono text-mono-md text-primary tabular-nums">
                  {formatINR(subtotal)}
                </span>
              </div>
              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => setStep('checkout')}
                className="w-full rounded-full bg-primary px-6 py-3 text-on-primary font-label text-label-lg hover:bg-primary-container disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </footer>
          </>
        )}

        {step === 'checkout' && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex-1 overflow-y-auto flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-3.5">
              <p className="font-body text-body-sm text-on-surface-variant">
                Demo storefront checkout — no real payment is processed.
              </p>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">
                  Full name
                </span>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                  className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">
                  Phone number
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">
                  Street address
                </span>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Apartment, street, landmark"
                  className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">
                    City
                  </span>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Bengaluru"
                    className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">
                    Postal code
                  </span>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="560038"
                    className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
                  />
                </label>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Payment method
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['COD', 'UPI', 'Card'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`rounded-full py-2 font-label text-label-md border transition-colors cursor-pointer ${
                        paymentMethod === method
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface border-outline-variant text-on-surface hover:bg-warm-beige'
                      }`}
                    >
                      {method === 'COD' ? 'Cash on Delivery' : method}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <footer className="pt-4 border-t border-outline-variant flex flex-col gap-3">
              <div className="flex items-center justify-between text-body-sm text-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">
                  {formatINR(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-body-sm text-on-surface-variant">
                <span>Shipping</span>
                <span className="font-mono tabular-nums">
                  {shipping === 0 ? 'Free' : formatINR(shipping)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-on-surface">
                  Total Payable
                </span>
                <span className="font-mono text-title-lg text-primary tabular-nums">
                  {formatINR(total)}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="rounded-full border border-outline-variant px-5 py-3 font-label text-label-lg text-on-surface hover:bg-warm-beige cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-full bg-primary px-6 py-3 text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
                >
                  Place Order
                </button>
              </div>
            </footer>
          </form>
        )}

        {step === 'confirmed' && lastOrder && (
          <div className="flex-1 flex flex-col justify-between gap-6 py-4">
            <div className="flex flex-col gap-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-soft-peach text-on-soft-peach">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Thank you, {lastOrder.customerName}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  Order <span className="font-mono text-primary">{lastOrder.id}</span>{' '}
                  has been saved locally as a preview confirmation.
                </p>
              </div>
              <div className="rounded-[12px] bg-warm-beige p-4 flex flex-col gap-2 text-body-sm">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Items</span>
                  <span className="font-mono tabular-nums">
                    {lastOrder.items.reduce((s, i) => s + i.qty, 0)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Payment</span>
                  <span>{lastOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Delivery</span>
                  <span className="text-right">
                    {lastOrder.city} · {lastOrder.pincode}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-outline-variant font-title text-on-surface">
                  <span>Total</span>
                  <span className="font-mono text-primary tabular-nums">
                    {formatINR(lastOrder.total)}
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-full bg-primary px-6 py-3 text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onAddToCart: (id: string) => void;
  onToggleWishlist: (id: string) => void;
}

export function WishlistDrawer({
  open,
  wishlistIds,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: WishlistDrawerProps) {
  if (!open) return null;
  const savedItems = PAWLY_CATALOG.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-on-surface/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="wishlist-drawer-title"
        className="relative z-10 h-full w-full max-w-md bg-surface-container-lowest border-l border-outline-variant p-6 text-on-surface flex flex-col gap-4 shadow-xl"
      >
        <header className="flex items-center justify-between pb-4 border-b border-outline-variant">
          <h2
            id="wishlist-drawer-title"
            className="font-headline text-headline-sm text-on-surface"
          >
            Saved Wishlist
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-warm-beige cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto flex flex-col gap-3 py-1">
          {savedItems.length === 0 ? (
            <p className="font-body text-body-md text-on-surface-variant py-12 text-center">
              No saved items yet. Tap the heart on any product to save it.
            </p>
          ) : (
            savedItems.map((item) => (
              <div
                key={item.id}
                className="rounded-[12px] border border-outline-variant p-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-14 w-14 rounded-[8px] overflow-hidden bg-surface-container-low shrink-0">
                    <SafeImage src={item.img} alt={item.name} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-title text-body-md text-on-surface truncate">
                      {item.name}
                    </p>
                    <p className="font-mono text-body-sm text-primary tabular-nums">
                      {formatINR(item.price)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onAddToCart(item.id)}
                    className="rounded-full bg-primary px-3.5 py-1.5 text-on-primary font-label text-label-sm whitespace-nowrap hover:bg-primary-container transition-colors cursor-pointer"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(item.id)}
                    aria-label={`Remove ${item.name} from wishlist`}
                    className="p-1.5 text-on-surface-variant hover:text-error cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onOpenProduct: (product: Product) => void;
}

export function SearchModal({
  open,
  onClose,
  onOpenProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matches = PAWLY_CATALOG.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4">
      <div
        className="absolute inset-0 bg-on-surface/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-modal-title"
        className="relative z-10 w-full max-w-lg rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 text-on-surface shadow-xl"
      >
        <header className="flex items-center justify-between pb-4 border-b border-outline-variant">
          <h2
            id="search-modal-title"
            className="font-headline text-headline-sm text-on-surface"
          >
            Search PAWLY
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-warm-beige cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>
        <div className="py-4 flex flex-col gap-4">
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search kibble, beds, collars, shampoo..."
            className="w-full rounded-full border border-outline-variant bg-surface px-5 py-3 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
          <div className="max-h-72 overflow-y-auto flex flex-col gap-2">
            {matches.length === 0 ? (
              <p className="font-body text-body-sm text-on-surface-variant py-6 text-center">
                No matching products found.
              </p>
            ) : (
              matches.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenProduct(p);
                  }}
                  className="w-full text-left rounded-[12px] border border-outline-variant p-3 flex items-center justify-between gap-3 hover:bg-warm-beige transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-11 w-11 rounded-[8px] overflow-hidden bg-surface-container-low shrink-0">
                      <SafeImage src={p.img} alt={p.name} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-title text-body-md text-on-surface truncate">
                        {p.name}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {p.category}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-body-sm text-primary tabular-nums shrink-0">
                    {formatINR(p.price)}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface AccountModalProps {
  open: boolean;
  user: UserAccount | null;
  orders: OrderRecord[];
  bookings: BookingRecord[];
  onClose: () => void;
  onSignIn: (name: string, email: string) => void;
  onSignOut: () => void;
}

export function AccountModal({
  open,
  user,
  orders,
  bookings,
  onClose,
  onSignIn,
  onSignOut,
}: AccountModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onSignIn(name.trim(), email.trim());
    setName('');
    setEmail('');
    setPassword('');
  };

  const mailtoUrl = user
    ? `mailto:work.reaanshkothari@gmail.com?subject=${encodeURIComponent(
        `[PAWLY Sign In] ${user.name}`
      )}&body=${encodeURIComponent(
        `A user signed in to PAWLY:\nName: ${user.name}\nEmail: ${user.email}\nTime: ${user.signedInAt}`
      )}`
    : '';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-on-surface/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-modal-title"
        className="relative z-10 w-full max-w-md max-h-[88vh] overflow-y-auto rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 text-on-surface shadow-xl"
      >
        <header className="flex items-center justify-between pb-4 border-b border-outline-variant">
          <h2
            id="account-modal-title"
            className="font-headline text-headline-sm text-on-surface"
          >
            {user ? 'Your PAWLY Account' : 'Sign In to PAWLY'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-warm-beige cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {!user ? (
          <div className="py-5 flex flex-col gap-4">
            <p className="font-body text-body-sm text-on-surface-variant">
              Sign in to manage your orders, wishlist, and grooming
              appointments.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">
                  Email Address
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">
                  Password
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="mt-1 w-full rounded-full bg-primary px-6 py-3 text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
              >
                Sign In
              </button>
            </form>
          </div>
        ) : (
          <div className="py-5 flex flex-col gap-4">
            <div className="rounded-[12px] bg-warm-beige p-4 flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-on-primary font-title text-title-md shrink-0">
                {user.initials}
              </span>
              <div className="min-w-0">
                <p className="font-title text-title-md text-on-surface truncate">
                  {user.name}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant truncate">
                  {user.email}
                </p>
              </div>
            </div>

            <div className="rounded-[12px] bg-surface border border-outline-variant p-3.5 text-body-sm text-on-surface">
              Signed in locally as <strong>{user.name}</strong>.{' '}
              <a
                href={mailtoUrl}
                className="text-primary underline font-title"
              >
                Notify studio team
              </a>
            </div>

            {bookings.length > 0 && (
              <div className="flex flex-col gap-2">
                <h3 className="font-title text-title-md text-on-surface">
                  Grooming Appointments ({bookings.length})
                </h3>
                {bookings.slice(0, 3).map((b) => (
                  <div
                    key={b.id}
                    className="rounded-[12px] border border-outline-variant p-3 text-body-sm"
                  >
                    <p className="font-title text-on-surface">
                      {b.pet} · {b.service}
                    </p>
                    <p className="text-on-surface-variant font-mono tabular-nums">
                      {b.date} · {b.time}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {orders.length > 0 && (
              <div className="flex flex-col gap-2">
                <h3 className="font-title text-title-md text-on-surface">
                  Recent Orders ({orders.length})
                </h3>
                {orders.slice(0, 3).map((o) => (
                  <div
                    key={o.id}
                    className="rounded-[12px] border border-outline-variant p-3 text-body-sm flex items-center justify-between"
                  >
                    <div>
                      <p className="font-mono text-primary">{o.id}</p>
                      <p className="text-on-surface-variant">
                        {o.items.reduce((s, i) => s + i.qty, 0)} item(s) ·{' '}
                        {o.paymentMethod}
                      </p>
                    </div>
                    <span className="font-mono tabular-nums text-on-surface">
                      {formatINR(o.total)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={onSignOut}
              className="self-start rounded-full border border-outline-variant px-5 py-2 font-label text-label-md text-on-surface hover:bg-warm-beige transition-colors cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface ProductDetailModalProps {
  product: Product | null;
  wished: boolean;
  onClose: () => void;
  onAddToCart: (id: string, qty: number) => void;
  onToggleWishlist: (id: string) => void;
}

export function ProductDetailModal({
  product,
  wished,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: ProductDetailModalProps) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product?.id]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-on-surface/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 text-on-surface shadow-xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="aspect-square rounded-[16px] overflow-hidden bg-surface-container-low">
            <SafeImage src={product.img} alt={product.name} />
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <span className="font-label text-label-md text-secondary">
                {product.category}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close detail"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-warm-beige cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <h2
              id="detail-title"
              className="font-headline text-headline-md text-on-surface"
            >
              {product.name}
            </h2>
            <div className="flex items-center gap-4">
              <span className="font-mono text-title-lg text-primary tabular-nums">
                {formatINR(product.price)}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-body-sm text-on-surface-variant tabular-nums">
                <Star
                  className="w-4 h-4 text-secondary fill-secondary"
                  aria-hidden="true"
                />
                {product.rating.toFixed(1)} / 5.0
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {product.details}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <span className="font-label text-label-md text-on-surface-variant">
                Quantity
              </span>
              <div className="inline-flex items-center gap-2 rounded-full border border-outline-variant px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQty((n) => Math.max(1, n - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-warm-beige cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="font-mono text-body-sm tabular-nums w-5 text-center">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((n) => n + 1)}
                  aria-label="Increase quantity"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-warm-beige cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product.id, qty);
                  onClose();
                }}
                className="flex-1 rounded-full bg-primary px-6 py-3 text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label="Save to wishlist"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-outline-variant text-on-surface hover:bg-soft-peach transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 ${wished ? 'text-error fill-error' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface MobileNavDrawerProps {
  open: boolean;
  currentPage: PageRoute;
  onClose: () => void;
  onNavigatePage: (page: PageRoute) => void;
  onNavigateHomeSection: (section: 'top' | 'shop' | 'services') => void;
}

export function MobileNavDrawer({
  open,
  currentPage,
  onClose,
  onNavigatePage,
  onNavigateHomeSection,
}: MobileNavDrawerProps) {
  if (!open) return null;

  const itemClass = (active: boolean) =>
    `text-left font-title text-title-md py-2 cursor-pointer ${
      active ? 'text-primary' : 'text-on-surface hover:text-primary'
    }`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
      <div
        className="absolute inset-0 bg-on-surface/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-nav-title"
        className="relative z-10 h-full w-full max-w-xs bg-surface-container-lowest border-l border-outline-variant p-6 text-on-surface shadow-xl"
      >
        <header className="flex items-center justify-between pb-4 border-b border-outline-variant">
          <h2
            id="mobile-nav-title"
            className="font-headline text-headline-sm text-on-surface"
          >
            PAWLY Menu
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-warm-beige cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>
        <nav className="py-4 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => {
              onNavigateHomeSection('top');
              onClose();
            }}
            className={itemClass(currentPage === 'home')}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigateHomeSection('shop');
              onClose();
            }}
            className={itemClass(false)}
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigateHomeSection('services');
              onClose();
            }}
            className={itemClass(false)}
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigatePage('adoption');
              onClose();
            }}
            className={itemClass(currentPage === 'adoption')}
          >
            Adoption
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigatePage('community');
              onClose();
            }}
            className={itemClass(currentPage === 'community')}
          >
            Community
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigatePage('blog');
              onClose();
            }}
            className={itemClass(currentPage === 'blog')}
          >
            Blog
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigatePage('about');
              onClose();
            }}
            className={itemClass(currentPage === 'about')}
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigatePage('contact');
              onClose();
            }}
            className={itemClass(currentPage === 'contact')}
          >
            Contact
          </button>
        </nav>
      </aside>
    </div>
  );
}

export function ToastBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 rounded-full bg-on-surface px-5 py-3 text-surface font-body text-body-sm shadow-lg"
    >
      {message}
    </div>
  );
}
