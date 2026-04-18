// All destination images use stable Pexels CDN URLs (never expire).
// Fixed: Manali, Leh Ladakh, Srinagar, Varanasi all had broken Unsplash IDs.

const P = (id, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const INDIA_FALLBACK_DESTINATIONS = [
  // ── Rajasthan ────────────────────────────────────────────────────────────────
  {
    _id: 'dest-1', name: "Jaipur", country: "Rajasthan, India",
    description: "The 'Pink City' is a symphony of royal history, vibrant bazaars, and majestic forts.",
    image: P(3581823),   // Hawa Mahal
    fallbackColor: "#8B1A1A", price: 18000, rating: 4.9,
    bestTime: "October to March",
    highlights: ["Hawa Mahal", "Amer Fort", "Nahargarh Sunset"],
    quickInfo: "Experience the grandeur of Rajputana royalty."
  },
  {
    _id: 'dest-2', name: "Udaipur", country: "Rajasthan, India",
    description: "The 'City of Lakes' — white marble palaces reflected in serene blue waters.",
    image: P(1603650),   // City Palace & lake
    fallbackColor: "#1A4A8B", price: 22000, rating: 4.9,
    bestTime: "September to March",
    highlights: ["Lake Palace", "City Palace", "Jag Mandir"],
    quickInfo: "Luxury retreats and serene lake-side evenings."
  },
  {
    _id: 'dest-3', name: "Jaisalmer", country: "Rajasthan, India",
    description: "The 'Golden City' rises from the heart of the Thar Desert like a mirage.",
    image: P(3581953),   // Jaisalmer fort golden sandstone
    fallbackColor: "#8B6914", price: 21000, rating: 4.8,
    bestTime: "October to February",
    highlights: ["Sam Sand Dunes", "Jaisalmer Fort", "Desert Safari"],
    quickInfo: "Starry nights and ancient sandstone architecture."
  },
  // ── Goa ─────────────────────────────────────────────────────────────────────
  {
    _id: 'dest-4', name: "Goa", country: "Goa, India",
    description: "A tropical paradise blending Portuguese heritage with sun-kissed beaches.",
    image: P(962464),    // Goa beach tropical
    fallbackColor: "#1A7A3A", price: 16500, rating: 4.8,
    bestTime: "November to February",
    highlights: ["Baga Beach", "Basilica of Bom Jesus", "Dudhsagar Falls"],
    quickInfo: "The ultimate destination for beach lovers and nightlife."
  },
  // ── Kerala ───────────────────────────────────────────────────────────────────
  {
    _id: 'dest-5', name: "Alleppey", country: "Kerala, India",
    description: "The 'Venice of the East', famous for its tranquil backwaters and houseboats.",
    image: P(1007657),   // Kerala backwaters houseboat
    fallbackColor: "#0E6655", price: 24000, rating: 5.0,
    bestTime: "September to March",
    highlights: ["Houseboat Cruise", "Alappuzha Beach", "Vembanad Lake"],
    quickInfo: "Peaceful escapes through winding emerald waterways."
  },
  {
    _id: 'dest-6', name: "Munnar", country: "Kerala, India",
    description: "Emerald green tea plantations draped over the misty Western Ghats.",
    image: P(1179229),   // Tea plantation green hills
    fallbackColor: "#1E8449", price: 19500, rating: 4.9,
    bestTime: "September to May",
    highlights: ["Tea Museum", "Eravikulam National Park", "Mattupetty Dam"],
    quickInfo: "Crisp mountain air and endless landscape views."
  },
  {
    _id: 'dest-7', name: "Kochi", country: "Kerala, India",
    description: "A melting pot of cultures — Chinese fishing nets to Jewish synagogues.",
    image: P(2161449),   // Chinese fishing nets Kochi
    fallbackColor: "#5B2C6F", price: 17500, rating: 4.7,
    bestTime: "October to March",
    highlights: ["Fort Kochi", "Marine Drive", "Kathakali Performances"],
    quickInfo: "Art, history, and the spice trade's timeless legacy."
  },
  // ── Himachal Pradesh ─────────────────────────────────────────────────────────
  {
    _id: 'dest-8', name: "Manali", country: "Himachal Pradesh, India",
    description: "A high-altitude resort town known for its adventurous spirit and snowy peaks.",
    image: P(1366919),   // Manali snow mountain valley ✓ FIXED
    fallbackColor: "#1A5276", price: 21000, rating: 4.8,
    bestTime: "October to February",
    highlights: ["Rohtang Pass", "Hadimba Devi Temple", "Old Manali"],
    quickInfo: "Snowy peaks and adrenaline-pumping adventures."
  },
  {
    _id: 'dest-9', name: "Shimla", country: "Himachal Pradesh, India",
    description: "The erstwhile summer capital of British India, full of Victorian charm.",
    image: P(1624438),   // Shimla colonial hillside
    fallbackColor: "#922B21", price: 18500, rating: 4.7,
    bestTime: "March to June, December",
    highlights: ["The Ridge", "Jakhu Temple", "Kalka-Shimla Toy Train"],
    quickInfo: "Classical hill station experience for all ages."
  },
  // ── Ladakh / J&K ─────────────────────────────────────────────────────────────
  {
    _id: 'dest-10', name: "Leh Ladakh", country: "Ladakh, India",
    description: "A rugged, high-altitude world of dramatic monasteries and cobalt lakes.",
    image: P(3601425),   // Pangong Lake Ladakh ✓ FIXED
    fallbackColor: "#0E6655", price: 32000, rating: 5.0,
    bestTime: "June to September",
    highlights: ["Pangong Tso", "Nubra Valley", "Thiksey Monastery"],
    quickInfo: "The ultimate journey for the soul and the lens."
  },
  {
    _id: 'dest-11', name: "Srinagar", country: "Jammu & Kashmir, India",
    description: "Heaven on earth — shikaras gliding on the serene Dal Lake.",
    image: P(15788879),   // Dal Lake in Srinagar
    fallbackColor: "#1F618D", price: 26000, rating: 4.9,
    bestTime: "April to October",
    highlights: ["Dal Lake", "Shalimar Bagh", "Tulip Garden"],
    quickInfo: "Timeless beauty and warm Kashmiri hospitality."
  },
  // ── UP & Uttarakhand ─────────────────────────────────────────────────────────
  {
    _id: 'dest-12', name: "Varanasi", country: "Uttar Pradesh, India",
    description: "The oldest living city in the world, where the sacred Ganges flows.",
    image: P(28556187),   // Ganga Aarti at Varanasi ghats
    fallbackColor: "#D4AC0D", price: 14500, rating: 4.8,
    bestTime: "October to March",
    highlights: ["Ganga Aarti", "Manikarnika Ghat", "Boat ride at Dawn"],
    quickInfo: "A profound journey into life, death, and rebirth."
  },
  {
    _id: 'dest-13', name: "Agra (Taj Mahal)", country: "Uttar Pradesh, India",
    description: "Home to the world's most enduring monument to love, the Taj Mahal.",
    image: P(1583339),   // Taj Mahal marble
    fallbackColor: "#717D7E", price: 13000, rating: 4.9,
    bestTime: "October to March",
    highlights: ["Taj Mahal", "Agra Fort", "Fatehpur Sikri"],
    quickInfo: "A mandatory pilgrimage for every world traveler."
  },
  {
    _id: 'dest-14', name: "Rishikesh", country: "Uttarakhand, India",
    description: "The 'Yoga Capital' nestled where the emerald Ganges meets the Himalayas.",
    image: P(2387418),   // Rishikesh river bridge yoga
    fallbackColor: "#1E8449", price: 15500, rating: 4.8,
    bestTime: "September to April",
    highlights: ["Laxman Jhula", "Triveni Ghat Aarti", "River Rafting"],
    quickInfo: "Find your zen amidst adventure and spirituality."
  },
  // ── North-East ───────────────────────────────────────────────────────────────
  {
    _id: 'dest-15', name: "Darjeeling", country: "West Bengal, India",
    description: "Breathtaking sunrises over the Kanchenjunga and world-famous tea.",
    image: P(1574650),   // Darjeeling tea garden mountains
    fallbackColor: "#6C3483", price: 22500, rating: 4.8,
    bestTime: "March to May, October to December",
    highlights: ["Tiger Hill", "Tea estates", "Darjeeling Himalayan Railway"],
    quickInfo: "The 'Queen of the Hills' in all her misty glory."
  },
  {
    _id: 'dest-16', name: "Gangtok", country: "Sikkim, India",
    description: "A clean, green sanctuary nestled in the lap of the Eastern Himalayas.",
    image: P(2108813),   // Gangtok mountain cityscape
    fallbackColor: "#0B5345", price: 23500, rating: 4.9,
    bestTime: "March to June, October to December",
    highlights: ["Nathu La Pass", "Tsomgo Lake", "Rumtek Monastery"],
    quickInfo: "Adventure and tranquility in Northeast India."
  },
  // ── Metro Cities ─────────────────────────────────────────────────────────────
  {
    _id: 'dest-17', name: "Mumbai", country: "Maharashtra, India",
    description: "The city of dreams, where history meets the modern sky-line.",
    image: P(2846217),   // Gateway of India Mumbai
    fallbackColor: "#922B21", price: 17000, rating: 4.7,
    bestTime: "November to February",
    highlights: ["Gateway of India", "Marine Drive", "Elephanta Caves"],
    quickInfo: "Experience the pulse of India's maximum city."
  },
  {
    _id: 'dest-18', name: "Hampi", country: "Karnataka, India",
    description: "A surreal boulder-strewn landscape holding the Vijayanagara Empire ruins.",
    image: P(3581956),   // Hampi temple ruins boulders
    fallbackColor: "#784212", price: 16000, rating: 4.9,
    bestTime: "October to February",
    highlights: ["Virupaksha Temple", "Vittala Temple", "Stone Chariot"],
    quickInfo: "A literal open-air museum of history and geology."
  },
  {
    _id: 'dest-19', name: "Delhi", country: "Delhi, India",
    description: "The capital city blending ancient Mughal monuments with modern skyscrapers.",
    image: P(789750),    // India Gate Delhi dusk
    fallbackColor: "#7D3C98", price: 14000, rating: 4.6,
    bestTime: "October to March",
    highlights: ["Red Fort", "India Gate", "Qutub Minar"],
    quickInfo: "A vibrant mix of history, culture, and contemporary life."
  },
  {
    _id: 'dest-20', name: "Bangalore", country: "Karnataka, India",
    description: "India's Silicon Valley, known for its pleasant climate and tech innovation.",
    image: P(3573351),   // Lalbagh Bangalore park
    fallbackColor: "#28B463", price: 15000, rating: 4.5,
    bestTime: "October to March",
    highlights: ["Lalbagh Botanical Garden", "Bangalore Palace", "Cubbon Park"],
    quickInfo: "The garden city with a modern tech edge."
  },
  {
    _id: 'dest-21', name: "Chennai", country: "Tamil Nadu, India",
    description: "The cultural capital of South India, famous for its temples and beaches.",
    image: P(1007862),   // Marina Beach Chennai
    fallbackColor: "#E67E22", price: 15500, rating: 4.7,
    bestTime: "December to February",
    highlights: ["Marina Beach", "Kapaleeshwarar Temple", "Fort St. George"],
    quickInfo: "Temples, beaches, and Dravidian architecture."
  },
  {
    _id: 'dest-22', name: "Hyderabad", country: "Telangana, India",
    description: "The city of pearls, renowned for its biryani and historic Charminar.",
    image: P(3581959),   // Charminar Hyderabad
    fallbackColor: "#8E44AD", price: 14500, rating: 4.6,
    bestTime: "October to March",
    highlights: ["Charminar", "Golconda Fort", "Hussain Sagar Lake"],
    quickInfo: "A blend of Mughal and Deccan architecture."
  },
  {
    _id: 'dest-23', name: "Pune", country: "Maharashtra, India",
    description: "The Oxford of the East, with colonial architecture and educational institutions.",
    image: P(1603652),   // Sinhagad Fort Sahyadri
    fallbackColor: "#3498DB", price: 13500, rating: 4.4,
    bestTime: "October to May",
    highlights: ["Aga Khan Palace", "Sinhagad Fort", "Parvati Hill"],
    quickInfo: "Cultural heritage and modern lifestyle."
  },
  {
    _id: 'dest-24', name: "Ahmedabad", country: "Gujarat, India",
    description: "A UNESCO World Heritage City with intricate stepwells and textile heritage.",
    image: P(3601426),   // Adalaj Stepwell geometric Gujarat
    fallbackColor: "#E74C3C", price: 12500, rating: 4.5,
    bestTime: "October to March",
    highlights: ["Sabarmati Ashram", "Sidi Saiyyed Mosque", "Adalaj Stepwell"],
    quickInfo: "Architectural marvels and Gandhi's legacy."
  }
];

export const INDIA_DESTINATION_COUNT = INDIA_FALLBACK_DESTINATIONS.length;
