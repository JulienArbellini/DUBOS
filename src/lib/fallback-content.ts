import type {
  BioPage,
  BlogPost,
  ContactSettings,
  GlobalSettings,
  HomePage,
  MusicTrack,
  PortfolioItem,
  ServicesPage,
} from "@/lib/content-types";

export const fallbackGlobalSettings: GlobalSettings = {
  siteName: "Antoine Dubos",
  siteDescription:
    "Site personnel d'Antoine Dubos, compositeur, arrangeur et pianiste.",
  logoTop: "antoine",
  logoBottom: "dubos",
  heroTagline: "COMPOSITEUR | Arrangeur | pianiste",
  navLinks: [
    { label: "HOME", href: "/" },
    { label: "BIO", href: "/album-resviews" },
    { label: "BLOG", href: "/blog" },
    { label: "MUSIC", href: "/projects-8" },
    { label: "SERVICES", href: "/services-5" },
    { label: "PEDAGOGIE", href: "/pédagogie" },
    { label: "BOUTIQUE", href: "/category/all-products" },
    { label: "CONTACT", href: "/#contact" },
  ],
  socialLinks: [
    { label: "TikTok", url: "https://www.tiktok.com" },
    {
      label: "YouTube",
      url: "https://www.youtube.com/channel/UCCIH9MAi_3iK4ENQxkIvOjQ",
    },
    { label: "Instagram", url: "https://www.instagram.com/" },
  ],
};

export const fallbackHomePage: HomePage = {
  heroTitle: "ANTOINE DUBOS",
  heroSubtitle: "Compositeur, arrangeur et pianiste a Paris",
  heroDescription:
    "Musique originale, arrangements jazz, pedagogie et ressources musicales.",
  featuredPortfolioSlugs: [
    "salamandres",
    "scorelive-contest",
    "lions-walk",
    "everybodys-song-but-my-own",
  ],
};

export const fallbackBioPage: BioPage = {
  title: "Biographie",
  intro:
    "Antoine Dubos est un pianiste, arrangeur et compositeur base a Paris.",
  body: [
    "Il se specialise en orchestration jazz en etudiant les arrangements de Quincy Jones sous la direction de Laurent Cugny.",
    "Il devient pianiste du Big Band GPSO en 2020 et developpe en parallele des projets de musique a l'image et de pedagogie.",
    "Ce site regroupe ses compositions, enregistrements, ressources pedagogiques et articles de blog autour de la musique.",
  ],
  heroImageUrl:
    "https://static.wixstatic.com/media/f9bf7e_f351da1fc0a14145974c4ea7cd61a3ea~mv2.jpg/v1/fill/w_508,h_676,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_1549_JPG.jpg",
};

export const fallbackServicesPage: ServicesPage = {
  title: "Services proposes",
  intro:
    "Accompagnement sur mesure pour les projets musicaux, la composition et la progression instrumentale.",
  services: [
    {
      title: "Cours de piano",
      description:
        "Travail technique, harmonie, improvisation et repertoire adapte au niveau de l'eleve.",
    },
    {
      title: "Composition",
      description:
        "Creation de musiques originales pour video, communication, cinema court format et projets artistiques.",
    },
    {
      title: "Cours d'arrangement / orchestration jazz",
      description:
        "Methodologie concrete sur voicings, ecriture d'ensemble, orchestrations modernes et analyse de references.",
    },
    {
      title: "Sideman piano jazz",
      description:
        "Intervention en concert, enregistrement et accompagnement de formations jazz.",
    },
  ],
  ctaTitle: "Obtenir un devis gratuitement",
};

export const fallbackContactSettings: ContactSettings = {
  recipientEmail: "contact@antoine-music.com",
  publicEmail: "contact@antoine-music.com",
  socials: fallbackGlobalSettings.socialLinks,
};

export const fallbackPortfolioItems: PortfolioItem[] = [
  {
    _id: "portfolio-salamandres",
    title: "Salamandres",
    slug: "salamandres",
    category: "musique-image",
    summary: "Realisation : Thomas Palmer - Musique originale : Antoine Dubos.",
    credits: ["Realisation : Thomas Palmer", "Musique originale : Antoine Dubos"],
    imageUrl:
      "https://static.wixstatic.com/media/f9bf7e_bc5c4c5117be44d4b5153de6f1abd6fef002.jpg/v1/fill/w_960,h_540,enc_auto/file.jpeg",
  },
  {
    _id: "portfolio-scorelive",
    title: "Scorelive Contest",
    slug: "scorelive-contest",
    category: "musique-image",
    summary: "Proposition de musique a l'image dans un contexte concours.",
    credits: ["Scorelive Contest"],
    imageUrl:
      "https://static.wixstatic.com/media/f9bf7e_b15d08ed19134c4aa5873fc9314849f1f002.jpg/v1/fill/w_960,h_540,enc_auto/file.jpeg",
  },
  {
    _id: "portfolio-score-the-world",
    title: "Score The World Contest",
    slug: "score-the-world",
    category: "musique-image",
    summary: "Re-scoring et adaptation musicale sur extraits videos.",
    credits: ["Score The World Contest"],
    imageUrl:
      "https://static.wixstatic.com/media/f9bf7e_f4daaf2bf1bf4e4eb46662d9aa338095f002.jpg/v1/fill/w_960,h_540,enc_auto/file.jpeg",
  },
  {
    _id: "portfolio-zara",
    title: "Zara Commercial Rescoring",
    slug: "zara-commercial-rescoring",
    category: "musique-image",
    summary: "Recomposition d'une bande sonore publicitaire.",
    credits: ["Publicite"],
    imageUrl:
      "https://static.wixstatic.com/media/f9bf7e_b7da9fe9ec36444ca6acbf7488cc94dff002.jpg/v1/fill/w_960,h_540,enc_auto/file.jpeg",
  },
  {
    _id: "portfolio-jack-daniels",
    title: "Jack Daniel's Commercial Rescoring",
    slug: "jack-daniels-commercial-rescoring",
    category: "musique-image",
    summary: "Travail de dramaturgie musicale sur un spot publicitaire.",
    credits: ["Publicite"],
    imageUrl:
      "https://static.wixstatic.com/media/c1a7428e97434006bdfeb7a0323e981ff002.jpg/v1/fill/w_960,h_540,enc_auto/file.jpeg",
  },
  {
    _id: "portfolio-everybodys-song",
    title: "Everybody's Song But My Own",
    slug: "everybodys-song-but-my-own",
    category: "jazz-records",
    summary: "Compositeur : Kenny Wheeler.",
    credits: [
      "Compositeur : Kenny Wheeler",
      "Lisa Flandson - chant",
      "Antoine Dubos - piano",
      "Manuel Chevrier - contrebasse",
      "Cyprien Chalupczak - batterie",
    ],
    imageUrl:
      "https://static.wixstatic.com/media/f9bf7e_a68c68d82aef4c6eb7012707a850cf76f002.jpg/v1/fill/w_960,h_540,enc_auto/file.jpeg",
  },
  {
    _id: "portfolio-body-and-soul",
    title: "Body And Soul",
    slug: "body-and-soul",
    category: "jazz-records",
    summary: "Compositeur : Johnny Green.",
    credits: ["Compositeur : Johnny Green", "Ignacio Candileri - contrebasse"],
    imageUrl:
      "https://static.wixstatic.com/media/f9bf7e_23efa044b19c4f39a091f738c75d80e9f002.jpg/v1/fill/w_960,h_540,enc_auto/file.jpeg",
  },
  {
    _id: "portfolio-summertime",
    title: "Summertime",
    slug: "summertime",
    category: "jazz-records",
    summary: "Compositeur : George Gershwin.",
    credits: ["Compositeur : George Gershwin"],
    imageUrl:
      "https://static.wixstatic.com/media/f9bf7e_cbaa76f3312c4f67bea2d5534bce1a78f002.jpg/v1/fill/w_960,h_540,enc_auto/file.jpeg",
  },
  {
    _id: "portfolio-lions-walk",
    title: "Lions Walk",
    slug: "lions-walk",
    category: "musique-image",
    summary: "Morceau original pour sequence cinematographique.",
    credits: ["Musique originale : Antoine Dubos"],
    imageUrl:
      "https://static.wixstatic.com/media/f9bf7e_b15d08ed19134c4aa5873fc9314849f1f002.jpg/v1/fill/w_960,h_540,enc_auto/file.jpeg",
  },
];

export const fallbackMusicTracks: MusicTrack[] = [
  {
    _id: "music-pedagogie",
    title: "Pedagogie",
    slug: "pédagogie",
    description:
      "Playlists et morceaux de reference pour les eleves et pianistes en progression.",
    body: [
      "Quelques references presentes sur le site d'origine : Sugar, Happy People, Isn't She Lovely.",
      "Le contenu est editable dans Sanity pour ajouter des ressources, partitions et videos.",
    ],
    resources: [
      { label: "Sugar" },
      { label: "Happy People" },
      { label: "Isn't She Lovely" },
    ],
  },
  {
    _id: "music-backing-tracks",
    title: "Backing Tracks",
    slug: "backing-tracks",
    description: "Ressources d'entrainement : blues, II-V-I et bases d'improvisation.",
    body: [
      "Page de travail pour pratiquer avec des bases rythmiques.",
      "Ajoutez vos propres liens audio/video depuis Sanity.",
    ],
    resources: [{ label: "Blues" }, { label: "II-V-I" }],
  },
  {
    _id: "music-real-book",
    title: "Real Book",
    slug: "real-book",
    description: "Selection de documents et standards pour le travail du repertoire.",
    body: [
      "Documents mentionnes sur le site d'origine :",
      "557 Standards - Swing to Bop.pdf",
      "The Colorado Cookbook.PDF",
      "Real-Book-Vol-2 copie.pdf",
      "Real-Book-Vol-1 copie.pdf",
    ],
    resources: [
      { label: "557 Standards - Swing to Bop.pdf" },
      { label: "The Colorado Cookbook.PDF" },
      { label: "Real-Book-Vol-2 copie.pdf" },
      { label: "Real-Book-Vol-1 copie.pdf" },
    ],
  },
  {
    _id: "music-old-devil-moon",
    title: "Old Devil Moon",
    slug: "old-devil-moon",
    description: "Materiel de travail par pupitre et arrangement du morceau.",
    body: ["Ressources par instrument : piano/basse, sax tenor, sax alto, trompette."],
    resources: [
      { label: "Piano/Basse" },
      { label: "Sax tenor" },
      { label: "Sax alto" },
      { label: "Trompette" },
    ],
  },
  {
    _id: "music-silent-night",
    title: "Silent Night",
    slug: "silent-night",
    description: "Arrangement et ressources autour du standard de Noel.",
    body: ["Page dediee a l'arrangement Silent Night."],
    resources: [],
  },
  {
    _id: "music-have-you-met-miss-jones",
    title: "Have You Met Miss Jones",
    slug: "have-you-met-miss-jones",
    description: "Page de ressources dediees au standard jazz.",
    body: ["Ajoutez des exercices, liens ou partitions depuis Sanity."],
    resources: [],
  },
  {
    _id: "music-boogie-down",
    title: "Boogie Down",
    slug: "boogie-down",
    description: "Supports de travail autour du morceau Boogie Down.",
    body: ["Ajoutez des supports pedagogiques et references d'ecoute."],
    resources: [],
  },
  {
    _id: "music-groovin-high",
    title: "Groovin' High",
    slug: "groovin-high",
    description: "Ressources d'etude pour ce standard bebop.",
    body: ["Page editable pour enrichir les ressources du morceau."],
    resources: [],
  },
  {
    _id: "music-exercices",
    title: "Exercices",
    slug: "exercices",
    description: "Collection d'exercices techniques et de licks.",
    body: [
      "How High The Moon - Toboggan",
      "How High The Moon - T + licks",
      "II-V-I Licks",
      "Santa Claus - Solo",
      "F blues exo",
    ],
    resources: [
      { label: "How High The Moon - Toboggan" },
      { label: "How High The Moon - T + licks" },
      { label: "II-V-I Licks" },
      { label: "Santa Claus - Solo" },
      { label: "F blues exo" },
    ],
  },
];

export const fallbackBlogPosts: BlogPost[] = [
  {
    _id: "post-quincy-jones",
    title: "l'incontournable Quincy jones",
    slug: "l-incontournable-quincy-jones",
    excerpt:
      "A l'occasion de la sortie de son nouveau livre 12 Notes: On Life and Creativity, retour sur le parcours de Quincy Jones.",
    seoDescription:
      "Article blog sur le parcours et l'heritage musical de Quincy Jones.",
    publishedAt: "2022-04-08T14:34:00.397Z",
    author: "Antoine Dubos",
    categories: ["jazz"],
    readingTimeMinutes: 4,
    coverImageUrl:
      "https://static.wixstatic.com/media/f9bf7e_10121b5077614c368637053be41c8c8a~mv2.jpg",
    body: [
      "Quincy Jones a marque plusieurs generations de musiciens avec son approche de l'arrangement, de la production et de la direction artistique.",
      "Dans cet article, Antoine Dubos revient sur les grands jalons de sa carriere et sur l'influence de Quincy Jones dans son propre parcours d'arrangeur.",
      "Ce billet est conserve ici avec son slug original pour ne pas casser le referencement du site historique.",
    ],
  },
  {
    _id: "post-hollywood-logos",
    title: "hollywood et ses logos musciaux",
    slug: "hollywood-et-ses-logo-musciaux",
    excerpt:
      "Retranscription de la premiere video YouTube d'Antoine Dubos autour des logos musicaux d'Hollywood.",
    seoDescription:
      "Article sur les logos musicaux d'Hollywood et leur impact narratif.",
    publishedAt: "2022-03-30T15:42:22.777Z",
    author: "Antoine Dubos",
    categories: ["histoires-et-anecdotes"],
    readingTimeMinutes: 3,
    coverImageUrl: "https://i.ytimg.com/vi/rty3u6E6ERA/maxresdefault.jpg",
    body: [
      "Ce post est une retranscription de la premiere video YouTube sortie en novembre 2020.",
      "La video de reference est disponible ici : https://www.youtube.com/watch?v=rty3u6E6ERA&t=128s.",
      "Le sujet de l'article explore la maniere dont les logos de studios installent une identite sonore memorable.",
    ],
  },
];

export const fallbackBlogCategories = [
  { slug: "jazz", title: "Jazz" },
  {
    slug: "histoires-et-anecdotes",
    title: "Histoires et anecdotes",
  },
  { slug: "mao", title: "MAO" },
] as const;
