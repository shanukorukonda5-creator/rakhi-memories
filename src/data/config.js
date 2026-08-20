/**
 * RAKSHA BANDHAN GIFT WEBSITE CONFIGURATION
 * 
 * Edit this file to customize names, photos, videos, memories, inside jokes, 
 * personal letters, and music for your sister!
 */

export const CONFIG = {
  // 1. PERSONAL INFORMATION
  sisterName: "Sravya", // Sister's name
  brotherName: "Shanmukh", // Brother's name
  year: "2026",

  // 2. OPENING SCREEN INTRO
  intro: {
    title: "For the Most Special Sister ❤️",
    subtitles: [
      "This isn't just a website...",
      "It's a collection of everything we've shared."
    ],
    buttonText: "Enter Our Story →",
    skipText: "Skip Intro"
  },

  // 3. HERO SECTION & SLIDESHOW
  hero: {
    title: "To My Beautiful Sister Sravya ❤️",
    subtitle: "From childhood fights to unforgettable memories, you've always been a special part of my life.",
    // Hero Full-Width Slideshow images
    slideshow: [
      { src: "/assets/transformation.png", title: "Transformation" },
      { src: "/assets/forever_bond_wedding.png", title: "Forever Bond" },
      { src: "/assets/childhood_photo.png", title: "Childhood Days" },
      { src: "/assets/sibling_madness.png", title: "Sibling Madness 🤪" },
      { src: "/assets/growing_up.png", title: "Growing Up Together" },
      { src: "/assets/festive_milestones.png", title: "Festive Celebrations ✨" },
      { src: "/assets/atv_crazy_moments.png", title: "Quad Bike Adventure 🚜" },
      { src: "/assets/beach_memories.png", title: "Beach Memories" },
      { src: "/assets/rakhi_celebration.png", title: "Rakhi Memories" }
    ],
    scrollCue: "Scroll down… our story begins here ↓"
  },

  // 4. OUR STORY TIMELINE (5 Chapters)
  storyTimeline: [
    {
      chapter: "Chapter 01",
      title: "When We Were Kids",
      period: "The Early Years 🧸",
      shortDesc: "Those little fights, silly games and countless memories that I will never forget.",
      fullStory: "Remember how we used to build pillow forts, create silly secret codes, and fight over the smallest toys? Every summer vacation felt like an endless adventure where we were partners in crime.",
      image: "/assets/childhood_photo.png",
      tag: "Childhood"
    },
    {
      chapter: "Chapter 02",
      title: "Growing Up Together",
      period: "School & Teenage Years 📚",
      shortDesc: "Navigating homework, secret crush confessions, and sharing our biggest dreams.",
      fullStory: "As we grew up, we became each other's confidants. Covering up for each other when we stayed out late, sharing late-night snacks, and comforting each other during tough exam days.",
      image: "/assets/growing_up.png",
      tag: "Growing Up"
    },
    {
      chapter: "Chapter 03",
      title: "The Crazy Moments",
      period: "Unfiltered Chaos & Adventures 🚜💨",
      shortDesc: "Riding quad bikes on the beach, wild adventures, and laughing until our stomachs hurt.",
      fullStory: "If anyone ever saw us when we were at our craziest, they'd know we live life to the fullest! Riding ATV quad bikes across the sandy beach, spontaneous road trips, and turning every outing into an unforgettable thrilling adventure.",
      image: "/assets/atv_crazy_moments.png",
      tag: "Wild Adventures"
    },
    {
      chapter: "Chapter 04",
      title: "The Memories We Made",
      period: "Milestones & Festivals 🎉",
      shortDesc: "Diwali nights, birthday surprises, family trips, and precious celebrations.",
      fullStory: "Every family occasion became 10x more fun because you were there. Wearing traditional outfits, snapping hundreds of awkward photos, and eating all the sweets before anyone else.",
      image: "/assets/festive_milestones.png",
      tag: "Celebrations"
    },
    {
      chapter: "Chapter 05",
      title: "Still Together ❤️",
      period: "Present & Forever 🌟",
      shortDesc: "No matter how busy life gets, our bond remains unbreakable.",
      fullStory: "Life moves fast, and we may be in different places or working hard on our careers, but one phone call brings back all the warmth. You will always be my safe place.",
      image: "/assets/forever_bond_wedding.png",
      tag: "Forever"
    }
  ],

  // 5. CHILDHOOD MEMORIES GALLERY (Masonry Layout)
  childhoodMemories: [
    {
      id: 1,
      src: "/assets/childhood_photo.png",
      title: "Look how tiny we were 😂",
      caption: "Back when our biggest problem was who gets the remote.",
      date: "Circa 2008",
      description: "Look at those oversized clothes and goofy smiles! We thought we were the coolest kids on the block."
    },
    {
      id: 2,
      src: "/assets/sibling_madness.png",
      title: "The beginning of all our madness 🤪",
      caption: "Posing like civilized angels for the camera before starting our daily banter!",
      date: "Festive Moments 🌟",
      description: "Classic sibling energy! Dressed up for family functions, posing calmly for the camera, and secretly planning our next prank or joke right after."
    },
    {
      id: 3,
      src: "/assets/forever_bond_wedding.png",
      title: "Vadhinamma's Marriage ✨",
      caption: "Dressed up for Vadhinamma's grand wedding celebrations!",
      date: "Wedding Celebrations 🌸",
      description: "Dressed in our finest traditional attire for Vadhinamma's wedding! Snapping photos, celebrating together, and creating memories we will cherish forever."
    },
    {
      id: 4,
      src: "/assets/rakhi_celebration.png",
      title: "Rakhi Memories 🪢",
      caption: "The annual contract of protection and lifelong teasing.",
      date: "Raksha Bandhan 2018",
      description: "Tying the sacred thread, demanding expensive gifts, and promising to always stand by each other."
    }
  ],

  // 6. MEMORY CARDS (Categorized Highlights)
  memoryCards: [
    {
      category: "Best Memory 🥹",
      title: "Our Sweet Childhood Days 🧸",
      story: "Back when our biggest worries were who got the extra sweet, playing silly childhood games, and laughing together all day. Those innocent days growing up with you will always be my favorite memories.",
      image: "/assets/childhood_photo.png"
    },
    {
      category: "Most Beautiful Memory ❤️",
      title: "Standing By Each Other",
      story: "You know every decision I take in life and always help me make the right choices. Having you guide me through life's biggest milestones is something I will forever be grateful for.",
      image: "/assets/forever_bond_wedding.png"
    },
    {
      category: "The Moment I'll Never Forget 🫶",
      title: "Seeing You Succeed",
      story: "The proud moment you achieved your career goal at HCLTech. I had happy tears watching you shine like the star you are.",
      image: "/assets/sravya_hcl_success.png"
    }
  ],

  // 7. OUR FUNNY MOMENTS (Inside Jokes)
  funnyMoments: {
    title: "Things Only We Understand 😂",
    subtitle: "A collection of our weirdest habits, inside jokes, and daily banter.",
    jokes: [
      {
        question: "Who started the fight?",
        answer: "Definitely not me. 😌 (It was 100% Sravya!)",
        icon: "🥊"
      },
      {
        question: "Remember when we fought over absolutely nothing?",
        answer: "Literally over who looked at who first for 3 seconds!",
        icon: "👁️"
      },
      {
        question: "Who is mom's secret favorite?",
        answer: "Sravya claims it's her, but Shanmukh knows the truth! 😉",
        icon: "👑"
      },
      {
        question: "The Unwritten Sibling Rule:",
        answer: "'If I touch your food, it's sharing. If you touch my food, it's war!'",
        icon: "🍕"
      }
    ]
  },

  // 8. THINGS I NEVER SAY (Emotional Reveal)
  thingsINeverSay: [
    "You may annoy me more than anyone else...",
    "But you're also one of the people I care about the most.",
    "We may fight.",
    "We may argue.",
    "But no matter how much we grow up...",
    "You'll always be my lovely sister Sravya ❤️"
  ],

  // 9. RAKSHA BANDHAN SPECIAL SECTION
  rakshaBandhan: {
    title: "Happy Raksha Bandhan, Sravya! 🪢❤️",
    quoteLine1: "A thread may look simple…",
    quoteLine2: "but it carries a lifetime of memories, fights, laughter and love.",
    mainGreeting: "Happy Raksha Bandhan to the best sister ever ❤️",
    buttonText: "Tie the Rakhi 🪢",
    revealedMessage: "No matter where life takes us, I'll always be there for you. Happy Raksha Bandhan! 🪢❤️",
    rakhiImage: "/assets/rakhi_celebration.png"
  },

  // 10. MEMORY VAULT (Filterable Media)
  memoryVault: [
    {
      id: "v1",
      type: "image",
      src: "/assets/childhood_photo.png",
      title: "Little Explorers",
      category: "Childhood",
      date: "2010"
    },
    {
      id: "v2",
      type: "image",
      src: "/assets/sibling_madness.png",
      title: "Sibling Madness 🤪",
      category: "Funny",
      date: "Fun Times"
    },
    {
      id: "v4",
      type: "image",
      src: "/assets/rakhi_celebration.png",
      title: "Rakhi Festival",
      category: "Celebrations",
      date: "2023"
    },
    {
      id: "v5",
      type: "image",
      src: "/assets/forever_bond_wedding.png",
      title: "Vadhinamma's Wedding Memories 🌸",
      category: "Celebrations",
      date: "Wedding"
    },
    {
      id: "v6",
      type: "image",
      src: "/assets/beach_memories.png",
      title: "Beach Days & Peace Signs ✌️🌊",
      category: "Recent",
      date: "2026"
    },
    {
      id: "v7",
      type: "image",
      src: "/assets/growing_up.png",
      title: "Growing Up Side by Side 💛",
      category: "Family",
      date: "Teenage Years"
    },
    {
      id: "v8",
      type: "image",
      src: "/assets/sravya_hcl_success.png",
      title: "HCLTech Success & Career Milestone 🎓💼",
      category: "Celebrations",
      date: "Career Milestone"
    },
    {
      id: "v9",
      type: "image",
      src: "/assets/atv_crazy_moments.png",
      title: "ATV Quad Bike Beach Adventure 🚜💨",
      category: "Funny",
      date: "2026"
    },
    {
      id: "v10",
      type: "image",
      src: "/assets/transformation.png",
      title: "Transformation - Sravya Then & Now 💖",
      category: "Family",
      date: "Special Portrait"
    },
    {
      id: "v11",
      type: "image",
      src: "/assets/festive_milestones.png",
      title: "Festive Celebrations & Milestones ✨🎉",
      category: "Celebrations",
      date: "Family Celebration"
    }
  ],

  // 11. BACKGROUND MUSIC
  music: {
    title: "Phoolon Ka Taron Ka / Cinematic Soundtrack 🎵",
    src: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=sweet-piano-113118.mp3"
  },

  // 12. LETTER TO MY SISTER
  letter: {
    title: "A Letter For You 💌",
    salutation: "Dear Sravya,",
    paragraphs: [
      "I know I don't say this often enough, but having you as my sister is one of the greatest blessings of my life. From sharing toys to sharing life advice, we've walked through so many chapters together.",
      "Thank you for being my protector, my secret keeper, my partner in crime, and my biggest cheerleader. Even when we disagree or get caught up in our daily busy routines, you are always in my thoughts and prayers.",
      "I promise to always listen when you need to talk, to stand up for you whenever you need support, and to forever celebrate your wins. Never forget how special, strong, and amazing you truly are.",
      "Wish you endless happiness, good health, and success in everything you do."
    ],
    closing: "Always your brother,",
    signature: "Shanmukh ❤️"
  },

  // 13. MEMORY COUNTERS
  stats: [
    { label: "Memories", value: "∞" },
    { label: "Laughs", value: "1000+" },
    { label: "Fights", value: "∞" },
    { label: "Beautiful Sister ❤️", value: "1" }
  ],

  // 14. SURPRISE MODAL & GIFT
  surprise: {
    buttonText: "One Last Surprise 🎁",
    messages: [
      "No matter how old we get…",
      "No matter how far life takes us…",
      "You'll always be my sister Sravya.",
      "And I'll always have your back. ❤️"
    ],
    finalGreeting: "Happy Raksha Bandhan! 🪢❤️",
    gift: {
      title: "A Special Gift For You Sravya! 🎧🎁",
      image: "/assets/earbuds_gift.png",
      subtitle: "Happy Raksha Bandhan Present!",
      description: "Enjoy your favorite music with your new Earbuds! Special Raksha Bandhan gift from Shanmukh to Sravya! ❤️"
    }
  },

  // 15. FINAL PHOTO & CLOSING
  finalPhoto: {
    image: "/assets/forever_bond_wedding.png",
    line1: "Our story isn't over…",
    line2: "There are still thousands of memories waiting to be made.",
    tagline: "To many more adventures together ❤️"
  },

  // 16. FOOTER
  footer: {
    text: "Made with ❤️ for Sravya",
    subtext: "Raksha Bandhan 2026"
  }
};
