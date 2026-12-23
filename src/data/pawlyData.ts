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

export const PAWLY_IMAGES = {
  heroDogCat:
    'https://lh3.googleusercontent.com/aida/ALJJyrD-8REqm--7iVEqF4vRCKOHvGD5AiGgOytpJxPN9elbXJFhAxg8hj1yjhoAUmZYEMSIBP-y0NBoFEaCMwK64NvcC8LBRZLkLh5GI454WmRQlOs6vGwh60Xso_6jV0RcKlTvpGhrce71io6woUMK8197QE41lOe5NS_BUIMSAENSS2iUyxhyZehf3YWqCEga9dhKWvdbzF65FGMhIDtnILL2X6rb2GAbIDvNpKm0lremaYCVKn7u',
  groomingPromo:
    'https://lh3.googleusercontent.com/aida/ALJJyrAoH5AlpM1NP8l5A2nrqtHKF9Q00FJxfbyUlXw3BvY5jSwwRVaS3MRjGHga8mnNqWnHmuye2jfihtklnV1v_fNfCVBnQORRU6ZtE7J81UO3VfZwEdPJ6CkC6LWlwu6PIjI7kJ1xQPD7eheDCoaDXbOaPTizL0CItm4A6P1pTEjw-Oq4J3ejKA-6jVhwS8kf85x1zFaBuj9wk2dozZzW5WNRlu1V_pyRvruSHqZQ-r19zql-I7aa0K8v',
  aboutLifestyle:
    'https://lh3.googleusercontent.com/aida/ALJJyrDmbEzSEttAxU3vLojO56gl1ufqlwWDdqNBZaYwK6_38RFW29mp9dGPZTWU77o5KpfTtPdWAm0pF6i6xO3c5cDuCz6QubvySjG6N06X18L2T6hZpKqWngT051_JFZflxEW29B7rfOZbmOpdb4Jd74KhAfFJqhw3Yy9QLTt7Lhx4JWNfmLepjaGYpKsM7cHLQuEA-c_u-SbwPVQ9E9SEwbyZ2shZ_8EHkhkSG1pLpYD2CVivYogSosbM',
  foodKibble:
    'https://lh3.googleusercontent.com/aida/ALJJyrDgu6hoS_cNoOPJ6djnewdLfsCyfJP0QhAkO7SYqKjjyWmR88h77lgW5zTBc6F5CzTgvK7vV4e__AunAY41KoAqW5wiBXKFeyt0ALx-NYZVfDN3c_r0829t-M3Q_8_Gmuov5CPvYXL8y1L-UreSeWpXLjVTr83aCbpMOy5_KT8SnGzPVlI_VdPveU9MjBdDhDSgEOAJAr4wHZohFS9s6qQ0PhGytnar1FT15Ft2LaMRBR751lb5TLH-LPI',
  foodSalmon:
    'https://lh3.googleusercontent.com/aida/ALJJyrAtsQaFBN6FX2p6zVhO_JPkum0V91IFjxi0JyS_sB1t0gxjt7lbNjsEYhUCX_nynx3R8KwxXC_zgPMTed3uspjSI_pR2ROqIakc06BGWV9XoJ_ekHrbK4MeUjS_73SEbnTSywQHhpf1lsGY0SvzkwhhK7U9zBR9d_S-zGQotqv6fR1H-Ocw61vd-fYgc_DpdAmbjc5n9KCiREsiyagHMlkVTUrMrPWwjYRsEoIvWkOMuRfy92oNZYpf9kg',
  toyRope:
    'https://lh3.googleusercontent.com/aida/ALJJyrAwFM2u68_XEtAyVOUg3aEGX7xe6R7z818Nphs7FDQ6ipco5C2GooTXK3QfYUOiPZ7eJay5AhPn9-1HHuBrNm5dfzga_O2YQ-EwXjtNrtWQl_v4Oq_zr5Hkm5N8amnQTAcakMp-A1QbDxyJDdX2sqG2v5QUiNDXm3dX6s9onwZSXvMwUFa3rQ3s095BrkIai5qbel7DzlOhiR3S_pZ-mTn6za9rucIMy4bKb0YPvh8GWvTNDns0Zg',
  toyCatWand:
    'https://lh3.googleusercontent.com/aida/ALJJyrAmhO3zsaRu9za0dbV7fntc3gyv65GfntAaHyTmvQOwiIxEHKfgqD8MHBZY_GSNrNYs5RdeE1cwkp-S79dH9I82uPZMwc_2lcmuOino6D9rOlOlWDXsgLwGST4QTZWQ3HQHWqlyJfQ_exUN3rSRJztkEYbbZ274Vu9lN78pPgSCoWMvFQCWI7hcvLDUrnC0iJVC7PdnspVJBWu6omEztv1Yzx8edTXyRztAeN_mv9T02_nDKVs',
  accCollar:
    'https://lh3.googleusercontent.com/aida/ALJJyrD3X0LUJ52SzUOptULYAoxRj3PqdBYBYs-wdUFD82RkWojKJeShfoXHm6OsqxJ3OCwdKp0KunyTOnBhfO9rfkKaF3mvdEe7eeXH09X1H_7xobf3teWiZ2K5ySFcW4lVfu7WsHdmqhVSo6P8zo_Tm8jN_H5N81zDpsjJm7EKL9gIN1xuaggAwTdxfamPyM8WUX8Zsk7C4AOdqRzoN2SzYwWrrmEywmqx2eGQNZ7gtP4mnLx1fCma1x3w',
  accHarness:
    'https://lh3.googleusercontent.com/aida/ALJJyrBH8oCqMOJL63yRzqeCVOQzfEtpMlNIjcGclzrSEWNi_GkD-LKj4TdHppp_6ya3AFDf1w8zdntnZR9aiyAUCFUD4VvooBmuxPkvrxNJJqo05CN-JRfimbY84_dBNfgCFLnkcX6znVjUZmXHk_SocyXnVs7QZoFQBajg-IrqO_S12hg3aDSJL9sFEphETKv5tCgaiMzkStIhKFDbxLfDqYexiY4UMuFUw6nKxMAFvxja-EHuXRKdS4-0-co',
  groomShampoo:
    'https://lh3.googleusercontent.com/aida/ALJJyrDmYpwyRhKf-cKACvFxIczEVGQw4o8-YRBLXLH_s7mhRudaDAhZ1oSu1Ly0_h89-aQWM3c6LBuhcmAivJ9-mL4BGcmL4YJhgtQOEw0GuA5UMHSCrmTJ8XNH67n0h3GxUOrX8naDnYiJkBJEJ9-uOZhpmvJyJZOZdcrYIDghWo0Mwxvy4rPLNOG2djWyYEiqfteoUDMjjfwC6wAXM0f3V099WiGiM2b_wdP_h9mgm5LLHNKIcbkUDexYffxjnA',
  groomBrush:
    'https://lh3.googleusercontent.com/aida/ALJJyrDUoiSDmzIewTNbh0lilz7lQpVuptvzJiyDXSFUsn4kdn-GPQLX7O-nLWyfm95cweRL-BiDjtRGPaXlUaQCFzOGKRl_th78YXcGqpBnYE5Filp0YCXmHJ_rUFLXiZ0X9qwgEm6fDbceY-yBfccesylxN1vvStzG_j7PpECOWXXd9LFVtEST9yD0qnsq4wz27UCXzExUGpWpfrIq76wsBwfGKFp_qjEN0wsRLuKecY8zvVX3trj03-1s3r0',
  bedLinen:
    'https://lh3.googleusercontent.com/aida/ALJJyrA_Gp4QOyW6Ix6efYFzQoWc7VpPQaN_qFaMd63f-9EFVZdOpclN8cjdHsOQw5Noe13QnDyYojJRBV1Yu4NO14uyVGfR3p12P9rhJ1ELWxOGOwlUE_lNZi1vKe-rSmui00APiOwOCK6tq8TRPu6BomtQMXkOhVIRktYoCZZ3J69RrG2hYl66gTGCKXrFPrD28LGg4Vzd_52SADnJNBH-F-6uvoSx8mwGWDUwePiMcKNVvItixGqgJUOP',
  bedSofa:
    'https://lh3.googleusercontent.com/aida/ALJJyrBsTIpjMRKpb8-hPkBgKRI-KEr_ZpYZq2E1sr80LquURzipUmjzk92glTlppbn9WJ9k5iaouSJl2YdMWzcl-qtsNxnfMvPXL0udkGv_FT6ICKiq6pjg1oFBz0mNAFDBeRTbwp7tV9YFKAid24w12H9ZVmRheabcjlZQaxXQzjCDgameb17QPnumL3vQCm9ni2VW1mrJiA3HAVkVtONm6Sak2AFEEGlWp-JzV4dprPcHC547YHxl',
  clothSweater:
    'https://lh3.googleusercontent.com/aida/ALJJyrBOROPtd9MgHI9OuZgsKvGhAta80uyflT-OdQrNyu5cj2QlnJFm2P9iLN-WyYR56SNn3CywJnCqYsIfPZ6IZxI4qDly63cqqB5ILG1p4dILpTOubqeJgxGSJgQmWlpY2yZxn4jytKD-Jk971kz3zpVh-UcxkPXUWSbC0d0frvGZJ_Pw6afyGBp2glSeOjkzsduHLdOUdyvWCp_DmWmVTS4vE5eeb3FYmb7gojbXgY7_1EA8yTyqVg0vbeyE',
  clothBandana:
    'https://lh3.googleusercontent.com/aida/ALJJyrB0iRTRQwDdSh_J6ifygL51f4Wy9AwujVZ7jKC4JDeXqmH8o8lnykvu3HESN5ovBbpp6Bylx4syfv6j6ftEymCxOJFdYyUxnS0ElWNtrGzA4vVdC4O4Y_Hh4pClEd7OPbOMJuotSEIsVtdB3kQRF2OfJZ0PGH9KDtJk7k2T2_HVhQ7J7fekZqR5JURWVAqEMTC0mW-kssW7DEsncYVlbEYnpnq4oT7t6ijzrIUig9RTaNUZs2673qpG37Jojw',
  careBalm:
    'https://lh3.googleusercontent.com/aida/ALJJyrBC2Ld3XdpjFMx9GGJH2oJ-HSuCskCQGi68Lu_8-vfWZIiOOLh2jPRt95D2xk4PnZpVjEINBZKyC_5tmEYi8_PKwBYkVd4NutuD-98kukaCVGP9HqWkr6EYPSJbhGL6EaRSw0dODqsaWjx3hZM9IOfL9E_R5cgZRVzzjLvI2ZC-x74P5_ooqdFckOoXq9vgWn4w4-hyeqGWg0EbvoFHghuAORXNXrY2GQfDafapAndC5CNfungDFjf4',
  adoptMilo:
    'https://lh3.googleusercontent.com/aida/ALJJyrDxaPGnrlx7ABBc-D9hBR_iYJiDTDvWNLXPfRBMFtZbklAL-qcsq8LmkMAIDADlWtmRGiy_omE_Rhdu96r0cF74CweYfZUxHnCS7Ptt4qbVt2A7YkbbOGUwpoIXUzduwU_AoKTCm3CzAZpRkISHL2fs9VMRASJ4w-g-qquDLJS75-5Plt82laL8kFOJ_C8GiAHwYD1tYaRzX9Kb8qBJ2SoyDrU0DwhCsEzQQp9qEBHQwbOGoik',
  adoptGinger:
    'https://lh3.googleusercontent.com/aida/ALJJyrD-ZrN8Gp4ThkYV1CfgldakvjxamrGxu4l5L2lcAHEi9bYWmoSOLeviEPf7VjoWpVvNao8sTUKtl7FPploQTAlazKB0FkQPL_gpJmNW3r5_8v3QkopKAYVIgIhCrZu-S4C4nKjHFY32fllj__25BkfzNwXClwHocoO3mn4WDJfBSCSHwN5noTDqAe_2gDRiOFFhY2TU_rgaGpHYUQn2TvmnUYcuB8TILnTDQvlvHxCqj94vOo',
  adoptBruno:
    'https://lh3.googleusercontent.com/aida/ALJJyrCWv2dZOiOahFUMJtzzn9yiI1goWHQN9FWMQJe2xA_2JHp2fn2pfTEge2HtE44mSJwHaLMxaR-_cmaE8a96QuKUrliZL8FWZE30IRKJYINCJ_ZdoGrD_L3ZktbiBA0c4wTro4M_iSvCoq4pGV6AwAJnhZQGQAc9uS2hThd7u_Qam06lMmXDS5JIEkPuQLTCA1ajVa9skeRPP6oX8WhpKQOAmiUcmDpnXIKBfvY60S7e5TvBgw',
  adoptMisty:
    'https://lh3.googleusercontent.com/aida/ALJJyrCLH74bICFm7sQCC_2njTF5XwQMNTGiWDfSz5kouRDZVvZtzb9sA1zPiu5WIbIvL2Fs7EoMpY1Qw-NtTLKWavZWGg9BhbXjewfQR546aOgYmTBf0xDq9re0xaFvnH_1CZ6blx6NjEuFG6FTTTt83MsbIASW4jrbT4Bj3OtTscvEBpHXNcoUqCvvnNnN7lBYC5AeMSAciWt85fRWuQI-hNO1J2IjBJSWqEyCH_9AW4rizNf6DtE',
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
    label: 'Pet Food',
    subtitle: 'Natural nutrition',
    img: PAWLY_IMAGES.foodKibble,
  },
  {
    category: 'Toys',
    label: 'Toys',
    subtitle: 'Play & enrichment',
    img: PAWLY_IMAGES.toyRope,
  },
  {
    category: 'Accessories',
    label: 'Accessories',
    subtitle: 'Collars & harnesses',
    img: PAWLY_IMAGES.accCollar,
  },
  {
    category: 'Grooming Products',
    label: 'Grooming',
    subtitle: 'Coat & skin care',
    img: PAWLY_IMAGES.groomShampoo,
  },
  {
    category: 'Beds & Furniture',
    label: 'Beds & Furniture',
    subtitle: 'Restful lounges',
    img: PAWLY_IMAGES.bedLinen,
  },
  {
    category: 'Pet Clothing',
    label: 'Pet Clothing',
    subtitle: 'Knitwear & bandanas',
    img: PAWLY_IMAGES.clothSweater,
  },
  {
    category: 'Pet Care Essentials',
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
    img: PAWLY_IMAGES.careBalm,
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
    ctaLabel: 'Choose Basic',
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
    ctaLabel: 'Choose Premium',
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
    ctaLabel: 'Choose Complete Care',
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
    breed: 'Dachshund',
    gender: 'Male',
    temperament: 'Playful & loyal',
    summary: 'Dachshund • Male • Playful & loyal',
    location: 'Vasant Vihar, New Delhi',
    shelter: 'Capital Animal Care Foundation',
    vaccinated: true,
    neutered: true,
    goodWithKids: true,
    goodWithPets: true,
    story:
      'Bruno has a big personality packed into a compact frame. He enjoys braided tug toys, slow evening walks, and staying close to his favorite humans during work-from-home afternoons.',
    img: PAWLY_IMAGES.adoptBruno,
  },
  {
    id: 'misty',
    name: 'Misty',
    age: '3 Years',
    species: 'Cat',
    breed: 'British Shorthair',
    gender: 'Female',
    temperament: 'Calm & affectionate',
    summary: 'British Shorthair • Female • Calm & affectionate',
    location: 'Koregaon Park, Pune',
    shelter: 'Whisker & Home Trust',
    vaccinated: true,
    neutered: true,
    goodWithKids: true,
    goodWithPets: true,
    story:
      'Misty is a plush, serene companion who greets visitors with soft chirps and loves gentle chin scratches. She settles effortlessly into apartment routines and gets along wonderfully with respectful dogs.',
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
