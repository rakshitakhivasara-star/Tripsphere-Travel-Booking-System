import React, { createContext, useState, useContext } from 'react';

const translations = {
  en: {
    destinations: "Destinations",
    tours: "Tours",
    hotels: "Hotels",
    blog: "Blog",
    flights: "Flights",
    bookNow: "Book Now",
    searchPlaceholder: "Search India destinations",
    voiceSearch: "Voice Search",
    trending: "Trending",
    aiGuide: "AI Travel Assistant",
    blogTitle: "Travel Blogs & Stories",
    chatbotWelcome: "Welcome to Tripsphere! I'm your AI Travel Guide. Ask me anything about visas, packing, bookings, or travel tips!",
  },
  hi: {
    destinations: "स्थान",
    tours: "यात्राएं",
    hotels: "होटल",
    blog: "ब्लॉग",
    flights: "उड़ानें",
    bookNow: "अभी बुक करें",
    searchPlaceholder: "भारत के पर्यटन स्थलों की खोज करें",
    voiceSearch: "आवाज खोज",
    trending: "प्रचलन में",
    aiGuide: "एआई यात्रा सहायक",
    blogTitle: "यात्रा ब्लॉग और कहानियाँ",
    chatbotWelcome: "ट्रिपस्फीयर में आपका स्वागत है! मैं आपका एआई यात्रा मार्गदर्शक हूं। मुझसे वीजा, पैकिंग, बुकिंग या यात्रा युक्तियों के बारे में कुछ भी पूछें!",
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const t = (key) => {
    return translations[language][key] || key;
  };

  const toggleLanguage = (lang) => {
    setLanguage(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
