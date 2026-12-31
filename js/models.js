/* Add a creator here, then copy lada/index.html to /{id}/index.html
   and set LOVIX_PAGE to that id. Photos live in /{id}/media/.
   The first slide is the one that opens the page and the offer.
   affiliateSignup is the backup signup URL for when pay-per-signup is approved. */
var LOVIX_MODELS = [
  {
    id: "lada",
    name: "Lada",
    videos: 139,
    photos: 96,
    verified: true,
    avatar: "/lada/media/avatar.jpg",
    card: "/lada/media/01.jpg",
    affiliate: "https://streamate.com/landing/click/?AFNO=2-176420.201",
    affiliateSignup: "https://streamate.com/landing/click/signup/register/?AFNO=2-176420.201",
    slides: [
      { src: "/lada/media/04.jpg", w: 583, h: 789 },
      { src: "/lada/media/02.jpg", w: 582, h: 792 },
      { src: "/lada/media/01.jpg", w: 582, h: 787 },
      { src: "/lada/media/03.jpg", w: 591, h: 786 },
      { src: "/lada/media/05.jpg", w: 591, h: 796 },
      { src: "/lada/media/06.jpg", w: 596, h: 794 },
      { src: "/lada/media/07.jpg", w: 584, h: 798, locked: true }
    ],
    strip: [
      { src: "/lada/media/02.jpg", w: 582, h: 792 },
      { src: "/lada/media/01.jpg", w: 582, h: 787 },
      { src: "/lada/media/03.jpg", w: 591, h: 786 },
      { src: "/lada/media/07.jpg", w: 584, h: 798, locked: true }
    ]
  },
  {
    id: "moo",
    name: "Moo",
    videos: 84,
    photos: 52,
    verified: true,
    avatar: "/moo/media/avatar.jpg",
    card: "/moo/media/01.jpg",
    affiliate: "https://streamate.com/landing/click/?AFNO=2-176420.202",
    affiliateSignup: "https://streamate.com/landing/click/signup/register/?AFNO=2-176420.202",
    slides: [
      { src: "/moo/media/01.jpg", w: 527, h: 851 },
      { src: "/moo/media/02.jpg", w: 766, h: 865 },
      { src: "/moo/media/03.jpg", w: 517, h: 655 },
      { src: "/moo/media/04.jpg", w: 404, h: 553 },
      { src: "/moo/media/05.jpg", w: 598, h: 763 },
      { src: "/moo/media/06.jpg", w: 475, h: 482, locked: true }
    ],
    strip: [
      { src: "/moo/media/01.jpg", w: 527, h: 851 },
      { src: "/moo/media/02.jpg", w: 766, h: 865 },
      { src: "/moo/media/03.jpg", w: 517, h: 655 },
      { src: "/moo/media/06.jpg", w: 475, h: 482, locked: true }
    ]
  },
  {
    id: "celyboo",
    name: "Cely Boo",
    videos: 91,
    photos: 48,
    verified: true,
    avatar: "/celyboo/media/avatar.jpg",
    card: "/celyboo/media/01.jpg",
    affiliate: "https://streamate.com/landing/click/?AFNO=2-176420.203",
    affiliateSignup: "https://streamate.com/landing/click/signup/register/?AFNO=2-176420.203",
    heroLoop: {
      mp4: "/celyboo/media/loop.mp4",
      webp: "/celyboo/media/loop.webp",
      poster: "/celyboo/media/01.jpg",
      w: 480,
      h: 704
    },
    slides: [
      { src: "/celyboo/media/01.jpg", w: 800, h: 1328 },
      { src: "/celyboo/media/02.jpg", w: 800, h: 1328 },
      { src: "/celyboo/media/03.jpg", w: 800, h: 1328 },
      { src: "/celyboo/media/04.jpg", w: 800, h: 1328 },
      { src: "/celyboo/media/05.jpg", w: 723, h: 1200 },
      { src: "/celyboo/media/06.jpg", w: 723, h: 1200, locked: true }
    ],
    strip: [
      { src: "/celyboo/media/01.jpg", w: 800, h: 1328 },
      { src: "/celyboo/media/02.jpg", w: 800, h: 1328 },
      { src: "/celyboo/media/03.jpg", w: 800, h: 1328 },
      { src: "/celyboo/media/06.jpg", w: 723, h: 1200, locked: true }
    ]
  },
  {
    id: "watercherrypie",
    name: "Watercherrypie",
    videos: 76,
    photos: 59,
    verified: true,
    avatar: "/watercherrypie/media/avatar.jpg",
    card: "/watercherrypie/media/01.jpg",
    affiliate: "https://streamate.com/landing/click/?AFNO=2-176420.204",
    affiliateSignup: "https://streamate.com/landing/click/signup/register/?AFNO=2-176420.204",
    heroLoop: {
      mp4: "/watercherrypie/media/loop.mp4",
      webp: "/watercherrypie/media/loop.webp",
      poster: "/watercherrypie/media/01.jpg",
      w: 480,
      h: 704
    },
    slides: [
      { src: "/watercherrypie/media/01.jpg", w: 832, h: 1248 },
      { src: "/watercherrypie/media/02.jpg", w: 832, h: 1248 },
      { src: "/watercherrypie/media/03.jpg", w: 832, h: 1248 },
      { src: "/watercherrypie/media/04.jpg", w: 832, h: 1248 },
      { src: "/watercherrypie/media/05.jpg", w: 800, h: 1200 },
      { src: "/watercherrypie/media/06.jpg", w: 800, h: 1200, locked: true }
    ],
    strip: [
      { src: "/watercherrypie/media/01.jpg", w: 832, h: 1248 },
      { src: "/watercherrypie/media/02.jpg", w: 832, h: 1248 },
      { src: "/watercherrypie/media/03.jpg", w: 832, h: 1248 },
      { src: "/watercherrypie/media/06.jpg", w: 800, h: 1200, locked: true }
    ]
  },
  {
    id: "nany136",
    name: "Nany",
    videos: 88,
    photos: 45,
    verified: true,
    avatar: "/nany136/media/avatar.jpg",
    card: "/nany136/media/01.jpg",
    affiliate: "https://streamate.com/landing/click/?AFNO=2-176420.205",
    affiliateSignup: "https://streamate.com/landing/click/signup/register/?AFNO=2-176420.205",
    heroLoop: {
      mp4: "/nany136/media/loop.mp4",
      webp: "/nany136/media/loop.webp",
      poster: "/nany136/media/01.jpg",
      w: 480,
      h: 704
    },
    slides: [
      { src: "/nany136/media/01.jpg", w: 800, h: 1328 },
      { src: "/nany136/media/02.jpg", w: 800, h: 1328 },
      { src: "/nany136/media/03.jpg", w: 800, h: 1328 },
      { src: "/nany136/media/04.jpg", w: 800, h: 1328 },
      { src: "/nany136/media/05.jpg", w: 800, h: 1328 },
      { src: "/nany136/media/06.jpg", w: 800, h: 1328, locked: true }
    ],
    strip: [
      { src: "/nany136/media/01.jpg", w: 800, h: 1328 },
      { src: "/nany136/media/02.jpg", w: 800, h: 1328 },
      { src: "/nany136/media/03.jpg", w: 800, h: 1328 },
      { src: "/nany136/media/06.jpg", w: 800, h: 1328, locked: true }
    ]
  },
  {
    id: "hannahnodubs",
    name: "Hannah",
    videos: 79,
    photos: 54,
    verified: true,
    avatar: "/hannahnodubs/media/avatar.jpg",
    card: "/hannahnodubs/media/01.jpg",
    affiliate: "https://streamate.com/landing/click/?AFNO=2-176420.206",
    affiliateSignup: "https://streamate.com/landing/click/signup/register/?AFNO=2-176420.206",
    slides: [
      { src: "/hannahnodubs/media/01.jpg", w: 800, h: 1328 },
      { src: "/hannahnodubs/media/02.jpg", w: 800, h: 1328 },
      { src: "/hannahnodubs/media/03.jpg", w: 800, h: 1328 },
      { src: "/hannahnodubs/media/04.jpg", w: 800, h: 1328 },
      { src: "/hannahnodubs/media/05.jpg", w: 800, h: 1328 },
      { src: "/hannahnodubs/media/06.jpg", w: 723, h: 1200, locked: true }
    ],
    strip: [
      { src: "/hannahnodubs/media/01.jpg", w: 800, h: 1328 },
      { src: "/hannahnodubs/media/02.jpg", w: 800, h: 1328 },
      { src: "/hannahnodubs/media/03.jpg", w: 800, h: 1328 },
      { src: "/hannahnodubs/media/06.jpg", w: 723, h: 1200, locked: true }
    ]
  },
  {
    id: "tesflawless",
    name: "Tesflawless",
    videos: 82,
    photos: 51,
    verified: true,
    avatar: "/tesflawless/media/avatar.jpg",
    card: "/tesflawless/media/01.jpg",
    affiliate: "https://streamate.com/landing/click/?AFNO=2-176420.207",
    affiliateSignup: "https://streamate.com/landing/click/signup/register/?AFNO=2-176420.207",
    slides: [
      { src: "/tesflawless/media/01.jpg", w: 800, h: 1328 },
      { src: "/tesflawless/media/02.jpg", w: 800, h: 1328 },
      { src: "/tesflawless/media/03.jpg", w: 800, h: 1328 },
      { src: "/tesflawless/media/04.jpg", w: 800, h: 1328 },
      { src: "/tesflawless/media/05.jpg", w: 800, h: 1328 },
      { src: "/tesflawless/media/06.jpg", w: 800, h: 1328, locked: true }
    ],
    strip: [
      { src: "/tesflawless/media/01.jpg", w: 800, h: 1328 },
      { src: "/tesflawless/media/02.jpg", w: 800, h: 1328 },
      { src: "/tesflawless/media/03.jpg", w: 800, h: 1328 },
      { src: "/tesflawless/media/06.jpg", w: 800, h: 1328, locked: true }
    ]
  }
];

function lovixModel(id) {
  for (var i = 0; i < LOVIX_MODELS.length; i++) {
    if (LOVIX_MODELS[i].id === id) return LOVIX_MODELS[i];
  }
  return null;
}
