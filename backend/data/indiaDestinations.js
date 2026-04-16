const indiaDestinations = [
  {
    name: "Jaipur",
    country: "Rajasthan, India",
    description: "The 'Pink City' is a symphony of royal history, vibrant bazaars, and majestic forts.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&w=1200&q=80",
    price: 18000,
    rating: 4.9,
    bestTime: "October to March",
    highlights: ["Hawa Mahal", "Amer Fort", "Nahargarh Sunset"],
    quickInfo: "Experience the grandeur of Rajputana royalty."
  },
  {
    name: "Udaipur",
    country: "Rajasthan, India",
    description: "The 'City of Lakes' is a stunning vision of white marble palaces reflected in blue waters.",
    image: "https://images.unsplash.com/photo-1590050752117-23a9d7fc6f9d?auto=format&fit=crop&w=1200&q=80",
    price: 22000,
    rating: 4.9,
    bestTime: "September to March",
    highlights: ["City Palace", "Lake Pichola", "Jag Mandir"],
    quickInfo: "Luxury retreats and serene lake-side evenings."
  },
  {
    name: "Jaisalmer",
    country: "Rajasthan, India",
    description: "The 'Golden City' rises from the heart of the Thar Desert like a mirage.",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?auto=format&fit=crop&w=1200&q=80",
    price: 21000,
    rating: 4.8,
    bestTime: "October to February",
    highlights: ["Jaisalmer Fort", "Sam Sand Dunes", "Desert Safari"],
    quickInfo: "Starry nights and ancient sandstone architecture."
  },
  {
    name: "Goa",
    country: "Goa, India",
    description: "A tropical paradise blending Portuguese heritage with sun-kissed beaches.",
    image: "https://images.unsplash.com/photo-1512753360413-9a3c1032df50?auto=format&fit=crop&w=1200&q=80",
    price: 16500,
    rating: 4.8,
    bestTime: "November to February",
    highlights: ["Baga Beach", "Basilica of Bom Jesus", "Dudhsagar Falls"],
    quickInfo: "The ultimate destination for beach lovers and nightlife."
  },
  {
    name: "Alleppey",
    country: "Kerala, India",
    description: "The 'Venice of the East', famous for its tranquil backwaters and houseboats.",
    image: "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&w=1200&q=80",
    price: 24000,
    rating: 5.0,
    bestTime: "September to March",
    highlights: ["Houseboat Cruise", "Alappuzha Beach", "Vembanad Lake"],
    quickInfo: "Peaceful escapes through winding emerald waterways."
  },
  {
    name: "Munnar",
    country: "Kerala, India",
    description: "Emerald green tea plantations draped over the misty Western Ghats.",
    image: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=1200&q=80",
    price: 19500,
    rating: 4.9,
    bestTime: "September to May",
    highlights: ["Tea Museum", "Eravikulam National Park", "Mattupetty Dam"],
    quickInfo: "Crisp mountain air and endless landscape views."
  },
  {
    name: "Kochi",
    country: "Kerala, India",
    description: "A melting pot of cultures, from Chinese fishing nets to Jewish synagogues.",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
    price: 17500,
    rating: 4.7,
    bestTime: "October to March",
    highlights: ["Fort Kochi", "Marine Drive", "Kathakali Performances"],
    quickInfo: "Art, history, and the spice trade's timeless legacy."
  },
  {
    name: "Manali",
    country: "Himachal Pradesh, India",
    description: "A high-altitude resort town known for its adventurous spirit and snowy peaks.",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
    price: 21000,
    rating: 4.8,
    bestTime: "October to February",
    highlights: ["Rohtang Pass", "Hadimba Devi Temple", "Old Manali"],
    quickInfo: "Snowy peaks and adrenaline-pumping adventures."
  },
  {
    name: "Shimla",
    country: "Himachal Pradesh, India",
    description: "The erstwhile summer capital of British India, full of Victorian charm.",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80",
    price: 18500,
    rating: 4.7,
    bestTime: "March to June, December",
    highlights: ["The Ridge", "Jakhu Temple", "Kalka-Shimla Toy Train"],
    quickInfo: "Classical hill station experience for all ages."
  },
  {
    name: "Leh Ladakh",
    country: "Ladakh, India",
    description: "A rugged, high-altitude world of dramatic monasteries and cobalt lakes.",
    image: "https://images.unsplash.com/photo-1470075801209-17f9ec0cada6?auto=format&fit=crop&w=1200&q=80",
    price: 32000,
    rating: 5.0,
    bestTime: "June to September",
    highlights: ["Pangong Tso", "Nubra Valley", "Thiksey Monastery"],
    quickInfo: "The ultimate journey for the soul and the lens."
  },
  {
    name: "Srinagar",
    country: "Jammu and Kashmir, India",
    description: "Heaven on earth, where shikaras glide on the serene Dal Lake.",
    image: "https://images.unsplash.com/photo-1469796466635-455ede028abb?auto=format&fit=crop&w=1200&q=80",
    price: 26000,
    rating: 4.9,
    bestTime: "April to October",
    highlights: ["Dal Lake", "Shalimar Bagh", "Tulip Garden"],
    quickInfo: "Timeless beauty and warm Kashmiri hospitality."
  },
  {
    name: "Varanasi",
    country: "Uttar Pradesh, India",
    description: "The oldest living city in the world, where the sacred Ganges flows.",
    image: "https://images.unsplash.com/photo-1584062002701-a67f08960093?auto=format&fit=crop&w=1200&q=80",
    price: 14500,
    rating: 4.8,
    bestTime: "October to March",
    highlights: ["Ganga Aarti", "Manikarnika Ghat", "Boat ride at Dawn"],
    quickInfo: "A profound journey into life, death, and rebirth."
  },
  {
    name: "Agra (Taj Mahal)",
    country: "Uttar Pradesh, India",
    description: "Home to the world's most enduring monument to love, the Taj Mahal.",
    image: "https://images.unsplash.com/photo-1524492707947-28fc04808269?auto=format&fit=crop&w=1200&q=80",
    price: 13000,
    rating: 4.9,
    bestTime: "October to March",
    highlights: ["Taj Mahal", "Agra Fort", "Fatehpur Sikri"],
    quickInfo: "A mandatory pilgrimage for every world traveler."
  },
  {
    name: "Rishikesh",
    country: "Uttarakhand, India",
    description: "The 'Yoga Capital' nestled where the emerald Ganges meets the Himalayas.",
    image: "https://images.unsplash.com/photo-1524492707947-28fc04808269?auto=format&fit=crop&w=1200&q=80",
    price: 15500,
    rating: 4.8,
    bestTime: "September to April",
    highlights: ["Laxman Jhula", "Triveni Ghat Aarti", "River Rafting"],
    quickInfo: "Find your zen amidst adventure and spirituality."
  },
  {
    name: "Darjeeling",
    country: "West Bengal, India",
    description: "Breathtaking sunrises over the Kanchenjunga and world-famous tea.",
    image: "https://images.unsplash.com/photo-1523412556239-2434e7218619?auto=format&fit=crop&w=1200&q=80",
    price: 22500,
    rating: 4.8,
    bestTime: "March to May, October to December",
    highlights: ["Tiger Hill", "Tea estates", "Darjeeling Himalayan Railway"],
    quickInfo: "The 'Queen of the Hills' in all her misty glory."
  },
  {
    name: "Gangtok",
    country: "Sikkim, India",
    description: "A clean, green sanctuary nestled in the lap of the Eastern Himalayas.",
    image: "https://images.unsplash.com/photo-1564507595616-b309f905085e?auto=format&fit=crop&w=1200&q=80",
    price: 23500,
    rating: 4.9,
    bestTime: "March to June, October to December",
    highlights: ["Nathu La Pass", "Tsomgo Lake", "Rumtek Monastery"],
    quickInfo: "Adventure and tranquility in Northeast India."
  },
  {
    name: "Mumbai",
    country: "Maharashtra, India",
    description: "The city of dreams, where history meets the modern sky-line.",
    image: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1200&q=80",
    price: 17000,
    rating: 4.7,
    bestTime: "November to February",
    highlights: ["Gateway of India", "Marine Drive", "Elephanta Caves"],
    quickInfo: "Experience the pulse of India's maximum city."
  },
  {
    name: "Hampi",
    country: "Karnataka, India",
    description: "A surreal boulder-strewn landscape holding the ruins of the Vijayanagara Empire.",
    image: "https://images.unsplash.com/photo-1600100397561-433ffaa2ec6c?auto=format&fit=crop&w=1200&q=80",
    price: 16000,
    rating: 4.9,
    bestTime: "October to February",
    highlights: ["Virupaksha Temple", "Vittala Temple", "Stone Chariot"],
    quickInfo: "A literal open-air museum of history and geology."
  },
  {
    name: "Delhi",
    country: "Delhi, India",
    description: "The capital city blending ancient Mughal monuments with modern skyscrapers.",
    image: "https://images.unsplash.com/photo-1587135941944-4a438f595776?auto=format&fit=crop&w=1200&q=80",
    price: 14000,
    rating: 4.6,
    bestTime: "October to March",
    highlights: ["Red Fort", "India Gate", "Qutub Minar"],
    quickInfo: "A vibrant mix of history, culture, and contemporary life."
  },
  {
    name: "Bangalore",
    country: "Karnataka, India",
    description: "India's Silicon Valley, known for its pleasant climate and tech innovation.",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80",
    price: 15000,
    rating: 4.5,
    bestTime: "October to March",
    highlights: ["Lalbagh Botanical Garden", "Bangalore Palace", "Cubbon Park"],
    quickInfo: "The garden city with a modern tech edge."
  },
  {
    name: "Chennai",
    country: "Tamil Nadu, India",
    description: "The cultural capital of South India, famous for its temples and beaches.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    price: 15500,
    rating: 4.7,
    bestTime: "December to February",
    highlights: ["Marina Beach", "Kapaleeshwarar Temple", "Fort St. George"],
    quickInfo: "Temples, beaches, and Dravidian architecture."
  },
  {
    name: "Hyderabad",
    country: "Telangana, India",
    description: "The city of pearls, renowned for its biryani and historic Charminar.",
    image: "https://images.unsplash.com/photo-1587135941944-4a438f595776?auto=format&fit=crop&w=1200&q=80",
    price: 14500,
    rating: 4.6,
    bestTime: "October to March",
    highlights: ["Charminar", "Golconda Fort", "Hussain Sagar Lake"],
    quickInfo: "A blend of Mughal and Deccan architecture."
  },
  {
    name: "Pune",
    country: "Maharashtra, India",
    description: "The Oxford of the East, with colonial architecture and educational institutions.",
    image: "https://images.unsplash.com/photo-1587135941944-4a438f595776?auto=format&fit=crop&w=1200&q=80",
    price: 13500,
    rating: 4.4,
    bestTime: "October to May",
    highlights: ["Aga Khan Palace", "Sinhagad Fort", "Parvati Hill"],
    quickInfo: "Cultural heritage and modern lifestyle."
  },
  {
    name: "Ahmedabad",
    country: "Gujarat, India",
    description: "A UNESCO World Heritage City with intricate stepwells and textile heritage.",
    image: "https://images.unsplash.com/photo-1587135941944-4a438f595776?auto=format&fit=crop&w=1200&q=80",
    price: 12500,
    rating: 4.5,
    bestTime: "October to March",
    highlights: ["Sabarmati Ashram", "Sidi Saiyyed Mosque", "Adalaj Stepwell"],
    quickInfo: "Architectural marvels and Gandhi's legacy."
  }
];

module.exports = indiaDestinations;