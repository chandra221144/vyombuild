export type Lang = "en" | "hi";

export type Category =
  | "product"
  | "ugc"
  | "tiktok"
  | "cinema"
  | "drama"
  | "tour"
  | "beauty";

export type Project = {
  id: string;
  title: string;
  year: string;
  category: Category;
  model: string;
  format: string;
  duration: string;
  video: string;
  poster: string;
  orientation: "portrait" | "landscape";
  featured?: boolean;
  heavy?: boolean;
  blurb: { en: string; hi: string };
};

const crop = (url: string) =>
  url.includes("?") ? url : `${url}?auto=compress&cs=tinysrgb&fit=crop&h=900&w=520`;

export const projects: Project[] = [
  {
    id: "ame-kaze",
    title: "Product motion",
    year: "2026",
    category: "product",
    model: "Motion Studio",
    format: "9:16",
    duration: "10s",
    orientation: "portrait",
    video: "/assets/aistudio/68a696dc-2c2e-43b1-b285-511c8783db1f_82019f18.mp4",
    poster: "/assets/aistudio/ame_kaze_poster.jpg",
    blurb: {
      en: "Macro botanical motion — cold-brewed green tea ripples, dew drops, and crisp studio bottle reveal.",
      hi: "मैक्रो बॉटैनिकल मोशन — कोल्ड-ब्रू ग्रीन टी की लहरें, ओस की बूँदें और साफ़ स्टूडियो बॉटल रिवील।",
    },
  },
  {
    id: "linea",
    title: "LINEA NOIR",
    year: "2026",
    category: "cinema",
    model: "Kling 3.0",
    format: "9:16",
    duration: "7s",
    orientation: "portrait",
    heavy: true,
    video: "https://videos.pexels.com/video-files/15526546/15526546-hd_1080_1920_30fps.mp4",
    poster: crop("https://images.pexels.com/videos/15526546/pexels-photo-15526546.jpeg"),
    blurb: {
      en: "A locked fashion walk. Wind, fabric, and one clean end frame for the poster.",
      hi: "एक लॉक फैशन वॉक। हवा, कपड़ा, और पोस्टर के लिए एक साफ़ आखिरी फ्रेम।",
    },
  },
  {
    id: "walk-through",
    title: "Walk through",
    year: "2026",
    category: "tour",
    model: "Cinema Studio 4.0",
    format: "16:9",
    duration: "1m 07s",
    orientation: "landscape",
    featured: true,
    heavy: true,
    video: "/assets/aistudio/Walkthrough_f98039e1.mp4",
    poster: "/assets/aistudio/walkthrough_poster.jpg",
    blurb: {
      en: "Continuous interior architectural tour — concrete ceilings, warm oak joinery, and natural daylight flow.",
      hi: "संपूर्ण इंटीरियर आर्किटेक्चर वॉकथ्रू — कंक्रीट सीलिंग, वार्म ओक वुडवर्क और नेचुरल डेलाइट फ्लो।",
    },
  },
  {
    id: "flash-tour",
    title: "Flash Tour",
    year: "2026",
    category: "tour",
    model: "Cinema Studio 4.0",
    format: "16:9",
    duration: "18s",
    orientation: "landscape",
    featured: true,
    heavy: true,
    video: "/assets/aistudio/tour_9959bc04.mp4",
    poster: "/assets/aistudio/flash_tour_poster.jpg",
    blurb: {
      en: "Fast-paced architectural sweep through mid-century terracotta arches, sunken lounges, and warm oak rooms.",
      hi: "मिड-सेंचुरी टेराकोटा आर्च, लिविंग लाउंज और वार्म ओक कमरों का तेज़ आर्किटेक्चरल फ़्लैश टूर।",
    },
  },
  {
    id: "mare",
    title: "MARE",
    year: "2026",
    category: "product",
    model: "Seedance 2.5",
    format: "9:16",
    duration: "12s",
    orientation: "portrait",
    heavy: true,
    video: "https://videos.pexels.com/video-files/30943121/13230731_1080_1920_30fps.mp4",
    poster: crop("https://images.pexels.com/videos/30943121/pexels-photo-30943121.jpeg"),
    blurb: {
      en: "Fragrance as an object with weight. Rope, glass, and a held hero shot.",
      hi: "खुशबू को वजन वाला ऑब्जेक्ट बनाया। रस्सी, काँच, और एक रुका हुआ हीरो शॉट।",
    },
  },
  {
    id: "aurum-watch",
    title: "Product motion",
    year: "2026",
    category: "product",
    model: "Motion Studio",
    format: "9:16",
    duration: "15s",
    orientation: "portrait",
    video: "/assets/aistudio/aef59e19-f388-4dcc-b55a-e43a5c48c835_c0177c08.mp4",
    poster: "/assets/aistudio/aurum_watch_poster.jpg",
    blurb: {
      en: "Exploded mechanical timepiece — precision gears, sapphire crystal, and sleek 3D product reveal.",
      hi: "एक्सप्लोडेड मैकेनिकल घड़ी — प्रिसिज़न गियर्स, सैफ़ायर क्रिस्टल और स्लीक 3D प्रोडक्ट रिवील।",
    },
  },
  {
    id: "ugc-video",
    title: "UGC video",
    year: "2026",
    category: "ugc",
    model: "UGC Studio",
    format: "9:16",
    duration: "11s",
    orientation: "portrait",
    video: "/assets/aistudio/5d920c0b-523d-443f-b122-a09de57d66f7-7421d168255a357a_7421d168.mp4",
    poster: "/assets/aistudio/ugc_video_poster.jpg",
    blurb: {
      en: "Direct-to-camera Pastel Puffs taste test with crisp product close-ups and bright studio energy.",
      hi: "डायरेक्ट-टू-कैमरा पेस्टल पफ्स टेस्ट वीडियो — साफ़ प्रोडक्ट क्लोज़-अप और फ्रेश स्टूडियो एनर्जी।",
    },
  },
  {
    id: "cinematic-story",
    title: "Cinematic story",
    year: "2026",
    category: "cinema",
    model: "Cinema Studio 4.0",
    format: "9:16",
    duration: "8s",
    orientation: "portrait",
    video: "/assets/aistudio/cinematic_story_fc9f978c.mp4",
    poster: "/assets/aistudio/cinematic_story_poster.jpg",
    blurb: {
      en: "Tense silent exchange across a For Sale lawn — framed over the shoulder with natural desert light.",
      hi: "फॉर सेल लॉन के बाहर तनावभरी खामोश नज़रें — नेचुरल डेज़र्ट लाइट में ओवर-द-शोल्डर फ्रेमिंग।",
    },
  },
  {
    id: "micro-drama",
    title: "Micro drama",
    year: "2026",
    category: "drama",
    model: "Cinema Studio 4.0",
    format: "9:16",
    duration: "4m 15s",
    orientation: "portrait",
    video: "/assets/aistudio/MICRO_DRAMA_bb03d17d.mp4",
    poster: "/assets/aistudio/micro_drama_poster.jpg",
    blurb: {
      en: "Vertical Western micro drama — family rivalry, a ranch inheritance challenge, and a twelve-mile trek.",
      hi: "वर्टिकल वेस्टर्न माइक्रो ड्रामा — पारिवारिक टकराव, रैंच की शर्त और बारह मील का सफ़र।",
    },
  },
  {
    id: "ugc-unboxing",
    title: "UGC video",
    year: "2026",
    category: "ugc",
    model: "UGC Studio",
    format: "9:16",
    duration: "15s",
    orientation: "portrait",
    video: "/assets/aistudio/UGC__74d89c05.mp4",
    poster: "/assets/aistudio/ugc_jewelry_poster.jpg",
    blurb: {
      en: "Tactile jewelry unboxing on silk — crisp ASMR reveal from heart clasp to pendant close-up.",
      hi: "सिल्क पर टैक्टाइल ज्वेलरी अनबॉक्सिंग — हार्ट क्लैस्प से पेंडेंट क्लोज़-अप तक।",
    },
  },
  {
    id: "product-motion",
    title: "Product motion",
    year: "2026",
    category: "product",
    model: "Motion Studio",
    format: "9:16",
    duration: "15s",
    orientation: "portrait",
    video: "/assets/aistudio/Product_motion_4fd31fea.mp4",
    poster: "/assets/aistudio/product_motion_poster.jpg",
    blurb: {
      en: "High-impact spice and sauce motion spot — kinetic typography, pour physics, and smoke-lit hero bottle.",
      hi: "तेज़ स्पाइस और सॉस मोशन स्पॉट — काइनेटिक टाइपोग्राफी, पोर फ़िज़िक्स और स्मोक-लिट हीरो बॉटल।",
    },
  },
  {
    id: "rain",
    title: "RAIN DISTRICT",
    year: "2026",
    category: "cinema",
    model: "Higgsfield DOP",
    format: "9:16",
    duration: "16s",
    orientation: "portrait",
    heavy: true,
    video: "https://videos.pexels.com/video-files/15961928/15961928-hd_1080_1920_50fps.mp4",
    poster: crop("https://images.pexels.com/videos/15961928/pexels-photo-15961928.jpeg"),
    blurb: {
      en: "Wet street, neon practicals, a city that feels walked, not rendered.",
      hi: "गीली सड़क, नियॉन प्रैक्टिकल्स, चला हुआ शहर — रेंडर किया हुआ नहीं।",
    },
  },
  {
    id: "rosso",
    title: "ROSSO",
    year: "2026",
    category: "cinema",
    model: "Veo 3.1",
    format: "16:9",
    duration: "10s",
    orientation: "landscape",
    heavy: true,
    video: "https://videos.pexels.com/video-files/29498799/12698128_4070_2160_24fps.mp4",
    poster: "https://images.pexels.com/videos/29498799/ferrari-f50-1995-tail-lights-29498799.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=640&w=1200",
    blurb: {
      en: "Tail lamps, low sun, a car film that feels financed — not filtered.",
      hi: "टेल लैंप, नीचा सूरज, ऐसी कार फिल्म जो फ़िल्टर नहीं, बजट लगती है।",
    },
  },
  {
    id: "gutsy",
    title: "TikTok",
    year: "2026",
    category: "tiktok",
    model: "UGC Studio",
    format: "9:16",
    duration: "15s",
    orientation: "portrait",
    video: "/assets/aistudio/Tiktok_a94d6383.mp4",
    poster: "/assets/aistudio/Tiktok_a94d6383_poster.jpg",
    blurb: {
      en: "Natural UGC taste test — fast product hook, warm daylight, and playful two-person reaction.",
      hi: "नेचुरल UGC टेस्ट रील — तेज़ प्रोडक्ट हुक, गुनगुनी धूप और मज़ेदार रिएक्शन।",
    },
  },
  {
    id: "cliff",
    title: "CLIFF HOUR",
    year: "2026",
    category: "cinema",
    model: "Cinema Studio 4.0",
    format: "16:9",
    duration: "19s",
    orientation: "landscape",
    heavy: true,
    video: "https://videos.pexels.com/video-files/8358754/8358754-hd_1920_1080_25fps.mp4",
    poster: "https://images.pexels.com/videos/8358754/pexels-photo-8358754.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=640&w=1200",
    blurb: {
      en: "Coast, held wide. Travel that sells the feeling of arriving.",
      hi: "तट, चौड़ा और रुका हुआ। यात्रा जो पहुँचने का एहसास बेचती है।",
    },
  },
  {
    id: "house",
    title: "GLASS HOUSE",
    year: "2026",
    category: "tour",
    model: "Cinema Studio 3.5",
    format: "9:16",
    duration: "7s",
    orientation: "portrait",
    heavy: true,
    video: "https://videos.pexels.com/video-files/39590040/16874485_2160_3840_30fps.mp4",
    poster: "https://images.pexels.com/videos/39590040/architecture-interior-luxury-home-modern-house-39590040.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=520",
    blurb: {
      en: "Sun on timber and glass. Architecture as a quiet luxury spot.",
      hi: "लकड़ी और काँच पर धूप। आर्किटेक्चर एक शांत लग्ज़री स्पॉट की तरह।",
    },
  },
];

export const avatars = [
  "https://images.pexels.com/photos/38197025/pexels-photo-38197025.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=160&w=160",
  "https://images.pexels.com/photos/36623225/pexels-photo-36623225.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=160&w=160",
  "https://images.pexels.com/photos/36439572/pexels-photo-36439572.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=160&w=160",
  "https://images.pexels.com/photos/9527896/pexels-photo-9527896.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=160&w=160",
];

export const toolTape = [
  "Higgsfield",
  "Cinema Studio",
  "Kling 3.0",
  "Seedance 2.5",
  "Veo 3.1",
  "DOP",
  "Marketing Studio",
  "Soul 2.0",
  "Wan",
  "Hailuo",
];

export type PromptCard = {
  id: string;
  model: string;
  lens: string;
  light: string;
  grade: string;
  title: { en: string; hi: string };
  note: { en: string; hi: string };
  text: string;
};

export const prompts: PromptCard[] = [
  {
    id: "master",
    model: "Any model",
    lens: "35mm",
    light: "Motivated only",
    grade: "Fine film",
    title: { en: "Master direction", hi: "मास्टर डायरेक्शन" },
    note: {
      en: "Start every category here. Fill the brackets. Do not add adjectives you cannot see.",
      hi: "हर कैटेगरी यहीं से शुरू करो। ब्रैकेट भरो। जो दिखे नहीं, वो विशेषण मत जोड़ो।",
    },
    text: `GLOBAL LOOK: cinematic photoreal, fine film grain, motivated light only, real skin texture, no plastic smoothing, no readable logos, no watermark, no subtitles.
SUBJECT: [one person or one product] doing [one clear action] in a single uninterrupted shot.
WORLD: [specific place], [time of day], [weather or air: haze, dust, rain, still].
CAMERA: Fine film body, spherical lens, [35mm or 50mm], [f/2.8 or f/4], [locked / slow push-in / gentle orbit]. No unmotivated shake.
LIGHT: one key from [left / back / window], soft or hard on purpose, practical lights only if they exist in the room.
GRADE: [teal-orange / warm tungsten / cool daylight / monochrome], restrained highlights, rich shadows.
DURATION: [6s / 10s / 15s]. ASPECT: [9:16 feed or 16:9 film].
END ON: a held frame that could be a poster.
NEGATIVE: extra fingers, warped anatomy, flickering face, cartoon skin, stock smile, floating text, logo gibberish, sudden camera whip.`,
  },
  {
    id: "fashion",
    model: "Kling 3.0",
    lens: "50mm f/2.8",
    light: "Open sky",
    grade: "Cool editorial",
    title: { en: "Fashion walk", hi: "फैशन वॉक" },
    note: {
      en: "Kling holds a body in motion. Keep the action to one walk and one turn.",
      hi: "Kling शरीर की चाल संभालता है। एक्शन एक वॉक और एक टर्न तक रखो।",
    },
    text: `GLOBAL LOOK: luxury fashion film, photoreal, fine grain, editorial not commercial-smile.
SUBJECT: one model in a tailored black look walking toward camera on wet stone, coat moving with a real breeze, one slow turn at the end, gaze past lens.
WORLD: empty city colonnade at blue hour, puddles, no crowd, no signage.
CAMERA: 50mm spherical, f/2.8, slow backward track matching the walk, then a gentle settle. No handheld shake.
LIGHT: open sky key from camera-left, cool rim from the street, no beauty-dish glow.
GRADE: desaturated steel blue and warm skin, soft highlights.
DURATION: 8s. ASPECT: 9:16.
END ON: the turn, held, coat still moving.
NEGATIVE: extra limbs, melted shoes, logo text, runway audience, plastic skin, speed ramp.`,
  },
  {
    id: "product",
    model: "Seedance 2.5",
    lens: "90mm macro",
    light: "Hard side key",
    grade: "Amber glass",
    title: { en: "Product hero", hi: "प्रोडक्ट हीरो" },
    note: {
      en: "Seedance likes references. One product, one surface, one move.",
      hi: "Seedance रेफ़रेंस पसंद करता है। एक प्रोडक्ट, एक सतह, एक मूव।",
    },
    text: `GLOBAL LOOK: high-end product commercial, photoreal glass and metal, no floating particles unless they are dust in a real shaft of light.
SUBJECT: a single perfume bottle on dark volcanic stone. A thin ribbon of mist passes once behind the glass. The bottle never morphs.
WORLD: studio night, black void, stone surface only.
CAMERA: 90mm macro, f/4, slow 15-degree orbit, then lock. Focus stays on the logo-free label area.
LIGHT: hard warm key from the right, cool edge from the left, reflection controlled, no rainbow flare.
GRADE: amber liquid, charcoal stone, silver highlights.
DURATION: 8s. ASPECT: 9:16.
END ON: a centered hero still.
NEGATIVE: text, brand names, extra bottles, melting glass, cartoon bokeh, hands entering late.`,
  },
  {
    id: "ugc",
    model: "Marketing Studio",
    lens: "Phone 26mm",
    light: "Window",
    grade: "Natural",
    title: { en: "UGC ad", hi: "UGC ऐड" },
    note: {
      en: "Make it feel held by a person, but direct the first line and the product entry.",
      hi: "लगे कि किसी ने हाथ से शूट किया है, पर पहली लाइन और प्रोडक्ट एंट्री डायरेक्ट करो।",
    },
    text: `GLOBAL LOOK: creator-style vertical ad, photoreal, slight natural handheld, not shaky, not beauty-filter skin.
SUBJECT: a person at a cafe table speaks one honest line to camera, then lifts the product into the lower third and holds it steady for the last 3 seconds. Eye contact, mid sentence energy, no big grin.
WORLD: real cafe window light, shallow background, cups and table texture visible.
CAMERA: phone 26mm, eye level, tiny drift only, locked for the product hold.
LIGHT: window key from the left, no ring light catch in the eyes.
GRADE: natural, slightly warm, true skin.
DURATION: 12s. ASPECT: 9:16.
AUDIO MOOD: room tone, no music swell.
NEGATIVE: captions baked in, logos, extra fingers on the product, jump cuts, studio backdrop.`,
  },
  {
    id: "auto",
    model: "Veo 3.1",
    lens: "Anamorphic 35mm",
    light: "Contre-jour",
    grade: "Teal & amber",
    title: { en: "Automotive", hi: "ऑटोमोबाइल" },
    note: {
      en: "Veo for the wide delivery. Keep the car physically consistent. One move only.",
      hi: "वाइड डिलीवरी के लिए Veo। कार फिजिकली एक जैसी रहे। सिर्फ़ एक मूव।",
    },
    text: `GLOBAL LOOK: cinematic car film, photoreal paint, anamorphic character, fine grain, no logo readable.
SUBJECT: a low red coupe creeps through frame, tail lamps on, wet asphalt throwing the light back. No driver hero shot. The car is the actor.
WORLD: empty coastal road at sunset, low sun behind cloud, sea glare in the distance.
CAMERA: anamorphic 35mm, f/4, low tracking shot beside the rear quarter, then a slow push into the tail lamp. No drone whip.
LIGHT: contre-jour, sun behind the car, road bounce filling the bumper.
GRADE: teal shadows, amber highlights, restrained.
DURATION: 8s. ASPECT: 16:9.
END ON: tail lamp reflection in wet road.
NEGATIVE: warped wheels, melted badge, extra headlights, crowd, text, cartoon motion blur.`,
  },
  {
    id: "beauty",
    model: "Kling 3.0",
    lens: "85mm f/2",
    light: "Soft north",
    grade: "Skin true",
    title: { en: "Beauty still-life", hi: "ब्यूटी" },
    note: {
      en: "If the face flickers, the film is dead. Shorter, slower, closer.",
      hi: "चेहरा फ्लिकर करे तो फिल्म मर गई। छोटा, धीमा, और करीब।",
    },
    text: `GLOBAL LOOK: beauty film, photoreal skin with pores, no airbrush, no glitter storm.
SUBJECT: a close portrait, the person turns two degrees toward window light and blinks once, naturally. A hand does not enter. No product until a second shot.
WORLD: quiet interior, grey wall, out of focus.
CAMERA: 85mm, f/2, locked tripod, microscopic push only.
LIGHT: large soft north window, no catchlight gimmick, shadow on the far cheek.
GRADE: true skin, cool background, gentle contrast.
DURATION: 6s. ASPECT: 9:16.
END ON: eyes open, still.
NEGATIVE: waxy skin, extra teeth, morphing earrings, beauty filter, text, sudden smile.`,
  },
  {
    id: "food",
    model: "Seedance 2.5",
    lens: "50mm macro",
    light: "Side window",
    grade: "Warm gloss",
    title: { en: "Food pour", hi: "फ़ूड" },
    note: {
      en: "Appetite is light on a surface. One pour. Then stop.",
      hi: "भूख सतह पर रोशनी है। एक बार डालो। फिर रुको।",
    },
    text: `GLOBAL LOOK: restaurant commercial, photoreal food, visible texture, no plastic sauce.
SUBJECT: a hand pours a dark glaze once across a plated dish. Steam is faint and real. The pour finishes. The hand leaves. The dish holds.
WORLD: dark wood pass, night service, background bokeh of a kitchen lamp.
CAMERA: 50mm macro, f/2.8, slight high angle, slow push into the gloss.
LIGHT: warm side window, hard enough to glint on the sauce, no overhead flat light.
GRADE: amber, deep brown, a little green in the herbs.
DURATION: 7s. ASPECT: 9:16.
END ON: the finished plate, still.
NEGATIVE: warped cutlery, unreadable menu text, extra fingers, cartoon steam, logo.`,
  },
  {
    id: "cinema",
    model: "Cinema Studio 4.0",
    lens: "40mm f/2.8",
    light: "Practical night",
    grade: "Noir color",
    title: { en: "Night scene", hi: "नाइट सीन" },
    note: {
      en: "Use the director panel: genre, lens, and move. Then keep the prompt physical.",
      hi: "डायरेक्टर पैनल इस्तेमाल करो: जॉनर, लेंस, मूव। प्रॉम्प्ट फिजिकल रखो।",
    },
    text: `GLOBAL LOOK: neo-noir short scene, photoreal, fine grain, anamorphic flares only from real lamps.
SUBJECT: one person waits under a flickering street practical, checks a watch, then looks up as a car passes offscreen. Rain on the coat. No dialogue face-acting.
WORLD: narrow night street, wet asphalt, one neon sign out of focus, no readable words.
CAMERA: 40mm, f/2.8, slow push-in, locked horizon.
LIGHT: practical sodium from above-left, cool neon bounce from the right, deep shadow.
GRADE: teal shadow, amber practical, high contrast, not crushed to black.
DURATION: 10s. ASPECT: 16:9.
END ON: the look up, rain still moving.
NEGATIVE: text, subtitles, extra people popping in, face morph, dry ground, daylight leak.`,
  },
];

const en = {
  metaTitle: "Cosmotbuil | Higgsfield Director",
  brand: "Cosmotbuil",
  role: "Higgsfield Director",
  city: "Mumbai",
  signature: "The film that lifts your brand will carry my signature.",
  nav: [
    { href: "#top", label: "Home" },
    { href: "#projects", label: "Work" },
    { href: "#process", label: "Process" },
    { href: "#why", label: "Why" },
  ],
  langName: "English",
  book: "Request a film",
  bookShort: "Book",
  work: "Work",
  heroTitle: "MAKE YOUR BRAND HAVE\nA FILM THAT ACTUALLY\nSELLS FOR YOU",
  heroSub: "From the first frame to the decision, I direct films that value your brand and bring clients.",
  heroNote: "Booking 2026 · reply within a day",
  zeroTitle: "FILMS\nFROM ZERO",
  zeroBody:
    "I don't use templates. I hate that. Every film is born from the essence of your brand, directed so it cannot be confused with anyone else.",
  signOff: "— Cosmotbuil",
  valueTag: "Think about this",
  valueTitle: "The perception of value\nis completely\ntied to the visual.",
  valueAccent: "tied to the visual.",
  valueSocial: "+40 brands directed",
  valueLead:
    "You can have a great product, a great offer, even the room to sell much more. But if your film doesn't build trust, doesn't value what you do, and doesn't make it obvious why someone should choose you — the scroll wins. And you know that.",
  valueMuted:
    "My job is to make the business look as good as it actually is, hold attention, and bring people to you ready to buy.",
  valueCta: "Request a quote",
  impactLines: ["A new film can", "make your brand", "sell much more"],
  impactLeft: "Your business gains more credibility from the first second of the film.",
  impactRight: "Directed for Reels, ads, sites, and launch films — one signature across every cut.",
  stats: [
    { value: 120, prefix: "+", suffix: "", label: "Films delivered" },
    { value: 18, prefix: "+", suffix: "", label: "Categories" },
    { value: 40, prefix: "+", suffix: "", label: "Brands directed" },
    { value: 100, prefix: "", suffix: "%", label: "Custom direction" },
  ],
  projectsTitleA: "See, in practice, some",
  projectsTitleB: "real films",
  projectsTitleC: "made recently:",
  projectsSub:
    "Every film is born from a strategy to value your brand, hold attention, and make the decision easy.",
  reelHint: "Auto-scrolling both ways · hover a row to pause · click any frame",
  rowRtl: "Right to left",
  rowLtr: "Left to right",
  all: "All",
  pause: "Pause",
  play: "Play",
  watch: "Watch",
  portfolio: "Direction",
  categories: {
    product: "Product motion",
    ugc: "UGC video",
    tiktok: "TikTok",
    cinema: "Cinematic story",
    drama: "Micro drama",
    tour: "Walkthrough",
    beauty: "Beauty",
  } as Record<Category, string>,
  processTitleA: "From first contact to delivery:",
  processTitleB: "Six steps.",
  steps: [
    { t: "Brief", d: "I send a short brief to understand the moment, the offer, and what the film has to solve." },
    { t: "Immersion", d: "References, product, voice, and the cut that already works in your category — gathered before a single generation." },
    { t: "Direction", d: "I write the prompt, lock model, lens, light, and grade, then generate with intent. Not a lottery." },
    { t: "First cut", d: "You see a first version. If it lands, we move. If not, I make the fine adjustments before finish." },
    { t: "Finish", d: "Grade, pace, cover frame, and the formats the feed and the site actually need." },
    { t: "Delivery", d: "Files delivered, reviewed, and ready to run — plus the prompt, so the look can be repeated." },
  ],
  whyTitleA: "Why you should",
  whyTitleB: "choose to work",
  whyTitleC: "with me?",
  why: [
    { t: "Directed, not rolled", d: "I don't smash generate and pray. Model, lens, light, and the end frame are chosen before the first credit is spent." },
    { t: "A film that is only yours", d: "It will not look like three hundred other feeds. Every detail is built for the perception your brand needs to pass." },
    { t: "Strategy before the frame", d: "I study the category, what stops your buyer, and cut the film so the decision feels easy." },
  ],
  whyCta: "Start a film",
  gateTitleA: "Your brand taking more space",
  gateTitleB: "and attracting more clients",
  gateSub: "The film is cut to live where the buyer already is — Reels, ads, the site, the launch.",
  gatePanelTitle: "Films that\nmove the\nbusiness",
  gatePanelSub: "From a 15-second Reel to a launch film graded for the feed and the homepage.",
  gates: [
    { t: "Watch the quieter competitor.", d: "If your film looks generated and theirs looks directed, the buyer doesn't compare prices. They compare trust." },
    { t: "Even the models recommend a look.", d: "Search and the new assistants surface brands that already look inevitable. A weak frame never gets named." },
    { t: "Perception is the price.", d: "A film that feels financed lets you charge what the work is worth. The visual is the offer." },
  ],
  promptKicker: "Direction notes",
  promptTitleA: "The prompts behind",
  promptTitleB: "the films.",
  promptSub: "English on purpose — the models read it cleaner. Copy, swap the brackets, generate.",
  copy: "Copy prompt",
  copied: "Copied",
  goalTitleA: "My goal is to increase",
  goalTitleB: "your results.",
  goalBody: "Every brand is chasing a different number. I find the frame that makes the spend return.",
  faqTitle: "Questions, answered",
  faqSub: "Still deciding? Write anyway —",
  faqLink: "request a film",
  faqs: [
    { q: "How fast is a film ready?", a: "A single Reel is often 3 to 7 days. A campaign set, with grade and cutdowns, lands between one and three weeks. Speed follows how fast references and product arrive." },
    { q: "How does payment work?", a: "UPI or bank transfer. Pay in full for a small discount, or 50% to begin and 50% on delivery. The quote is fixed before I generate." },
    { q: "Do you cover every category?", a: "Yes. Fashion, product, UGC, auto, beauty, food, space, sport, travel, and narrative. The model changes. The direction doesn't." },
    { q: "Do I need a finished script?", a: "No. If you have one, I use it. If you don't, I write the line, the shot, and the prompt so the film has a point." },
    { q: "What do I actually receive?", a: "Masters in 9:16 and 16:9 as agreed, a poster frame, cutdowns, and the prompt with model settings so the look can be extended." },
    { q: "What happens after delivery?", a: "Seven days of support and up to two rounds of adjustments, so the film matches the brief — not a new brief." },
  ],
  footerLine: "Films that put your brand in motion.",
  rights: "2026 © All rights reserved",
  footerNav: "Navigate",
  footerSections: "Sections",
  footerLegal: "Legal",
  legal: [
    { id: "terms", label: "Terms" },
    { id: "privacy", label: "Privacy" },
    { id: "cookies", label: "Cookies" },
  ],
  sections: [
    { href: "#vantagens", label: "Value" },
    { href: "#resultados", label: "Results" },
    { href: "#faq", label: "FAQ" },
  ],
  insta: "Instagram",
  handle: "@cosmot.build",
  top: "Back to top",
  close: "Close",
  bookTitle: "Request a film",
  bookLead: "Tell me the brand and the job. I reply with a fixed quote — no template deck.",
  fields: {
    name: "Your name",
    brand: "Brand",
    email: "Email",
    phone: "WhatsApp",
    category: "Category",
    format: "Format",
    note: "What should the film do?",
  },
  placeholders: {
    name: "Your name",
    brand: "The brand the film is for",
    email: "you@brand.com",
    phone: "+91",
    note: "Launch, offer, product, the feeling you need.",
  },
  formats: ["9:16 Reel", "16:9 Film", "Both, with cutdowns"],
  send: "Send the brief",
  sending: "Sending…",
  required: "Needed",
  emailBad: "That email looks off",
  successTitle: "Brief received.",
  successBody: "I'll read it and come back with scope, model, and a number. If it's a fit, we start on the first payment.",
  another: "Write another",
  copyBrief: "Copy brief",
  lightboxBook: "Book this direction",
  model: "Model",
  format: "Format",
  length: "Length",
  year: "Year",
  promptLabel: "Prompt",
  legalBodies: {
    terms:
      "A film begins when the quote is accepted and the first payment lands. Two rounds of adjustments are included. A new offer, new talent, or a new product is a new brief. Masters are delivered for the brand to run. The direction method stays with the studio.",
    privacy:
      "The brief you send — name, brand, email, phone, and note — is used only to reply and quote. It is not sold, not added to a public list, and not used to train a public model. Ask and it is deleted.",
    cookies:
      "This page remembers your language choice in local storage. It does not run ad trackers. If a video plays, the host that serves the file may log a standard request.",
  },
  pauseReels: "Pause reels",
  playReels: "Play reels",
  empty: "Nothing in this category yet.",
  avatarAlt: "Brand directed",
  openMenu: "Open menu",
  closeMenu: "Close menu",
};

const hi: typeof en = {
  metaTitle: "Cosmotbuil | Higgsfield डायरेक्टर",
  brand: "Cosmotbuil",
  role: "Higgsfield डायरेक्टर",
  city: "मुंबई",
  signature: "जो फिल्म आपके ब्रांड को ऊपर ले जाएगी, उस पर मेरा सिग्नेचर होगा।",
  nav: [
    { href: "#top", label: "होम" },
    { href: "#projects", label: "काम" },
    { href: "#process", label: "प्रक्रिया" },
    { href: "#why", label: "क्यों" },
  ],
  langName: "हिन्दी",
  book: "फिल्म बुक करें",
  bookShort: "बुक",
  work: "काम",
  heroTitle: "अपने ब्रांड को दो\nएक ऐसी फिल्म\nजो सच में बेचे",
  heroSub: "पहले फ्रेम से फैसले तक, मैं ऐसी फिल्में डायरेक्ट करता हूँ जो ब्रांड की कीमत बढ़ाएँ और ग्राहक लाएँ।",
  heroNote: "2026 की बुकिंग खुली है · एक दिन में जवाब",
  zeroTitle: "फिल्में\nशून्य से",
  zeroBody:
    "मैं टेम्पलेट इस्तेमाल नहीं करता। बिल्कुल नहीं। हर फिल्म आपके ब्रांड की असली आवाज़ से जन्म लेती है — ऐसी मौजूदगी जो किसी और से मिलती न हो।",
  signOff: "— Cosmotbuil",
  valueTag: "यह सोचो",
  valueTitle: "कीमत का एहसास\nपूरी तरह\nविज़ुअल से जुड़ा है।",
  valueAccent: "विज़ुअल से जुड़ा है।",
  valueSocial: "+40 ब्रांड डायरेक्ट किए",
  valueLead:
    "आपके पास शानदार प्रोडक्ट हो सकता है, शानदार ऑफ़र भी, बेचने की जगह भी। पर अगर फिल्म भरोसा नहीं जगाती, आपके काम की कीमत नहीं दिखाती, और यह साफ़ नहीं करती कि कोई आपको ही क्यों चुने — स्क्रॉल जीत जाता है। और यह आप जानते हो।",
  valueMuted:
    "मेरा काम है कि बिज़नेस उतना अच्छा दिखे जितना वह सच में है, ध्यान रोके, और लोगों को खरीदने के लिए तैयार करके आपके पास लाए।",
  valueCta: "कोटेशन माँगो",
  impactLines: ["एक नई फिल्म", "आपके ब्रांड को", "बहुत ज़्यादा बेच सकती है"],
  impactLeft: "फिल्म के पहले सेकंड से ही बिज़नेस को ज़्यादा भरोसा मिलता है।",
  impactRight: "रील्स, ऐड्स, साइट और लॉन्च फिल्म — हर कट पर एक ही सिग्नेचर।",
  stats: [
    { value: 120, prefix: "+", suffix: "", label: "फिल्में डिलीवर" },
    { value: 18, prefix: "+", suffix: "", label: "कैटेगरी" },
    { value: 40, prefix: "+", suffix: "", label: "ब्रांड डायरेक्ट" },
    { value: 100, prefix: "", suffix: "%", label: "कस्टम डायरेक्शन" },
  ],
  projectsTitleA: "हाल में बनी कुछ",
  projectsTitleB: "असली फिल्में",
  projectsTitleC: "खुद देखो:",
  projectsSub: "हर फिल्म एक रणनीति से जन्म लेती है — ब्रांड की कीमत, ध्यान, और आसान फैसला।",
  reelHint: "दोनों दिशाओं में ऑटो-स्क्रॉल · रोकने के लिए होवर · फ्रेम पर क्लिक",
  rowRtl: "दाएँ से बाएँ",
  rowLtr: "बाएँ से दाएँ",
  all: "सभी",
  pause: "रोकें",
  play: "चलाएँ",
  watch: "देखो",
  portfolio: "डायरेक्शन",
  categories: {
    product: "प्रोडक्ट मोशन",
    ugc: "UGC वीडियो",
    tiktok: "टिकटॉक",
    cinema: "सिनेमैटिक स्टोरी",
    drama: "माइक्रो ड्रामा",
    tour: "वॉकथ्रू",
    beauty: "ब्यूटी",
  },
  processTitleA: "पहले संपर्क से डिलीवरी तक:",
  processTitleB: "छह कदम।",
  steps: [
    { t: "ब्रीफ", d: "एक छोटा ब्रीफ भेजता हूँ — मौका, ऑफ़र, और फिल्म को कौन सा काम हल करना है।" },
    { t: "इमर्शन", d: "रेफ़रेंस, प्रोडक्ट, आवाज़, और आपकी कैटेगरी में जो कट पहले से काम कर रहा है — जनरेशन से पहले।" },
    { t: "डायरेक्शन", d: "प्रॉम्प्ट लिखता हूँ, मॉडल, लेंस, लाइट और ग्रेड लॉक करता हूँ, फिर नीयत से जनरेट। लॉटरी नहीं।" },
    { t: "पहला कट", d: "पहला वर्ज़न आप देखते हो। बैठ गया तो आगे। नहीं तो फिनिश से पहले बारीक सुधार।" },
    { t: "फिनिश", d: "ग्रेड, रफ़्तार, कवर फ्रेम, और वो फॉर्मैट जो फ़ीड और साइट सच में माँगते हैं।" },
    { t: "डिलीवरी", d: "फाइलें तैयार, जाँची हुई, चलाने लायक — और प्रॉम्प्ट भी, ताकि लुक दोहराया जा सके।" },
  ],
  whyTitleA: "मेरे साथ काम",
  whyTitleB: "करना क्यों",
  whyTitleC: "चुनोगे?",
  why: [
    { t: "डायरेक्टेड, रोल नहीं", d: "मैं जनरेट दबाकर प्रार्थना नहीं करता। मॉडल, लेंस, लाइट और आखिरी फ्रेम पहले तय होते हैं।" },
    { t: "फिल्म सिर्फ़ आपकी", d: "तीन सौ फ़ीड जैसी नहीं दिखेगी। हर डिटेल उस एहसास के लिए है जो ब्रांड को देना है।" },
    { t: "फ्रेम से पहले रणनीति", d: "कैटेगरी पढ़ता हूँ, खरीदने वाला कहाँ रुकता है समझता हूँ, और कट ऐसा बनाता हूँ कि फैसला आसान लगे।" },
  ],
  whyCta: "फिल्म शुरू करो",
  gateTitleA: "आपका ब्रांड और जगह ले रहा है",
  gateTitleB: "और ज़्यादा ग्राहक खींच रहा है",
  gateSub: "फिल्म वहीं काटी जाती है जहाँ खरीदने वाला पहले से है — रील्स, ऐड्स, साइट, लॉन्च।",
  gatePanelTitle: "फिल्में जो\nबिज़नेस को\nहिलाती हैं",
  gatePanelSub: "15 सेकंड की रील से लेकर लॉन्च फिल्म तक — फ़ीड और होमपेज दोनों के लिए ग्रेड।",
  gates: [
    { t: "शांत कॉम्पिटिटर को देखो।", d: "अगर आपकी फिल्म जनरेटेड लगे और उनकी डायरेक्टेड, तो खरीदने वाला कीमत नहीं, भरोसा तुलना करता है।" },
    { t: "मॉडल भी लुक चुनते हैं।", d: "सर्च और नए असिस्टेंट उसी ब्रांड का नाम लेते हैं जो पहले से अपरिहार्य दिखता है। कमज़ोर फ्रेम कभी नहीं चुना जाता।" },
    { t: "एहसास ही कीमत है।", d: "जो फिल्म फ़ाइनैंस्ड लगे, वही असली रेट चार्ज करने देती है। विज़ुअल ही ऑफ़र है।" },
  ],
  promptKicker: "डायरेक्शन नोट्स",
  promptTitleA: "फिल्मों के पीछे",
  promptTitleB: "वो प्रॉम्प्ट।",
  promptSub: "प्रॉम्प्ट अंग्रेज़ी में हैं — मॉडल उसे साफ़ पढ़ते हैं। कॉपी करो, ब्रैकेट बदलो, जनरेट करो।",
  copy: "प्रॉम्प्ट कॉपी",
  copied: "कॉपी हो गया",
  goalTitleA: "मेरा लक्ष्य है बढ़ाना",
  goalTitleB: "आपके नतीजे।",
  goalBody: "हर ब्रांड अलग नंबर के पीछे है। मैं वो फ्रेम ढूँढता हूँ जिससे खर्च वापस आए।",
  faqTitle: "सवाल, सीधे जवाब",
  faqSub: "अभी भी सोच रहे हो? फिर भी लिखो —",
  faqLink: "फिल्म माँगो",
  faqs: [
    { q: "फिल्म कितने दिन में तैयार होती है?", a: "एक रील अक्सर 3 से 7 दिन। कैंपेन सेट, ग्रेड और कटडाउन के साथ, एक से तीन हफ़्ते। रफ़्तार इस पर है कि रेफ़रेंस और प्रोडक्ट कितनी जल्दी आते हैं।" },
    { q: "भुगतान कैसे होता है?", a: "UPI या बैंक ट्रांसफ़र। पूरा भुगतान पर छोटा डिस्काउंट, या 50% शुरू में और 50% डिलीवरी पर। जनरेट करने से पहले कोट फिक्स होता है।" },
    { q: "क्या हर कैटेगरी बनती है?", a: "हाँ। फैशन, प्रोडक्ट, UGC, ऑटो, ब्यूटी, फ़ूड, स्पेस, स्पोर्ट्स, ट्रैवल और नैरेटिव। मॉडल बदलता है। डायरेक्शन नहीं।" },
    { q: "क्या स्क्रिप्ट पहले से चाहिए?", a: "नहीं। हो तो इस्तेमाल करूँगा। न हो तो लाइन, शॉट और प्रॉम्प्ट मैं लिखता हूँ — ताकि फिल्म का एक मतलब हो।" },
    { q: "डिलीवरी में क्या मिलता है?", a: "तय हुए 9:16 और 16:9 मास्टर्स, एक पोस्टर फ्रेम, कटडाउन, और मॉडल सेटिंग के साथ प्रॉम्प्ट ताकि लुक आगे बढ़ सके।" },
    { q: "डिलीवरी के बाद क्या?", a: "सात दिन का सपोर्ट और दो राउंड एडजस्टमेंट, ताकि फिल्म ब्रीफ से मेल खाए — नया ब्रीफ नहीं।" },
  ],
  footerLine: "फिल्में जो ब्रांड को मोशन में लाती हैं।",
  rights: "2026 © सर्वाधिकार सुरक्षित",
  footerNav: "नेविगेशन",
  footerSections: "सेक्शन",
  footerLegal: "कानूनी",
  legal: [
    { id: "terms", label: "शर्तें" },
    { id: "privacy", label: "प्राइवेसी" },
    { id: "cookies", label: "कुकीज़" },
  ],
  sections: [
    { href: "#vantagens", label: "कीमत" },
    { href: "#resultados", label: "नतीजे" },
    { href: "#faq", label: "सवाल" },
  ],
  insta: "इंस्टाग्राम",
  handle: "@cosmot.build",
  top: "ऊपर जाएँ",
  close: "बंद",
  bookTitle: "फिल्म बुक करें",
  bookLead: "ब्रांड और काम बताओ। मैं फिक्स कोट के साथ लौटूँगा — टेम्पलेट डेक नहीं।",
  fields: {
    name: "नाम",
    brand: "ब्रांड",
    email: "ईमेल",
    phone: "व्हाट्सऐप",
    category: "कैटेगरी",
    format: "फॉर्मैट",
    note: "फिल्म को क्या करना है?",
  },
  placeholders: {
    name: "आपका नाम",
    brand: "फिल्म किस ब्रांड के लिए है",
    email: "you@brand.com",
    phone: "+91",
    note: "लॉन्च, ऑफ़र, प्रोडक्ट, जो एहसास चाहिए।",
  },
  formats: ["9:16 रील", "16:9 फिल्म", "दोनों, कटडाउन के साथ"],
  send: "ब्रीफ भेजो",
  sending: "जा रहा है…",
  required: "ज़रूरी",
  emailBad: "ईमेल अजीब लग रहा है",
  successTitle: "ब्रीफ मिल गया।",
  successBody: "पढ़ूँगा और स्कोप, मॉडल और नंबर के साथ लौटूँगा। फिट हुआ तो पहली पेमेंट पर शुरू।",
  another: "एक और लिखो",
  copyBrief: "ब्रीफ कॉपी",
  lightboxBook: "यह डायरेक्शन बुक करो",
  model: "मॉडल",
  format: "फॉर्मैट",
  length: "लंबाई",
  year: "साल",
  promptLabel: "प्रॉम्प्ट",
  legalBodies: {
    terms:
      "फिल्म तब शुरू होती है जब कोट मंजूर हो और पहली पेमेंट आ जाए। दो राउंड एडजस्टमेंट शामिल हैं। नया ऑफ़र, नया चेहरा, या नया प्रोडक्ट नया ब्रीफ है। मास्टर्स ब्रांड को चलाने के लिए मिलते हैं। डायरेक्शन का तरीका स्टूडियो के पास रहता है।",
    privacy:
      "जो ब्रीफ आप भेजते हो — नाम, ब्रांड, ईमेल, फोन और नोट — सिर्फ़ जवाब और कोट के लिए है। न बिकता है, न सार्वजनिक लिस्ट में जाता है, न किसी पब्लिक मॉडल को ट्रेन करने के लिए। कहो तो मिटा दिया जाएगा।",
    cookies:
      "यह पेज भाषा का चुनाव लोकल स्टोरेज में याद रखता है। ऐड ट्रैकर नहीं चलते। वीडियो चले तो फाइल देने वाला होस्ट एक सामान्य रिक्वेस्ट लॉग कर सकता है।",
  },
  pauseReels: "रील रोको",
  playReels: "रील चलाओ",
  empty: "इस कैटेगरी में अभी कुछ नहीं।",
  avatarAlt: "डायरेक्ट किया ब्रांड",
  openMenu: "मेनू खोलो",
  closeMenu: "मेनू बंद",
};

export const copy = { en, hi };
export type Copy = typeof en;

export function fillRow(list: Project[], min = 6) {
  if (!list.length) return [];
  const out: Project[] = [];
  while (out.length < Math.max(min, list.length)) out.push(...list);
  return out.slice(0, Math.max(min, list.length));
}
