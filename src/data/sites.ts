export const CATEGORIES = [
  "Social",
  "AI",
  "Tools",
  "Learning",
  "Dev & Tech",
  "Sports",
  "Movies & Watch",
  "Video Downloaders",
  "Torrents",
  "Music",
  "Music Download",
  "Playlist Transfer",
  "Shopping",
  "Fashion",
  "Money",
  "Fun",
  "Chrome Extensions",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Site = {
  name: string;
  url: string;
  description: string;
  category: Category;
  tags?: string[];
};

// Add new sites here. Each one needs: name, url, description, category.
// tags are optional but make search better.
// Category names here are also what shows up in the sidebar / filter list,
// in the order they first appear below (prefer CATEGORIES order).

export const sites: Site[] = [
  // Social
  {
    name: "Patreon — Gerdegotit",
    url: "https://www.patreon.com/Gerdegotit",
    description: "Creator page for Gerdegotit on Patreon.",
    category: "Social",
    tags: ["patreon", "creator", "support"],
  },
  {
    name: "Dad, How Do I?",
    url: "https://www.youtube.com/channel/UCNepEAWZH0TBu7dkxIbluDw",
    description: "Practical how-to videos on everyday skills — ties, tires, cooking, money, and more.",
    category: "Social",
    tags: ["youtube", "howto", "tutorials", "dad"],
  },

  // AI
  {
    name: "Suno",
    url: "https://suno.com",
    description: "AI music generator — create songs from text prompts.",
    category: "AI",
    tags: ["music", "ai", "songs", "generator"],
  },
  {
    name: "Kimi",
    url: "https://www.kimi.com",
    description: "Moonshot AI's assistant with long context, agents, and coding tools.",
    category: "AI",
    tags: ["chatbot", "agent", "moonshot"],
  },
  {
    name: "Manus",
    url: "https://manus.im",
    description: "General-purpose AI agent that plans and finishes real tasks for you.",
    category: "AI",
    tags: ["agent", "automation", "assistant"],
  },
  {
    name: "Meta AI",
    url: "https://www.meta.ai",
    description: "Meta's free AI assistant across chat, image, and search.",
    category: "AI",
    tags: ["chatbot", "meta", "assistant"],
  },
  {
    name: "Leonardo AI",
    url: "https://leonardo.ai",
    description: "AI image generation platform for art, design, and assets.",
    category: "AI",
    tags: ["image", "art", "generator"],
  },
  {
    name: "Adobe Firefly",
    url: "https://firefly.adobe.com",
    description: "Adobe's generative AI for images, video, and design.",
    category: "AI",
    tags: ["image", "adobe", "generator"],
  },
  {
    name: "NotebookLM",
    url: "https://notebooklm.google.com",
    description: "Google's AI notebook for researching and chatting with your documents.",
    category: "AI",
    tags: ["notes", "research", "google", "documents"],
  },

  // Tools
  {
    name: "Image to Text",
    url: "https://www.imagetotext.info",
    description: "Free online OCR tool to extract text from images.",
    category: "Tools",
    tags: ["ocr", "text extraction", "utility"],
  },
  {
    name: "Canva",
    url: "https://www.canva.com",
    description: "Easy online design tool for graphics, presentations and more.",
    category: "Tools",
    tags: ["design", "graphics", "templates"],
  },
  {
    name: "SoBrief",
    url: "https://sobrief.com",
    description: "AI-powered book summaries in text and audio, across many languages.",
    category: "Tools",
    tags: ["books", "summaries", "ai", "reading"],
  },
  {
    name: "PDFDrive",
    url: "https://www.pdfdrive.com",
    description: "Search and download free PDF books and documents.",
    category: "Tools",
    tags: ["pdf", "books", "download", "ebooks"],
  },
  {
    name: "PaperAnimator",
    url: "https://paperanimator.com",
    description: "Turn photos into paper cut-out and fold-out animations in the browser.",
    category: "Tools",
    tags: ["animation", "paper", "design", "video"],
  },
  {
    name: "FilePizza",
    url: "https://file.pizza",
    description: "Peer-to-peer file transfer in the browser — no cloud upload required.",
    category: "Tools",
    tags: ["file transfer", "p2p", "share", "privacy"],
  },
  {
    name: "Screen Studio",
    url: "https://screen.studio",
    description: "macOS screen recorder that auto-zooms and polishes demos in minutes.",
    category: "Tools",
    tags: ["screen recording", "mac", "demos", "video"],
  },
  {
    name: "Pomelli",
    url: "https://labs.google.com/pomelli/about",
    description: "Google Labs AI tool for on-brand marketing campaigns and creatives.",
    category: "Tools",
    tags: ["marketing", "google", "brand", "ai"],
  },
  {
    name: "TwoCode",
    url: "https://twocode.nl/",
    description: "Dynamic Island for Windows — status island with AI coding activity, media, and more.",
    category: "Tools",
    tags: ["windows", "dynamic island", "desktop", "ai"],
  },
  {
    name: "Windhawk",
    url: "https://windhawk.net/",
    description: "Customization marketplace for Windows — taskbar, Start menu, Explorer mods and more.",
    category: "Tools",
    tags: ["windows", "customization", "mods", "taskbar"],
  },
  {
    name: "Needle",
    url: "https://needlemac.com/",
    description: "Record-player style music island for Mac and Windows — live lyrics, lock screen, desktop record.",
    category: "Tools",
    tags: ["music", "mac", "windows", "island", "lyrics"],
  },

  // Sports
  {
    name: "SuperSport",
    url: "https://supersport.com",
    description: "Live sports coverage, scores and highlights.",
    category: "Sports",
    tags: ["football", "live", "scores"],
  },
  {
    name: "Soccer TV HD Live",
    url: "https://www.soccertvhdlive.com/",
    description: "Live HD football/soccer streaming and match coverage.",
    category: "Sports",
    tags: ["football", "soccer", "live", "streaming", "tv"],
  },
  {
    name: "FawaNews",
    url: "http://www.fawanews.sc/",
    description: "Sports news, football coverage and live match schedules.",
    category: "Sports",
    tags: ["football", "soccer", "news", "live", "scores"],
  },
  {
    name: "Score808 Live",
    url: "https://www.score808live.tv/",
    description: "Live football scores, streams and sports coverage.",
    category: "Sports",
    tags: ["football", "soccer", "live", "scores", "streaming"],
  },

  // Movies & Watch
  {
    name: "MovieBox",
    url: "https://moviebox.co",
    description: "Movie and TV streaming / download platform.",
    category: "Movies & Watch",
    tags: ["movies", "streaming", "tv"],
  },
  {
    name: "VideoDownloader.site",
    url: "https://videodownloader.site",
    description: "Direct movie and video search / download companion.",
    category: "Movies & Watch",
    tags: ["movies", "download", "search", "video"],
  },
  {
    name: "TBCPL",
    url: "https://tbcpl.lol/",
    description: "The Best Couch Potato List — curated streaming sites for movies, TV, anime, manga, live TV & more.",
    category: "Movies & Watch",
    tags: ["streaming", "movies", "tv", "anime", "manga", "curated"],
  },
  {
    name: "HollyMovieHD",
    url: "https://hollymoviehd.cc/",
    description: "Free HD movies, TV shows, dramas, and anime with English subtitles.",
    category: "Movies & Watch",
    tags: ["movies", "streaming", "tv", "anime", "drama", "hd"],
  },
  {
    name: "MyAnimeList",
    url: "https://myanimelist.net/",
    description: "Anime and manga database, ratings, reviews, and tracking.",
    category: "Movies & Watch",
    tags: ["anime", "manga", "database", "ratings", "tracking"],
  },
  {
    name: "NovaShow",
    url: "https://novashow.live/",
    description: "Free streaming of movies and TV shows — fast, no sign-up required.",
    category: "Movies & Watch",
    tags: ["movies", "streaming", "tv", "free", "hd"],
  },
  {
    name: "BingeBang",
    url: "https://bingebang.sx/",
    description: "Free movies and TV shows in HD and 4K — no account needed, multiple servers.",
    category: "Movies & Watch",
    tags: ["movies", "streaming", "tv", "hd", "4k", "free"],
  },

  // Torrents
  {
    name: "YTS",
    url: "https://yts.gg",
    description: "Torrent site focused on high-quality movie downloads.",
    category: "Torrents",
    tags: ["movies", "torrents", "download"],
  },
  {
    name: "YTS — Browse Movies",
    url: "https://yts.gg/browse-movies",
    description: "Direct browse page for searching and filtering YTS movie torrents.",
    category: "Torrents",
    tags: ["movies", "torrents", "search", "browse"],
  },
  {
    name: "Pirate Bay",
    url: "https://thepiratebay.org",
    description: "Classic torrent search engine.",
    category: "Torrents",
    tags: ["torrents", "piracy", "search"],
  },
  {
    name: "Pirates Bay",
    url: "https://www.pirateproxy-bay.com",
    description: "Proxy access to The Pirate Bay.",
    category: "Torrents",
    tags: ["proxy", "torrents", "piratebay"],
  },

  // Music Download
  {
    name: "Spotidown",
    url: "https://spotidown.cc",
    description: "Download Spotify tracks and playlists as MP3.",
    category: "Music Download",
    tags: ["spotify", "download", "mp3"],
  },
  {
    name: "Tubidy",
    url: "https://tubidy.cc",
    description: "Search and download music and videos as MP3/MP4.",
    category: "Music Download",
    tags: ["mp3", "download", "videos"],
  },
  {
    name: "MP3Juice",
    url: "https://v6.mp3juice.za.com",
    description: "Free online MP3 search and download tool.",
    category: "Music Download",
    tags: ["mp3", "download", "search"],
  },

  // Playlist Transfer
  {
    name: "TuneMyMusic",
    url: "https://www.tunemymusic.com",
    description: "Transfer playlists between music services.",
    category: "Playlist Transfer",
    tags: ["playlist", "transfer", "spotify"],
  },
  {
    name: "Soundiiz",
    url: "https://soundiiz.com",
    description: "Transfer and manage playlists across music platforms.",
    category: "Playlist Transfer",
    tags: ["playlist", "transfer", "management"],
  },

  // Video Downloaders
  {
    name: "VidsSave",
    url: "https://vidssave.com",
    description: "Online video downloader for multiple platforms.",
    category: "Video Downloaders",
    tags: ["youtube", "download", "video"],
  },
  {
    name: "YT5s",
    url: "https://yt5s.in",
    description: "Free YouTube video and audio downloader.",
    category: "Video Downloaders",
    tags: ["youtube", "download", "video"],
  },
  {
    name: "SaveFrom",
    url: "https://savefrom.net",
    description: "Download videos from YouTube and other sites.",
    category: "Video Downloaders",
    tags: ["youtube", "download", "video"],
  },
  {
    name: "Cobalt",
    url: "https://cobalt.tools",
    description: "Clean, open-source media downloader — paste a link, save video or audio.",
    category: "Video Downloaders",
    tags: ["download", "video", "audio", "privacy"],
  },
  {
    name: "Save Free",
    url: "https://www.save-free.com/",
    description: "Free Instagram downloader for photos, videos, stories, reels, and profile pictures — no login required.",
    category: "Video Downloaders",
    tags: ["instagram", "download", "reels", "stories", "photos"],
  },

  // Dev & Tech
  {
    name: "Supabase",
    url: "https://supabase.com",
    description: "Open-source Firebase alternative with Postgres database.",
    category: "Dev & Tech",
    tags: ["backend", "database", "postgres"],
  },
  {
    name: "OneCompiler",
    url: "https://onecompiler.com",
    description: "Free online compiler and IDE for 70+ programming languages.",
    category: "Dev & Tech",
    tags: ["compiler", "ide", "code", "programming"],
  },

  // Shopping
  {
    name: "Beats by Dre",
    url: "https://www.beatsbydre.com",
    description: "Premium headphones, earbuds and speakers.",
    category: "Shopping",
    tags: ["headphones", "audio", "apple"],
  },
  {
    name: "Powerade",
    url: "https://www.powerade.com",
    description: "Sports drink brand by Coca-Cola.",
    category: "Shopping",
    tags: ["drinks", "sports", "hydration"],
  },
  {
    name: "CeraVe",
    url: "https://www.cerave.com/",
    description: "Dermatologist-developed skincare with ceramides for healthy skin barrier.",
    category: "Shopping",
    tags: ["skincare", "moisturizer", "dermatology", "ceramide"],
  },
  {
    name: "KiKUU",
    url: "https://www.kikuu.co.tz/",
    description: "African online shopping mall — electronics, fashion, phones, and more for Tanzania and beyond.",
    category: "Shopping",
    tags: ["ecommerce", "africa", "tanzania", "fashion", "electronics"],
  },
  {
    name: "Alibaba",
    url: "https://www.alibaba.com/",
    description: "Global wholesale marketplace connecting buyers with manufacturers and suppliers.",
    category: "Shopping",
    tags: ["wholesale", "b2b", "marketplace", "suppliers", "manufacturing"],
  },
  {
    name: "Ahaverse Shop",
    url: "https://shop.ahaverse.com/",
    description: "Official Scissor Seven merchandise store — hoodies, figures, blind boxes, and more.",
    category: "Shopping",
    tags: ["merchandise", "anime", "scissor seven", "figures", "hoodies"],
  },
  {
    name: "ThermoFlask",
    url: "https://thermoflask.com/",
    description: "Insulated water bottles, tumblers, and food jars that keep drinks hot or cold.",
    category: "Shopping",
    tags: ["bottles", "insulated", "hydration", "tumblers", "food jars"],
  },
  {
    name: "CozyCo",
    url: "https://cozycorobe.com",
    description: "Sherpa-lined heated robes and wearable blankets with multiple heat levels for everyday warmth.",
    category: "Shopping",
    tags: ["heated robe", "blanket", "sherpa", "winter", "comfort"],
  },
  {
    name: "Bedsure",
    url: "https://bedsure.com",
    description: "Affordable cozy bedding — blankets, sheets, comforters, and heated throws for home comfort.",
    category: "Shopping",
    tags: ["bedding", "blankets", "sheets", "comforters", "home"],
  },
  {
    name: "Balun",
    url: "https://balun.com/",
    description: "IShowSpeed's footwear brand — SPD-01 clogs and Heritage slides for everyday play.",
    category: "Shopping",
    tags: ["shoes", "footwear", "sneakers", "clogs", "ishowspeed"],
  },

  // Fashion
  {
    name: "American Eagle",
    url: "https://www.ae.com",
    description: "Casual clothing and accessories brand.",
    category: "Fashion",
    tags: ["fashion", "clothing", "jeans"],
  },
  {
    name: "Mimoa",
    url: "https://mimoa.com",
    description: "Activewear and lifestyle brand by Georgina Rodríguez.",
    category: "Fashion",
    tags: ["activewear", "fashion", "women"],
  },
  {
    name: "Suvene",
    url: "https://suvene.de",
    description: "German streetwear brand focused on clean modern designs.",
    category: "Fashion",
    tags: ["streetwear", "hoodies", "joggers"],
  },
  {
    name: "FC Barcelona Store",
    url: "https://store.fcbarcelona.com",
    description: "Official FC Barcelona merchandise and kits.",
    category: "Fashion",
    tags: ["football", "merchandise", "barca"],
  },

  // Money
  {
    name: "Loggy3",
    url: "https://loggy3.com/",
    description: "Desktop app that pays you for recording how you use your computer — helps train AI models.",
    category: "Money",
    tags: ["earn", "recording", "ai training", "screen", "desktop"],
  },

  // Fun
  {
    name: "Now I Know",
    url: "https://nowiknow.com",
    description: "Daily newsletter with one surprising true fact and the story behind it.",
    category: "Fun",
    tags: ["newsletter", "trivia", "facts"],
  },
  {
    name: "Fliqlo",
    url: "https://fliqlo.com/",
    description: "Classic flip clock screensaver for macOS and Windows.",
    category: "Fun",
    tags: ["screensaver", "clock", "mac", "windows"],
  },

  // Chrome Extensions
  {
    name: "uBlock Origin Lite",
    url: "https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh",
    description: "Efficient Manifest V3 content blocker — ads, trackers, and more. From the maker of uBlock Origin.",
    category: "Chrome Extensions",
    tags: ["adblock", "privacy", "chrome", "blocker"],
  },
  {
    name: "Ambient light for YouTube",
    url: "https://chromewebstore.google.com/detail/ambient-light-for-youtube/paponcgjfojgemddooebbgniglhkajkj",
    description: "Surround YouTube videos with ambient light that matches the picture — no extra hardware.",
    category: "Chrome Extensions",
    tags: ["youtube", "ambient", "ambilight", "chrome"],
  },
  {
    name: "MediaPlayer - Video and Audio Player",
    url: "https://chromewebstore.google.com/detail/mediaplayer-video-and-audio-player/mgmhnaapafpejpkhdhijgkljhpcpecpj",
    description: "VLC-like media player in Chrome — local files, HLS, speed control, playlists, and volume boost.",
    category: "Chrome Extensions",
    tags: ["media", "player", "video", "audio", "chrome"],
  },
];
