import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Heart,
  Mail,
  MapPin,
  MessageSquare,
  PawPrint,
  Phone,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { FormEvent, MouseEvent, useEffect, useState } from 'react';
import {
  ADOPTABLE_PETS,
  ADOPTION_QA_ITEMS,
  BLOG_ARTICLES,
  CONTACT_FAQS,
  PAWLY_IMAGES,
} from '../data/pawlyData';
import {
  AdoptablePet,
  AdoptionInquiry,
  BlogArticle,
  CommunityPost,
  HomeSection,
  PageRoute,
} from '../types';
import { SafeImage } from './SafeImage';

const handleAnchor = (e: MouseEvent<HTMLAnchorElement>, fn: () => void) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
    return;
  }
  e.preventDefault();
  fn();
};

/* =====================================================================
 * ADOPTION PAGE (/pet-adoption and /pet-adoption/:petId)
 * ===================================================================== */
interface AdoptionPageProps {
  initialPetId?: string | null;
  inquiries: AdoptionInquiry[];
  onSelectPetUrl: (petId: string | null) => void;
  onSubmitInquiry: (
    inquiry: Omit<AdoptionInquiry, 'id' | 'createdAt'>
  ) => AdoptionInquiry;
  onNavigateHomeSection: (section: HomeSection) => void;
}

export function AdoptionPage({
  initialPetId,
  inquiries,
  onSelectPetUrl,
  onSubmitInquiry,
  onNavigateHomeSection,
}: AdoptionPageProps) {
  const [speciesFilter, setSpeciesFilter] = useState<'All' | 'Dog' | 'Cat'>(
    'All'
  );
  const [selectedPet, setSelectedPet] = useState<AdoptablePet | null>(() =>
    initialPetId
      ? ADOPTABLE_PETS.find((p) => p.id === initialPetId) ?? null
      : null
  );
  const [applicantName, setApplicantName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [homeType, setHomeType] = useState('Apartment');
  const [experience, setExperience] = useState('First-time pet parent');
  const [submittedInquiry, setSubmittedInquiry] =
    useState<AdoptionInquiry | null>(null);

  useEffect(() => {
    if (initialPetId) {
      const pet = ADOPTABLE_PETS.find((p) => p.id === initialPetId);
      setSelectedPet(pet ?? null);
    } else {
      setSelectedPet(null);
    }
  }, [initialPetId]);

  const pets = ADOPTABLE_PETS.filter(
    (p) => speciesFilter === 'All' || p.species === speciesFilter
  );

  const openPet = (pet: AdoptablePet) => {
    setSelectedPet(pet);
    setSubmittedInquiry(null);
    onSelectPetUrl(pet.id);
  };

  const closePet = () => {
    setSelectedPet(null);
    onSelectPetUrl(null);
  };

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedPet) return;
    const saved = onSubmitInquiry({
      petId: selectedPet.id,
      petName: selectedPet.name,
      applicantName: applicantName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city: city.trim(),
      homeType,
      experience,
    });
    setSubmittedInquiry(saved);
    setApplicantName('');
    setPhone('');
    setEmail('');
    setCity('');
  };

  return (
    <main className="flex-1 bg-surface">
      <section className="bg-warm-beige py-section-sm lg:py-section border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-6">
          <a
            href="/"
            onClick={(e) => handleAnchor(e, () => onNavigateHomeSection('home'))}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant hover:text-primary self-start cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to PAWLY home</span>
          </a>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-3">
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                Find a Friend. Give a Home.
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant">
                Every rescued dog and cat below is vaccinated, neutered, and
                cared for by verified partner shelters ready to meet their
                forever family.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {(['All', 'Dog', 'Cat'] as const).map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSpeciesFilter(sp)}
                  className={`rounded-full px-5 py-2 font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                    speciesFilter === sp
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-soft-peach'
                  }`}
                >
                  {sp === 'All' ? 'All Pets' : `${sp}s`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {pets.map((pet) => (
              <article
                key={pet.id}
                className="h-full rounded-[24px] bg-surface-container-lowest border border-outline-variant overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] bg-surface-container-low">
                    <SafeImage
                      src={pet.img}
                      alt={`${pet.name}, ${pet.age} ${pet.breed} available for adoption`}
                    />
                  </div>
                  <div className="p-5 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-headline text-headline-sm text-on-surface">
                        {pet.name}
                      </h2>
                      <span className="font-label text-label-sm text-secondary">
                        {pet.age}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {pet.breed} · {pet.gender} · {pet.temperament}
                    </p>
                    <p className="inline-flex items-center gap-1.5 font-body text-body-sm text-on-surface-variant pt-1">
                      <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                      <span>{pet.location}</span>
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <a
                    href={`/pet-adoption/${pet.id}`}
                    onClick={(e) => handleAnchor(e, () => openPet(pet))}
                    className="block w-full text-center rounded-full bg-primary px-5 py-2.5 text-on-primary font-label text-label-md hover:bg-primary-container transition-colors cursor-pointer"
                  >
                    Meet {pet.name} ({pet.species})
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Adoption Q&A Subheadings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ADOPTION_QA_ITEMS.map((item) => (
              <article
                key={item.question}
                className="rounded-[24px] bg-warm-beige border border-outline-variant p-6 flex flex-col gap-2"
              >
                <h2 className="font-headline text-headline-sm text-on-surface">
                  {item.question}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>

          {inquiries.length > 0 && (
            <div className="rounded-[24px] bg-warm-beige border border-outline-variant p-6 flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm text-on-surface">
                Your Saved Adoption Inquiries ({inquiries.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-[16px] bg-surface-container-lowest border border-outline-variant p-4 text-body-sm flex flex-col gap-1"
                  >
                    <p className="font-title text-title-md text-on-surface">
                      {inq.petName} — {inq.applicantName}
                    </p>
                    <p className="text-on-surface-variant">
                      {inq.city} · {inq.homeType} · {inq.experience}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {selectedPet && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
          <div
            className="absolute inset-0 bg-on-surface/40"
            onClick={closePet}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 lg:p-8 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant">
              <div>
                <p className="font-label text-label-md text-secondary">
                  {selectedPet.shelter} · {selectedPet.location}
                </p>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Adopt {selectedPet.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={closePet}
                aria-label="Close pet profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-warm-beige cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-5">
              <div className="flex flex-col gap-4">
                <div className="aspect-[4/3] rounded-[16px] overflow-hidden bg-surface-container-low">
                  <SafeImage src={selectedPet.img} alt={selectedPet.name} />
                </div>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {selectedPet.story}
                </p>
                <div className="grid grid-cols-2 gap-2 text-body-sm text-on-surface">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-primary" aria-hidden="true" />
                    Vaccinated
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-primary" aria-hidden="true" />
                    Neutered
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-primary" aria-hidden="true" />
                    {selectedPet.goodWithKids
                      ? 'Good with kids'
                      : 'Adult home best'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-primary" aria-hidden="true" />
                    {selectedPet.goodWithPets
                      ? 'Pet-friendly'
                      : 'Solo pet preferred'}
                  </span>
                </div>
              </div>

              <div>
                {submittedInquiry ? (
                  <div className="rounded-[16px] bg-warm-beige p-5 flex flex-col gap-3">
                    <CheckCircle2 className="w-7 h-7 text-primary" aria-hidden="true" />
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      Inquiry Sent for {selectedPet.name}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Thank you, {submittedInquiry.applicantName}. Our partner
                      shelter ({selectedPet.shelter}) will reach out on{' '}
                      <span className="font-mono">{submittedInquiry.phone}</span>{' '}
                      to schedule a gentle meet-and-greet.
                    </p>
                    <button
                      type="button"
                      onClick={closePet}
                      className="self-start rounded-full bg-primary px-5 py-2.5 text-on-primary font-label text-label-md cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquiry} className="flex flex-col gap-3">
                    <h3 className="font-title text-title-lg text-on-surface">
                      Request a Meet &amp; Greet
                    </h3>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Your full name"
                      className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Contact number"
                      className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City & neighbourhood"
                      className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                    />
                    <select
                      value={homeType}
                      onChange={(e) => setHomeType(e.target.value)}
                      aria-label="Home type"
                      className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                    >
                      <option>Apartment</option>
                      <option>Independent House</option>
                      <option>Villa with Garden</option>
                    </select>
                    <select
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      aria-label="Pet experience"
                      className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                    >
                      <option>First-time pet parent</option>
                      <option>Experienced dog/cat parent</option>
                      <option>Have another pet at home</option>
                    </select>
                    <button
                      type="submit"
                      className="mt-1 rounded-full bg-primary px-6 py-3 text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
                    >
                      Submit Adoption Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

/* =====================================================================
 * COMMUNITY PAGE (/pet-community)
 * ===================================================================== */
interface CommunityPageProps {
  posts: CommunityPost[];
  userName?: string;
  onCreatePost: (
    post: Pick<CommunityPost, 'author' | 'petName' | 'city' | 'topic' | 'title' | 'body'>
  ) => void;
  onToggleLike: (postId: string) => void;
  onAddComment: (postId: string, author: string, text: string) => void;
  onNavigateHomeSection: (section: HomeSection) => void;
}

export function CommunityPage({
  posts,
  userName,
  onCreatePost,
  onToggleLike,
  onAddComment,
  onNavigateHomeSection,
}: CommunityPageProps) {
  const [topicFilter, setTopicFilter] = useState<'All' | CommunityPost['topic']>('All');
  const [showComposer, setShowComposer] = useState(false);
  const [author, setAuthor] = useState(userName ?? '');
  const [petName, setPetName] = useState('');
  const [city, setCity] = useState('');
  const [topic, setTopic] = useState<CommunityPost['topic']>('Park Stories');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  const visiblePosts = posts.filter(
    (p) => topicFilter === 'All' || p.topic === topicFilter
  );

  const handlePostSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    onCreatePost({
      author: author.trim() || 'Pet Parent',
      petName: petName.trim() || 'Buddy',
      city: city.trim() || 'India',
      topic,
      title: title.trim(),
      body: body.trim(),
    });
    setTitle('');
    setBody('');
    setPetName('');
    setCity('');
    setShowComposer(false);
  };

  return (
    <main className="flex-1 bg-surface">
      <section className="bg-warm-beige py-section-sm lg:py-section border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-6">
          <a
            href="/"
            onClick={(e) => handleAnchor(e, () => onNavigateHomeSection('home'))}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant hover:text-primary self-start cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to PAWLY home</span>
          </a>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-3">
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                The PAWLY Community
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant">
                Real weekend walks, nutrition swaps, calm grooming routines, and
                adoption milestones shared by fellow pet parents.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowComposer((v) => !v)}
              className="rounded-full bg-primary px-6 py-3 text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              {showComposer ? 'Close Composer' : 'Share a Story'}
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                'All',
                'Park Stories',
                'Nutrition Tips',
                'Behaviour',
                'Adoption Updates',
              ] as const
            ).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopicFilter(t)}
                className={`rounded-full px-4 py-1.5 font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                  topicFilter === t
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-soft-peach'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section">
        <div className="max-w-3xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-6">
          {showComposer && (
            <form
              onSubmit={handlePostSubmit}
              className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-4"
            >
              <h2 className="font-headline text-headline-sm text-on-surface">
                Share with fellow pet parents
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your name"
                  className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  placeholder="Pet's name"
                  className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Story headline"
                  className="sm:col-span-2 rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                />
                <select
                  value={topic}
                  onChange={(e) =>
                    setTopic(e.target.value as CommunityPost['topic'])
                  }
                  aria-label="Story topic"
                  className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                >
                  <option>Park Stories</option>
                  <option>Nutrition Tips</option>
                  <option>Behaviour</option>
                  <option>Adoption Updates</option>
                </select>
              </div>
              <textarea
                required
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Share a tip, milestone, or question..."
                className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                className="self-end rounded-full bg-primary px-6 py-2.5 text-on-primary font-label text-label-md hover:bg-primary-container transition-colors cursor-pointer"
              >
                Post Story
              </button>
            </form>
          )}

          {visiblePosts.map((post) => {
            const draft = commentDrafts[post.id] ?? '';
            return (
              <article
                key={post.id}
                className="rounded-[24px] bg-surface-container-lowest border border-outline-variant overflow-hidden flex flex-col"
              >
                {post.img && (
                  <div className="aspect-[16/9] bg-surface-container-low">
                    <SafeImage src={post.img} alt={post.title} />
                  </div>
                )}
                <div className="p-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 text-body-sm text-on-surface-variant">
                    <span>
                      <strong className="text-on-surface font-title">
                        {post.author}
                      </strong>{' '}
                      with {post.petName} · {post.city}
                    </span>
                    <span className="font-label text-secondary">
                      {post.topic} · {post.time}
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-sm text-on-surface">
                    {post.title}
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {post.body}
                  </p>
                  <div className="pt-2 flex items-center gap-5 border-t border-outline-variant">
                    <button
                      type="button"
                      onClick={() => onToggleLike(post.id)}
                      className={`inline-flex items-center gap-1.5 font-label text-label-md cursor-pointer ${
                        post.likedByMe
                          ? 'text-error'
                          : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          post.likedByMe ? 'fill-error text-error' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span className="tabular-nums font-mono">
                        {post.likes}
                      </span>
                    </button>
                    <span className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant">
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                      <span className="tabular-nums font-mono">
                        {post.comments.length}
                      </span>
                    </span>
                  </div>

                  {post.comments.length > 0 && (
                    <div className="flex flex-col gap-2 pt-2">
                      {post.comments.map((c) => (
                        <div
                          key={c.id}
                          className="rounded-[12px] bg-warm-beige px-4 py-2.5 text-body-sm"
                        >
                          <strong className="font-title text-on-surface">
                            {c.author}
                          </strong>{' '}
                          <span className="text-on-surface-variant">
                            {c.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!draft.trim()) return;
                      onAddComment(
                        post.id,
                        userName || 'Pet Parent',
                        draft.trim()
                      );
                      setCommentDrafts((prev) => ({ ...prev, [post.id]: '' }));
                    }}
                    className="flex items-center gap-2 pt-1"
                  >
                    <input
                      type="text"
                      value={draft}
                      onChange={(e) =>
                        setCommentDrafts((prev) => ({
                          ...prev,
                          [post.id]: e.target.value,
                        }))
                      }
                      placeholder="Write a kind comment..."
                      className="flex-1 rounded-full border border-outline-variant bg-surface px-4 py-2 text-body-sm focus:border-primary focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Send comment"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-on-primary hover:bg-primary-container transition-colors cursor-pointer shrink-0"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </form>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

/* =====================================================================
 * BLOG / JOURNAL PAGE (/pet-care-blog and /pet-care-blog/:slug)
 * ===================================================================== */
export function BlogPage({
  initialArticleSlug,
  onSelectArticleUrl,
  onNavigateHomeSection,
}: {
  initialArticleSlug?: string | null;
  onSelectArticleUrl: (slug: string | null) => void;
  onNavigateHomeSection: (section: HomeSection) => void;
}) {
  const [catFilter, setCatFilter] = useState<'All' | BlogArticle['category']>(
    'All'
  );
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(() =>
    initialArticleSlug
      ? BLOG_ARTICLES.find((a) => a.slug === initialArticleSlug) ?? null
      : null
  );

  useEffect(() => {
    if (initialArticleSlug) {
      const found = BLOG_ARTICLES.find((a) => a.slug === initialArticleSlug);
      setActiveArticle(found ?? null);
    } else {
      setActiveArticle(null);
    }
  }, [initialArticleSlug]);

  const articles = BLOG_ARTICLES.filter(
    (a) => catFilter === 'All' || a.category === catFilter
  );

  const openArticle = (article: BlogArticle) => {
    setActiveArticle(article);
    onSelectArticleUrl(article.slug);
  };

  const closeArticle = () => {
    setActiveArticle(null);
    onSelectArticleUrl(null);
  };

  return (
    <main className="flex-1 bg-surface">
      <section className="bg-warm-beige py-section-sm lg:py-section border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-6">
          <a
            href="/"
            onClick={(e) => handleAnchor(e, () => onNavigateHomeSection('home'))}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant hover:text-primary self-start cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to PAWLY home</span>
          </a>
          <div className="max-w-2xl flex flex-col gap-3">
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              The PAWLY Pet Care Blog
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant">
              Honest, vet-informed guides on nutrition, calm grooming, apartment
              prep, and welcoming rescued pets home.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'Home Prep', 'Grooming', 'Nutrition', 'Adoption'] as const).map(
              (c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCatFilter(c)}
                  className={`rounded-full px-4 py-1.5 font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                    catFilter === c
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-soft-peach'
                  }`}
                >
                  {c}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {articles.map((article) => (
            <article
              key={article.id}
              className="h-full rounded-[24px] bg-surface-container-lowest border border-outline-variant overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-surface-container-low">
                  <SafeImage src={article.img} alt={article.title} />
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <p className="font-label text-label-sm text-secondary">
                    {article.category} · {article.date} · {article.readTime}
                  </p>
                  <h2 className="font-headline text-headline-sm text-on-surface">
                    {article.title}
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {article.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-4">
                <span className="font-body text-body-sm text-on-surface-variant">
                  By {article.author}
                </span>
                <a
                  href={`/pet-care-blog/${article.slug}`}
                  onClick={(e) => handleAnchor(e, () => openArticle(article))}
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline cursor-pointer whitespace-nowrap"
                >
                  <span>Read {article.category.toLowerCase()} guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
          <div
            className="absolute inset-0 bg-on-surface/40"
            onClick={closeArticle}
            aria-hidden="true"
          />
          <article
            role="dialog"
            aria-modal="true"
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 lg:p-8 shadow-xl flex flex-col gap-5"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="font-label text-label-md text-secondary">
                {activeArticle.category} · {activeArticle.date} ·{' '}
                {activeArticle.readTime}
              </p>
              <button
                type="button"
                onClick={closeArticle}
                aria-label="Close article"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-warm-beige cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <h2 className="font-headline text-headline-md text-on-surface">
              {activeArticle.title}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Written by {activeArticle.author}
            </p>
            <div className="aspect-[16/9] rounded-[16px] overflow-hidden bg-surface-container-low">
              <SafeImage src={activeArticle.img} alt={activeArticle.title} />
            </div>
            <div className="flex flex-col gap-4 font-body text-body-lg text-on-surface leading-relaxed">
              {activeArticle.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </article>
        </div>
      )}
    </main>
  );
}

/* =====================================================================
 * ABOUT PAGE (/about-pawly)
 * ===================================================================== */
export function AboutPage({
  onNavigatePage,
  onNavigateHomeSection,
}: {
  onNavigatePage: (page: PageRoute) => void;
  onNavigateHomeSection: (section: HomeSection) => void;
}) {
  return (
    <main className="flex-1 bg-surface">
      <section className="bg-warm-beige py-section-sm lg:py-section border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <a
              href="/"
              onClick={(e) =>
                handleAnchor(e, () => onNavigateHomeSection('home'))
              }
              className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant hover:text-primary cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to PAWLY home</span>
            </a>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Thoughtful Care for Modern Pet Homes.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              PAWLY was created around a simple belief: pet essentials should be
              genuinely safe, comfortable to live with, and paired with calm,
              compassionate studio care.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="/pet-shop"
                onClick={(e) =>
                  handleAnchor(e, () => onNavigateHomeSection('shop'))
                }
                className="rounded-full bg-primary px-6 py-3 text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
              >
                Explore Pet Essentials
              </a>
              <a
                href="/pet-adoption"
                onClick={(e) =>
                  handleAnchor(e, () => onNavigatePage('adoption'))
                }
                className="rounded-full border border-outline-variant bg-surface-container-lowest px-6 py-3 text-on-surface font-label text-label-lg hover:bg-soft-peach transition-colors cursor-pointer"
              >
                Meet Adoptable Rescue Pets
              </a>
            </div>
          </div>
          <div className="lg:col-span-6 rounded-[24px] overflow-hidden border border-outline-variant aspect-[16/10] bg-surface-container-low">
            <SafeImage
              src={PAWLY_IMAGES.aboutLifestyle}
              alt="Beagle mix dog and ginger cat resting together on a warm woven blanket"
            />
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Why do we focus on clean ingredients?',
              desc: 'We read every label so you never have to decode hidden fillers, harsh sulfates, or synthetic fragrances.',
            },
            {
              title: 'How is our grooming studio fear-free?',
              desc: 'One-on-one studio suites with low-noise dryers, warm hydro-baths, and patient, gentle handlers.',
            },
            {
              title: 'Why is rescue adoption central to PAWLY?',
              desc: 'We spotlight rescued dogs and cats from vetted partner collectives and share practical adoption guides.',
            },
          ].map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-7 flex flex-col gap-3"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-soft-peach text-on-soft-peach">
                <PawPrint className="w-5 h-5" aria-hidden="true" />
              </span>
              <h2 className="font-headline text-headline-sm text-on-surface">
                {pillar.title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {pillar.desc}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

/* =====================================================================
 * CONTACT PAGE (/contact-us)
 * ===================================================================== */
export function ContactPage({
  onNavigateHomeSection,
  onSendMessage,
}: {
  onNavigateHomeSection: (section: HomeSection) => void;
  onSendMessage: (name: string) => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Order & Delivery');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    onSendMessage(name.trim());
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <main className="flex-1 bg-surface">
      <section className="bg-warm-beige py-section-sm lg:py-section border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-4">
          <a
            href="/"
            onClick={(e) => handleAnchor(e, () => onNavigateHomeSection('home'))}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant hover:text-primary self-start cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to PAWLY home</span>
          </a>
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface">
            Contact PAWLY Support
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
            Questions about product sizing, grooming appointments, or shelter
            adoption? Our pet care team is always glad to help.
          </p>
        </div>
      </section>

      <section className="py-section-sm lg:py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-7 flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm text-on-surface">
                Reach Our Studio Directly
              </h2>
              <a
                href="mailto:work.reaanshkothari@gmail.com"
                className="inline-flex items-center gap-3 text-body-md text-on-surface hover:text-primary"
              >
                <Mail className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <span>Email support: work.reaanshkothari@gmail.com</span>
              </a>
              <a
                href="tel:9820630814"
                className="inline-flex items-center gap-3 text-body-md text-on-surface hover:text-primary"
              >
                <Phone className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <span className="font-mono tabular-nums">
                  Call studio: 9820630814
                </span>
              </a>
              <p className="text-body-sm text-on-surface-variant pt-2 border-t border-outline-variant">
                Studio &amp; support hours: Tuesday – Sunday, 9:30 AM – 7:00 PM
                IST.
              </p>
            </div>

            <div id="faq" className="scroll-mt-24 flex flex-col gap-3">
              <h2 className="font-headline text-headline-sm text-on-surface">
                Frequently Asked Questions
              </h2>
              {CONTACT_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-[16px] bg-surface-container-lowest border border-outline-variant overflow-hidden"
                  >
                    <h3 className="m-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-title text-title-md text-on-surface hover:bg-warm-beige/50 transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-on-surface-variant transition-transform duration-180 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <p className="px-5 pb-4 font-body text-body-sm text-on-surface-variant leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-8 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-on-surface">
                Send a Message
              </h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-on-surface">
                      Your name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-on-surface">
                      Email address
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Topic
                  </span>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                  >
                    <option>Order &amp; Delivery</option>
                    <option>Grooming Studio</option>
                    <option>Adoption Support</option>
                    <option>Product Recommendation</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Message
                  </span>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you and your pet?"
                    className="rounded-[12px] border border-outline-variant bg-surface px-4 py-2.5 text-body-md focus:border-primary focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  className="self-start rounded-full bg-primary px-7 py-3 text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
                >
                  Send Support Message
                </button>
              </form>
              {sent && (
                <div className="rounded-[12px] bg-warm-beige border border-outline-variant p-4 text-body-sm text-on-surface">
                  Thank you for reaching out! Our team has noted your message
                  and will reply promptly.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
