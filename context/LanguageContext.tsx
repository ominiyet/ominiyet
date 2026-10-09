"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Lang = "en" | "si" | "ta";

export const translations = {
    en: {
        // Nav
        dealsOffers: "Deals & Offers",
        products: "Products",
        services: "Services",
        helpCenter: "Help Center",
        signIn: "Sign in",
        listBusiness: "List your business",
        // Category page
        home: "Home",
        categories: "Categories",
        businesses: "Businesses",
        results: "results",
        searchPlaceholder: "Search businesses...",
        filterBy: "Filter by",
        rating: "Rating",
        location: "Location",
        businessType: "Business Type",
        sortBy: "Sort by",
        mostRelevant: "Most relevant",
        topRated: "Top rated",
        newest: "Newest",
        verified: "Verified only",
        premium: "Premium only",
        clearFilters: "Clear filters",
        showFilters: "Show filters",
        hideFilters: "Hide filters",
        noResults: "No businesses match your filters.",
        tryAdjusting: "Try adjusting or clearing your filters.",
        viewProfile: "View profile",
        contact: "Contact",
        reviews: "reviews",
        adSlotTitle: "Place your ad",
        adSlotSub: "Reach your audience here",
        stars1: "1 star",
        stars2: "2 stars",
        stars3: "3 stars",
        stars4: "4 stars",
        stars5: "5 stars",
        anyRating: "Any rating",
        allLocations: "All locations",
        allTypes: "All types",
        premium_b: "Premium",
        verified_b: "Verified",
    },
    si: {
        dealsOffers: "ගනුදෙනු සහ දීමනා",
        products: "නිෂ්පාදන",
        services: "සේවා",
        helpCenter: "සහාය මධ්‍යස්ථානය",
        signIn: "ප්‍රවේශ වන්න",
        listBusiness: "ව්‍යාපාරය ලියාපදිංචි කරන්න",
        home: "මුල් පිටුව",
        categories: "කාණ්ඩ",
        businesses: "ව්‍යාපාර",
        results: "ප්‍රතිඵල",
        searchPlaceholder: "ව්‍යාපාර සොයන්න...",
        filterBy: "පෙරහන් කරන්න",
        rating: "ශ්‍රේණිගත කිරීම",
        location: "ස්ථානය",
        businessType: "ව්‍යාපාර වර්ගය",
        sortBy: "අනුව වර්ග කරන්න",
        mostRelevant: "වඩාත් අදාළ",
        topRated: "ඉහළ ශ්‍රේණිගත",
        newest: "අලුත්ම",
        verified: "සත්‍යාපිත පමණි",
        premium: "ප්‍රිමියම් පමණි",
        clearFilters: "පෙරහන් හිස් කරන්න",
        showFilters: "පෙරහන් පෙන්වන්න",
        hideFilters: "පෙරහන් සඟවන්න",
        noResults: "ඔබේ පෙරහන් සඳහා ව්‍යාපාර නොමැත.",
        tryAdjusting: "ඔබේ පෙරහන් සකස් කිරීමට හෝ හිස් කිරීමට උත්සාහ කරන්න.",
        viewProfile: "පැතිකඩ බලන්න",
        contact: "සම්බන්ධ කරන්න",
        reviews: "සමාලෝචන",
        adSlotTitle: "ඔබේ දැන්වීම තබන්න",
        adSlotSub: "ඔබේ ප්‍රේක්ෂකයන් වෙත ළඟා වන්න",
        stars1: "තරු 1",
        stars2: "තරු 2",
        stars3: "තරු 3",
        stars4: "තරු 4",
        stars5: "තරු 5",
        anyRating: "ඕනෑම ශ්‍රේණියක",
        allLocations: "සියලු ස්ථාන",
        allTypes: "සියලු වර්ග",
        premium_b: "ප්‍රිමියම්",
        verified_b: "සත්‍යාපිත",
    },
    ta: {
        dealsOffers: "டீல்கள் & சலுகைகள்",
        products: "தயாரிப்புகள்",
        services: "சேவைகள்",
        helpCenter: "உதவி மையம்",
        signIn: "உள்நுழை",
        listBusiness: "வணிகத்தை பட்டியலிடுங்கள்",
        home: "முகப்பு",
        categories: "வகைகள்",
        businesses: "வணிகங்கள்",
        results: "முடிவுகள்",
        searchPlaceholder: "வணிகங்களை தேடுங்கள்...",
        filterBy: "வடிகட்டு",
        rating: "மதிப்பீடு",
        location: "இடம்",
        businessType: "வணிக வகை",
        sortBy: "வரிசைப்படுத்து",
        mostRelevant: "மிகவும் பொருத்தமானது",
        topRated: "உயர் மதிப்பீடு",
        newest: "புதியது",
        verified: "சரிபார்க்கப்பட்டவை மட்டும்",
        premium: "பிரீமியம் மட்டும்",
        clearFilters: "வடிகட்டிகளை அழி",
        showFilters: "வடிகட்டிகளை காட்டு",
        hideFilters: "வடிகட்டிகளை மறை",
        noResults: "உங்கள் வடிகட்டிகளுக்கு வணிகங்கள் இல்லை.",
        tryAdjusting: "உங்கள் வடிகட்டிகளை சரிசெய்யவும் அல்லது அழிக்கவும்.",
        viewProfile: "சுயவிவரம் பார்க்க",
        contact: "தொடர்பு கொள்ளுங்கள்",
        reviews: "மதிப்புரைகள்",
        adSlotTitle: "உங்கள் விளம்பரத்தை வைக்கவும்",
        adSlotSub: "உங்கள் பார்வையாளர்களை அடையுங்கள்",
        stars1: "1 நட்சத்திரம்",
        stars2: "2 நட்சத்திரங்கள்",
        stars3: "3 நட்சத்திரங்கள்",
        stars4: "4 நட்சத்திரங்கள்",
        stars5: "5 நட்சத்திரங்கள்",
        anyRating: "எந்த மதிப்பீடும்",
        allLocations: "அனைத்து இடங்களும்",
        allTypes: "அனைத்து வகைகளும்",
        premium_b: "பிரீமியம்",
        verified_b: "சரிபார்க்கப்பட்டது",
    },
} as const;

type TranslationKey = keyof typeof translations.en;

interface LanguageContextValue {
    lang: Lang;
    setLang: (lang: Lang) => void;
    t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
    lang: "en",
    setLang: () => {},
    t: (key) => translations.en[key],
});

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Lang>("en");

    const t = (key: TranslationKey): string => translations[lang][key];

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLang() {
    return useContext(LanguageContext);
}
