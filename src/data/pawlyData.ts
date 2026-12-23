import {
  AdoptablePet,
  BlogArticle,
  CategoryItem,
  CommunityPost,
  FaqItem,
  GroomingPackage,
  Product,
  ProductCategory,
  ReviewItem,
} from '../types';

// All local WebP images verified strictly under 100 KB (26 KB – 87 KB)
export const PAWLY_IMAGES = {
  heroDogCat: '/src/assets/images/hero-dog-cat.webp',
  groomingPromo: '/src/assets/images/grooming-studio.webp',
  aboutLifestyle: '/src/assets/images/community-dog-cat.webp',
  foodKibble: '/src/assets/images/pet-food-natural.webp',
  foodSalmon: '/src/assets/images/pet-food-bowl.webp',
  toyRope: '/src/assets/images/pet-care-flatlay.webp',
  toyCatWand: '/src/assets/images/community-dog-cat.webp',
  accCollar: '/src/assets/images/pet-collar.webp',
  accHarness: '/src/assets/images/pet-care-flatlay.webp',
  groomShampoo: '/src/assets/images/pet-shampoo.webp',
  groomBrush: '/src/assets/images/pet-brush.webp',
  bedLinen: '/src/assets/images/pet-bed-boucle.webp',
  bedSofa: '/src/assets/images/hero-dog-cat.webp',
  clothSweater: '/src/assets/images/pet-bed-boucle.webp',
  clothBandana: '/src/assets/images/pet-collar.webp',
  careBalm: '/src/assets/images/pet-paw-balm.webp',
  careFlatlay: '/src/assets/images/pet-care-flatlay.webp',
  adoptMilo: '/src/assets/images/adopt-beagle-milo.webp',
  adoptGinger: '/src/assets/images/adopt-ginger-cat.webp',
  adoptBruno: '/src/assets/images/adopt-dog-bruno.webp',
  adoptMisty: '/src/assets/images/adopt-cat-misty.webp',
} as const;

export const CATEGORIES: ProductCategory[] = [
  'All',
  'Pet Food',
  'Toys',
  'Accessories',
  'Grooming Products',
  'Beds & Furniture',
  'Pet Clothing',
  'Pet Care Essentials',
];

export const CATEGORY_CARDS: CategoryItem[] = [
  {
    category: 'Pet Food',
    slug: 'pet-food',
    label: 'Pet Food',
    subtitle: 'Natural nutrition',
    img: PAWLY_IMAGES.foodKibble,
  },
  {
    category: 'Toys',
    slug: 'toys',
    label: 'Toys',
    subtitle: 'Play & enrichment',
    img: PAWLY_IMAGES.toyRope,
  },
  {
    category: 'Accessories',
    slug: 'accessories',
    label: 'Accessories',
    subtitle: 'Collars & harnesses',
    img: PAWLY_IMAGES.accCollar,
  },
  {
    category: 'Grooming Products',
    slug: 'grooming-products',
    label: 'Grooming',
    subtitle: 'Coat & skin care',
    img: PAWLY_IMAGES.groomShampoo,
  },
  {
    category: 'Beds & Furniture',
    slug: 'beds-and-furniture',
    label: 'Beds & Furniture',
    subtitle: 'Restful lounges',
    img: PAWLY_IMAGES.bedLinen,
  },
  {
    category: 'Pet Clothing',
    slug: 'pet-clothing',
    label: 'Pet Clothing',
    subtitle: 'Knitwear & bandanas',
    img: PAWLY_IMAGES.clothSweater,
  },
  {
    category: 'Pet Care Essentials',
    slug: 'pet-care-essentials',
    label: 'Care Essentials',
    subtitle: 'Balms & hygiene',
    img: PAWLY_IMAGES.careBalm,
  },
];

export const PAWLY_CATALOG: Product[] = [
  {
    id: 'p1',
    name: 'Meadow Grain-Free Dog Kibble',
    category: 'Pet Food',
    price: 1499,
    rating: 4.9,
    pop: 98,
    desc: 'Slow-baked salmon & sweet potato blend for sensitive tummies.',
    details:
      'Formulated by veterinary nutritionists with 65% wild-caught salmon, prebiotic chicory root, and zero artificial fillers. Ideal for adult dogs of all breeds.',
    img: PAWLY_IMAGES.foodKibble,
  },
  {
    id: 'p2',
    name: 'Wild Salmon & Oat Cat Feast',
    category: 'Pet Food',
    price: 899,
    rating: 4.8,
    pop: 94,
    desc: 'Hydrating gourmet wet meal crafted with real wild-caught salmon.',
    details:
      'Rich in Omega-3 fatty acids and taurine to support coat shine and heart health. Pack of 6 BPA-free tins.',
    img: PAWLY_IMAGES.foodSalmon,
  },
  {
    id: 'p9',
    name: 'Himalayan Yak Milk Chew Bars',
    category: 'Pet Food',
    price: 699,
    rating: 4.7,
    pop: 89,
    desc: 'Long-lasting natural protein chew that keeps dogs happily occupied.',
    details:
      'Handcrafted from skimmed yak and cow milk with a pinch of lime juice. Lactose-friendly and grain-free.',
    img: PAWLY_IMAGES.foodKibble,
  },
  {
    id: 'p3',
    name: 'Organic Cotton Braided Tug Rope',
    category: 'Toys',
    price: 549,
    rating: 4.7,
    pop: 91,
    desc: 'Gentle on teeth and gums, dyed with natural botanical pigments.',
    details:
      '100% unbleached cotton rope tightly braided for interactive tug-of-war and natural dental flossing.',
    img: PAWLY_IMAGES.toyRope,
  },
  {
    id: 'p4',
    name: 'Beechwood Felt Teaser Wand',
    category: 'Toys',
    price: 649,
    rating: 4.9,
    pop: 96,
    desc: 'Interactive feather-free wand with handcrafted wool felt mice.',
    details:
      'Encourages healthy indoor hunting instincts for cats without plastic bells or synthetic dyes.',
    img: PAWLY_IMAGES.toyCatWand,
  },
  {
    id: 'p10',
    name: 'Foraging Snuffle Mat',
    category: 'Toys',
    price: 1099,
    rating: 4.8,
    pop: 87,
    desc: 'Sensory nose-work mat that slows down fast eaters.',
    details:
      'Machine-washable organic fleece strips sewn onto a non-slip cotton canvas base.',
    img: PAWLY_IMAGES.toyRope,
  },
  {
    id: 'p5',
    name: 'Sage Vegan Leather Collar',
    category: 'Accessories',
    price: 1199,
    rating: 4.9,
    pop: 95,
    desc: 'Supple plant-based leather with solid brushed brass hardware.',
    details:
      'Water-resistant, lightweight, and fitted with a D-ring for ID tags. Adjustable across 5 sizing holes.',
    img: PAWLY_IMAGES.accCollar,
  },
  {
    id: 'p11',
    name: 'Soft Peach Everyday Harness Set',
    category: 'Accessories',
    price: 1599,
    rating: 4.9,
    pop: 93,
    desc: 'No-pull ergonomic chest harness with matching 1.5m leash.',
    details:
      'Breathable padded webbing distributes pressure evenly across the chest rather than the neck.',
    img: PAWLY_IMAGES.accHarness,
  },
  {
    id: 'p6',
    name: 'Oatmeal & Chamomile Pet Wash',
    category: 'Grooming Products',
    price: 749,
    rating: 4.8,
    pop: 92,
    desc: 'pH-balanced soothing botanical cleanser for sensitive coats.',
    details:
      'Sulfate-free, paraben-free formula with colloidal oatmeal and aloe vera. Safe for puppies and kittens.',
    img: PAWLY_IMAGES.groomShampoo,
  },
  {
    id: 'p12',
    name: 'Bamboo Slicker Brush & Clipper Kit',
    category: 'Grooming Products',
    price: 949,
    rating: 4.7,
    pop: 85,
    desc: 'Ergonomic bamboo grooming brush paired with precision nail clippers.',
    details:
      'Rounded stainless pins gently lift loose undercoat without scratching delicate skin.',
    img: PAWLY_IMAGES.groomBrush,
  },
  {
    id: 'p7',
    name: 'Sage Bouclé Orthopedic Bed',
    category: 'Beds & Furniture',
    price: 3499,
    rating: 5.0,
    pop: 99,
    desc: 'Memory-foam bolster bed with removable washable cream cover.',
    details:
      'Dual-layer orthopedic foam relieves joint pressure while blending seamlessly into modern living rooms.',
    img: PAWLY_IMAGES.bedLinen,
  },
  {
    id: 'p13',
    name: 'Elevated Oak Pet Sofa Lounger',
    category: 'Beds & Furniture',
    price: 4299,
    rating: 4.9,
    pop: 88,
    desc: 'Solid oak frame with plush warm-beige linen cushion.',
    details:
      'Raised 14cm off the floor to improve airflow and keep pets off cold tiles.',
    img: PAWLY_IMAGES.bedSofa,
  },
  {
    id: 'p8',
    name: 'Heritage Cable-Knit Sweater',
    category: 'Pet Clothing',
    price: 1299,
    rating: 4.8,
    pop: 90,
    desc: 'Soft breathable cotton-knit pullover for crisp morning walks.',
    details:
      'Stretchable ribbed cuffs and harness-leash opening at the back for effortless layering.',
    img: PAWLY_IMAGES.clothSweater,
  },
  {
    id: 'p14',
    name: 'Soft Peach Linen Bandana',
    category: 'Pet Clothing',
    price: 499,
    rating: 4.7,
    pop: 84,
    desc: 'Lightweight organic linen neckerchief with subtle paw embroidery.',
    details:
      'Pre-washed for extra softness. Ties comfortably without bulky knots.',
    img: PAWLY_IMAGES.clothBandana,
  },
  {
    id: 'p15',
    name: 'Organic Shea Paw Butter Balm',
    category: 'Pet Care Essentials',
    price: 599,
    rating: 4.9,
    pop: 94,
    desc: 'Lick-safe beeswax and shea butter balm for dry paws and noses.',
    details:
      'Fast-absorbing hydration that protects pads from hot pavements and dry winter air.',
    img: PAWLY_IMAGES.careBalm,
  },
  {
    id: 'p16',
    name: 'Botanical Dental & Ear Care Duo',
    category: 'Pet Care Essentials',
    price: 849,
    rating: 4.8,
    pop: 86,
    desc: 'Gentle enzymatic dental chews and chamomile ear wipes.',
    details:
      'Supports daily oral hygiene and clean ears without harsh alcohol or synthetic fragrance.',
    img: PAWLY_IMAGES.careFlatlay,
  },
];

export const GROOMING_PACKAGES: GroomingPackage[] = [
  {
    name: 'Basic Grooming',
    price: 999,
    description:
      'Ideal for quick between-season refreshes and short-coated companions.',
    features: [
      'Warm oat shampoo bath & blow dry',
      'Brush-out & undercoat tidy',
      'Nail trim & ear wipe',
    ],
    ctaLabel: 'Book Basic Grooming',
  },
  {
    name: 'Premium Grooming',
    price: 1899,
    description: 'Full styling and conditioning care for medium to long coats.',
    features: [
      'Everything in Basic Grooming',
      'Full scissor & clipper styling',
      'Deep conditioning coat mask',
      'Sanitary & paw-pad trim',
    ],
    popular: true,
    ctaLabel: 'Book Premium Grooming',
  },
  {
    name: 'Complete Care Package',
    price: 2799,
    description:
      'Head-to-tail spa ritual with dental care, de-shedding, and paw therapy.',
    features: [
      'Everything in Premium Grooming',
      'De-shedding & detangling therapy',
      'Enzymatic teeth brushing',
      'Shea butter paw & nose massage',
    ],
    ctaLabel: 'Book Complete Care',
  },
];

export const SERVICE_OPTIONS = [
  'Basic Grooming (₹999)',
  'Premium Grooming (₹1,899)',
  'Complete Care Package (₹2,799)',
  'Bathing & Coat Refresh',
  'Nail & Hygiene Trim',
];

export const ADOPTABLE_PETS: AdoptablePet[] = [
  {
    id: 'milo',
    name: 'Milo',
    age: '8 Months',
    species: 'Dog',
    breed: 'Beagle Mix',
    gender: 'Male',
    temperament: 'Gentle & curious',
    summary: 'Beagle Mix • Male • Gentle & curious',
    location: 'Indiranagar, Bengaluru',
    shelter: 'Second Chance Paws Collective',
    vaccinated: true,
    neutered: true,
    goodWithKids: true,
    goodWithPets: true,
    story:
      'Milo was rescued with his litter near a quiet park and has blossomed into an affectionate, food-motivated learner. He loves morning sniff walks, curls up calmly near sunny windows, and already knows sit and paw.',
    img: PAWLY_IMAGES.adoptMilo,
  },
  {
    id: 'ginger',
    name: 'Ginger',
    age: '2 Years',
    species: 'Cat',
    breed: 'Domestic Shorthair',
    gender: 'Female',
    temperament: 'Sun-loving',
    summary: 'Domestic Shorthair • Female • Sun-loving',
    location: 'Bandra West, Mumbai',
    shelter: 'Quiet Purrs Rescue Haven',
    vaccinated: true,
    neutered: true,
    goodWithKids: true,
    goodWithPets: false,
    story:
      'Ginger is a warm-hearted ginger tabby who adores balcony sunbathing and soft linen blankets. She is litter-trained, gentle during brushing, and thrives best as the cherished solo feline of a calm home.',
    img: PAWLY_IMAGES.adoptGinger,
  },
  {
    id: 'bruno',
    name: 'Bruno',
    age: '1 Year',
    species: 'Dog',
    breed: 'Golden Retriever Mix',
    gender: 'Male',
    temperament: 'Playful & loyal',
    summary: 'Golden Mix • Male • Playful & loyal',
    location: 'Vasant Vihar, New Delhi',
    shelter: 'Capital Animal Care Foundation',
    vaccinated: true,
    neutered: true,
    goodWithKids: true,
    goodWithPets: true,
    story:
      'Bruno has a sunny disposition and a gentle soul. He enjoys braided tug toys, slow evening walks, and napping peacefully on woven pillows during work-from-home afternoons.',
    img: PAWLY_IMAGES.adoptBruno,
  },
  {
    id: 'misty',
    name: 'Misty',
    age: '3 Years',
    species: 'Cat',
    breed: 'Ginger Tabby',
    gender: 'Female',
    temperament: 'Calm & affectionate',
    summary: 'Ginger Tabby • Female • Calm & affectionate',
    location: 'Koregaon Park, Pune',
    shelter: 'Whisker & Home Trust',
    vaccinated: true,
    neutered: true,
    goodWithKids: true,
    goodWithPets: true,
    story:
      'Misty is a serene, velvety companion who greets visitors with soft purrs and loves cozy afternoon naps. She settles effortlessly into apartment routines and gets along wonderfully with respectful dogs.',
    img: PAWLY_IMAGES.adoptMisty,
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    quote:
      '"The Sage Bouclé Orthopedic Bed actually matches our living room, and our Indie dog Leo hasn\'t left it since it arrived."',
    author: 'Rhea & Kabir M.',
    city: 'Bengaluru',
    rating: 5,
  },
  {
    quote:
      '"My rescue cat Coco used to hate grooming, but PAWLY\'s calm studio team made her bath and nail trim completely stress-free."',
    author: 'Meera Nair',
    city: 'Mumbai',
    rating: 5,
  },
  {
    quote:
      '"The PAWLY Blog helped us prep our apartment before bringing home our puppy. Honest advice and zero clutter."',
    author: 'Arjun Verma',
    city: 'New Delhi',
    rating: 5,
  },
];

export const HOME_QA_ITEMS: FaqItem[] = [
  {
    question: 'What makes PAWLY pet essentials different?',
    answer:
      'Every product is vetted for clean ingredients, non-toxic materials, and thoughtful ergonomics so it supports daily comfort and blends naturally into your home.',
  },
  {
    question: 'How often should my dog or cat visit a grooming studio?',
    answer:
      'Short-coated pets usually thrive with a warm hydro-bath and tidy every 6 to 8 weeks, while long-coated breeds benefit from full styling and de-shedding every 4 to 6 weeks.',
  },
  {
    question: 'How does pet adoption through PAWLY partner shelters work?',
    answer:
      'Browse vaccinated and neutered rescue dogs and cats online, submit a quick adoption inquiry, and our partner shelter arranges a gentle meet-and-greet before adoption.',
  },
  {
    question: 'Do you offer fast pet supply delivery across India?',
    answer:
      'Orders placed before 2 PM dispatch the same business day. Expect 2 to 4 business days in major cities, 4 to 6 days pan-India, and free shipping on orders above ₹1,499.',
  },
];

export const GROOMING_QA_ITEMS: FaqItem[] = [
  {
    question: 'What happens during a one-on-one grooming session?',
    answer:
      'Your pet stays with one dedicated groomer in a quiet, sanitized suite using oatmeal cleansers, lukewarm water, and low-noise dryers so anxiety stays low from start to finish.',
  },
  {
    question: 'Which grooming package is best for my pet’s coat?',
    answer:
      'Choose Basic Grooming for quick short-coat refreshes, Premium Grooming for scissor styling and deep conditioning, or Complete Care for de-shedding, dental brushing, and paw massage.',
  },
];

export const ADOPTION_QA_ITEMS: FaqItem[] = [
  {
    question: 'Are all rescue dogs and cats vaccinated before adoption?',
    answer:
      'Yes. Every pet listed with our verified shelter partners completes age-appropriate vaccinations, health screening, and spay or neuter care before meeting prospective families.',
  },
  {
    question: 'What should I prepare before bringing a rescue pet home?',
    answer:
      'Set up a quiet sleeping nook, stainless bowls, balanced food matching their shelter diet, and a secure collar or harness so the first 72 hours feel calm and predictable.',
  },
];

export const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'cp-1',
    author: 'Rhea Menon',
    petName: 'Leo',
    city: 'Bengaluru',
    topic: 'Park Stories',
    title: 'Slow Sunday mornings at Cubbon Park',
    body: 'We started bringing Leo a small travel bowl and switching to our padded Soft Peach harness—zero neck pulling and so much calmer around other dogs.',
    img: PAWLY_IMAGES.aboutLifestyle,
    time: '2 hours ago',
    likes: 48,
    comments: [
      {
        id: 'c1',
        author: 'Kabir S.',
        text: 'That harness really does make such a difference on busy trails.',
        time: '1 hour ago',
      },
    ],
  },
  {
    id: 'cp-2',
    author: 'Meera Nair',
    petName: 'Coco',
    city: 'Mumbai',
    topic: 'Nutrition Tips',
    title: 'How we helped a picky rescue cat enjoy wet meals',
    body: 'Warming the Wild Salmon & Oat tins for ten seconds in a shallow water bath transformed dinner time. Adding a spoonful of warm water also boosted her hydration.',
    img: PAWLY_IMAGES.foodSalmon,
    time: 'Yesterday',
    likes: 73,
    comments: [],
  },
  {
    id: 'cp-3',
    author: 'Ananya Sharma',
    petName: 'Nori',
    city: 'Pune',
    topic: 'Behaviour',
    title: 'Turning grooming day into a calm routine',
    body: 'Brushing for just five minutes every evening with the bamboo slicker brush and finishing with a tiny treat helped Nori relax completely before salon appointments.',
    img: PAWLY_IMAGES.groomingPromo,
    time: '3 days ago',
    likes: 61,
    comments: [
      {
        id: 'c2',
        author: 'Devika R.',
        text: 'Consistency really is everything! Saving this tip for our pup.',
        time: '2 days ago',
      },
    ],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'b1',
    slug: 'calm-apartment-prep',
    title: 'Preparing a Calm Apartment for Your First Puppy or Rescue Dog',
    category: 'Home Prep',
    readTime: '5 min read',
    date: 'December 12, 2026',
    author: 'Dr. Kavita Rao',
    excerpt:
      'From choosing a restful sleeping nook to setting up slow-feeding routines, here is our uncluttered checklist for week one at home.',
    img: PAWLY_IMAGES.heroDogCat,
    content: [
      'Bringing a new dog into an apartment works best when their immediate environment feels quiet, predictable, and easy to navigate. Start by setting up a dedicated rest corner away from front-door foot traffic.',
      'A supportive bolster bed gives your puppy or rescue dog a secure perimeter where they can decompress after walks or new introductions. Pair it with washable covers so accidents and muddy paws never become stressful.',
      'Keep meals calm and enriching by scattering part of their daily kibble inside a foraging snuffle mat. Ten minutes of focused nose work helps settle restless energy more gently than frantic indoor chasing.',
      'Finally, introduce grooming tools—like a soft slicker brush and paw balm—slowly over short sessions with plenty of praise so future visits to the studio feel familiar and safe.',
    ],
  },
  {
    id: 'b2',
    slug: 'botanical-pet-wash-ingredients',
    title: 'Understanding Botanical Ingredients in Sensitive-Skin Pet Washes',
    category: 'Grooming',
    readTime: '4 min read',
    date: 'December 4, 2026',
    author: 'Riya Deshmukh',
    excerpt:
      'Why pH balance, colloidal oatmeal, and fragrance-free chamomile cleansers matter far more than heavy lather.',
    img: PAWLY_IMAGES.groomShampoo,
    content: [
      'Dogs and cats have thinner epidermis layers and a much more neutral skin pH than humans. Even gentle human shampoos can strip away natural lipid barriers and trigger flaking or persistent scratching.',
      'Look for cleansers built around colloidal oatmeal, aloe vera, and mild coconut-derived surfactants. Oatmeal forms a soothing protective veil over irritated skin while lifting urban dust and pollen cleanly.',
      'Always rinse longer than you think you need to and dry with low-noise warm airflow. Trapped moisture in thick double coats is one of the most common hidden causes of seasonal hot spots.',
    ],
  },
  {
    id: 'b3',
    slug: 'grain-free-vs-wholesome-grains',
    title: 'Grain-Free vs. Wholesome Grains: Reading Your Pet Food Label',
    category: 'Nutrition',
    readTime: '6 min read',
    date: 'November 26, 2026',
    author: 'Dr. Kavita Rao',
    excerpt:
      'Cut through pet-food marketing with a straightforward guide to named proteins, Omega-3 balance, and digestive prebiotics.',
    img: PAWLY_IMAGES.foodKibble,
    content: [
      'The first ingredient listed on any kibble bag or wet meal tin should always be a clearly named animal protein—such as wild-caught salmon, turkey, or lamb—rather than vague meat by-products.',
      'Grain-free recipes built around sweet potato and chicory root can be wonderfully soothing for dogs with confirmed grain sensitivities or loose digestion, while wholesome oats benefit indoor cats needing gentle fiber.',
      'For cats especially, hydration is half of nutrition. Rotating hydrating wet meals rich in taurine alongside daily fresh water fountains supports long-term urinary and coat health.',
    ],
  },
  {
    id: 'b4',
    slug: 'first-30-days-after-adoption',
    title: 'First 30 Days After Adoption: The Gentle 3-3-3 Transition Guide',
    category: 'Adoption',
    readTime: '5 min read',
    date: 'November 18, 2026',
    author: 'PAWLY Shelter Team',
    excerpt:
      'What to expect during the first three days, three weeks, and three months as your rescued companion builds trust.',
    img: PAWLY_IMAGES.adoptMilo,
    content: [
      'Rescue dogs and cats often appear shy or unusually quiet during their first 72 hours. Keep guests to a minimum, stick to consistent feeding times, and let your pet approach at their own pace.',
      'By week three, routines begin to click. Your companion starts learning the sounds of your home, showing their playful side, and testing gentle boundaries.',
      'Around the three-month mark, deep trust takes root. That is when you truly see the affectionate, confident personality waiting beneath those early shelter jitters.',
    ],
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'How fast is PAWLY doorstep delivery?',
    answer:
      'Orders placed before 2 PM dispatch the same business day. Delivery typically takes 2–4 business days across major Indian cities and 4–6 days pan-India. Shipping is complimentary on orders above ₹1,499.',
  },
  {
    question: 'How do I prepare my pet for a grooming appointment?',
    answer:
      'A short bathroom walk before arriving helps dogs stay relaxed. Please let our coordinator know about any skin sensitivities, anxious triggers, or recent vaccinations when we call to confirm your slot.',
  },
  {
    question: 'Are all adoption partners verified?',
    answer:
      'Yes. Every dog and cat listed on PAWLY comes through vetted animal welfare shelters and foster collectives that complete vaccinations, health checks, and spay/neuter care prior to adoption.',
  },
  {
    question: 'Can I return or exchange an unopened product?',
    answer:
      'Unopened food, grooming supplies, and unworn clothing or collars can be exchanged or returned within 14 days of delivery for a full refund or store credit.',
  },
];

export const formatINR = (num: number): string =>
  '₹' + Number(num).toLocaleString('en-IN');
