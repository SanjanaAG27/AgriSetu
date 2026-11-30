// ============================================================
// AgriSetu - Connected Marketplace, Dashboards, Rewards,
// Market Insights, Demo AI Assistant & EN/Kannada Support
// ============================================================

// 1. Storage keys for localStorage persistence
const STORAGE_KEYS = {
  PROFILE: "agrisetu_farmer_profile",
  BUYER_PROFILE: "agrisetu_buyer_profile",
  CROPS: "agrisetu_crops",
  BIDS: "agrisetu_recent_bids",
  DEALS: "agrisetu_accepted_deals",
  ACTIVITY: "agrisetu_activity_log",
  CLAIMED_REWARDS: "agrisetu_claimed_rewards",
  LANGUAGE: "agrisetu_language"
};

// Default sample crop listings (used on first visit or after demo reset)
function getDefaultCrops() {
  return [
    {
      id: 1,
      name: "Organic Basmati Rice",
      quantity: "800 kg",
      location: "Karnal, Haryana",
      expectedPrice: 72,
      highestBid: 74,
      farmer: "Rajesh Verma",
      category: "grains",
      mandiSampleAvg: 70,
      demand: "High Demand",
      isUserCrop: false,
      acceptedBidAmount: 0
    },
    {
      id: 2,
      name: "Sharbati Wheat",
      quantity: "1,200 kg",
      location: "Sehore, Madhya Pradesh",
      expectedPrice: 34,
      highestBid: 34,
      farmer: "Sunita Patel",
      category: "grains",
      mandiSampleAvg: 32,
      demand: "Steady",
      isUserCrop: false,
      acceptedBidAmount: 0
    },
    {
      id: 3,
      name: "Nashik Red Onions",
      quantity: "600 kg",
      location: "Nashik, Maharashtra",
      expectedPrice: 28,
      highestBid: 30,
      farmer: "Mahesh Deshmukh",
      category: "produce",
      mandiSampleAvg: 26,
      demand: "Rising",
      isUserCrop: false,
      acceptedBidAmount: 0
    },
    {
      id: 4,
      name: "Fresh Alphonso Mangoes",
      quantity: "250 kg",
      location: "Ratnagiri, Maharashtra",
      expectedPrice: 160,
      highestBid: 165,
      farmer: "Anjali Sawant",
      category: "produce",
      mandiSampleAvg: 155,
      demand: "High Demand",
      isUserCrop: false,
      acceptedBidAmount: 0
    },
    {
      id: 5,
      name: "Turmeric (Haldi)",
      quantity: "400 kg",
      location: "Erode, Tamil Nadu",
      expectedPrice: 115,
      highestBid: 115,
      farmer: "Karthik Subramanian",
      category: "spices",
      mandiSampleAvg: 110,
      demand: "Steady",
      isUserCrop: false,
      acceptedBidAmount: 0
    },
    {
      id: 6,
      name: "Green Cardamom",
      quantity: "90 kg",
      location: "Idukki, Kerala",
      expectedPrice: 1250,
      highestBid: 1260,
      farmer: "Meera Nair",
      category: "spices",
      mandiSampleAvg: 1220,
      demand: "Rising",
      isUserCrop: false,
      acceptedBidAmount: 0
    }
  ];
}

// Sample reward catalog items for Farmer Rewards section
const REWARD_CATALOG = [
  {
    id: "soil-test",
    title: "Free Soil Testing Voucher",
    description: "Demo perk: Local soil nutrient & pH checkup coupon.",
    cost: 75
  },
  {
    id: "verified-badge",
    title: "Priority Marketplace Badge",
    description: "Demo perk: Highlight your crop listings to nearby buyers.",
    cost: 100
  },
  {
    id: "transport-support",
    title: "Farm Transport Discount",
    description: "Demo perk: ₹500 simulated logistics voucher for bulk delivery.",
    cost: 150
  }
];

// Bilingual English & Kannada UI dictionary
const TRANSLATIONS = {
  en: {
    navHome: "Home",
    navExplore: "Explore",
    navMarketplace: "Marketplace",
    navRegister: "Register",
    navDashboard: "Dashboard",
    navContact: "Contact",
    navListCrop: "List a Crop",
    heroBadge: "🌾 Direct Farm-to-Buyer Marketplace",
    heroTagline: "From Farmers to Buyers, Together.",
    heroDescription:
      "A transparent digital bridge connecting farmers and buyers directly—featuring live bidding, farmer rewards, AI crop guidance, and English/Kannada support.",
    heroExploreBtn: "Explore AgriSetu",
    heroRegisterBtn: "Farmer Registration",
    heroMarketBtn: "Product Marketplace",
    snapshotTitle: "Live Marketplace Snapshot",
    snapshotSub: "Updated instantly as you add crops or place bids",
    statCrops: "Active Crops",
    statBids: "Sample Bids",
    statFee: "Middleman Fee",
    snapshotNote: "Prototype running locally with sample data & localStorage",
    exploreTag: "All-In-One Agricultural Hub",
    exploreTitle: "Explore AgriSetu",
    exploreSubtitle: "Click any feature card below to jump directly to its working tool.",
    openFeature: "Open Feature →",
    card1Title: "Farmer Registration",
    card1Desc: "Create your village profile, save it locally, and unlock your dashboard.",
    card2Title: "Farmer Dashboard",
    card2Desc: "Track crops listed, bids received, best offers, simulated earnings & points.",
    card3Title: "Buyer Registration",
    card3Desc: "Register as a verified buyer to browse crops and place identified bids.",
    card4Title: "Product Marketplace",
    card4Desc: "Search fresh farm produce with quantities, locations, and live prices.",
    card5Title: "Live Bidding",
    card5Desc: "List crops as a farmer or place real-time sample bids as a buyer.",
    card6Title: "AI Assistant",
    card6Desc: "Ask our demo AI about crop pricing, bidding tips, and your live stats.",
    card7Title: "Farmer Rewards",
    card7Desc: "Earn reward points for registering, listing crops, and accepting bids.",
    card8Title: "Market Insights",
    card8Desc: "Compare sample mandi trends with live AgriSetu bid rates across crops.",
    card9Title: "Language Support",
    card9Desc: "Switch seamlessly between English and ಕನ್ನಡ (Kannada) anytime.",
    howTag: "Simple 3-Step Process",
    howTitle: "How AgriSetu Works",
    howSubtitle: "Designed to be effortless for both farmers and buyers.",
    step1Title: "Farmers List Crops",
    step1Desc: "Enter your crop name, available quantity, farm location, and expected price using our simple farmer form.",
    step2Title: "Buyers Browse & Bid",
    step2Desc: "Buyers explore verified sample crop listings in the marketplace and place transparent bids with a single click.",
    step3Title: "Connect & Trade Fairly",
    step3Desc: "Farmers review incoming bids and connect directly with buyers—building trust and better earnings together.",
    marketTag: "Fresh Harvests",
    marketTitle: "Product Marketplace",
    marketSubtitle: "Browse sample listings below or add your own crop in the Live Bidding section.",
    addCropBtn: "+ Add Your Crop",
    regTag: "Farmer Onboarding",
    regTitle: "Farmer Registration",
    regSubtitle: "Create your local AgriSetu farmer profile to unlock your personal Farmer Dashboard, track bids, and earn reward points.",
    dashTag: "Connected Insights",
    dashTitle: "Farmer Dashboard",
    dashSubtitle: "Live overview of your listed crops, incoming bids, best offers, simulated earnings, and reward points.",
    buyerRegTag: "Buyer Onboarding",
    buyerRegTitle: "Buyer Registration",
    buyerRegSubtitle: "Register as a buyer so your name and business appear automatically when you browse the Product Marketplace and place Live Bids.",
    biddingTag: "Real-Time Prototype",
    biddingTitle: "Live Bidding & Crop Listing",
    biddingSubtitle: "Farmers can publish fresh crops on the left, while buyers can place live sample bids on the right.",
    rewardsTag: "Loyalty & Incentives",
    rewardsTitle: "Farmer Rewards",
    rewardsSubtitle: "Earn points automatically as you register, list crops, receive bids, and accept offers.",
    insightsTag: "Sample Demo Analytics",
    insightsTitle: "Market Insights",
    insightsSubtitle: "Compare clearly labelled sample mandi reference prices with live AgriSetu bid rates.",
    aiTag: "Smart Helper (Demo)",
    aiTitle: "AgriSetu AI Assistant",
    aiSubtitle: "Ask our offline demo assistant about crop pricing, live marketplace stats, rewards, or bidding.",
    langTag: "Bilingual Accessibility",
    langTitle: "Language Support",
    langSubtitle: "Choose English or Kannada (ಕನ್ನಡ) below—your selection updates the interface and stays saved locally.",
    contactTag: "Get In Touch",
    contactTitle: "Contact AgriSetu",
    contactSubtitle: "Have questions, feedback, or want to collaborate on connecting local farmers with buyers? Reach out to our hackathon team."
  },
  kn: {
    navHome: "ಮುಖಪುಟ",
    navExplore: "ಅನ್ವೇಷಿಸಿ",
    navMarketplace: "ಮಾರುಕಟ್ಟೆ",
    navRegister: "ನೋಂದಣಿ",
    navDashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    navContact: "ಸಂಪರ್ಕ",
    navListCrop: "ಬೆಳೆ ಸೇರಿಸಿ",
    heroBadge: "🌾 ನೇರ ರೈತ-ಖರೀದಿದಾರ ಮಾರುಕಟ್ಟೆ",
    heroTagline: "ರೈತರಿಂದ ಖರೀದಿದಾರರಿಗೆ, ಒಟ್ಟಾಗಿ.",
    heroDescription:
      "ರೈತರು ಮತ್ತು ಖರೀದಿದಾರರನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸುವ ಡಿಜಿಟಲ್ ಸೇತುವೆ—ಲೈವ್ ಬಿಡ್ಡಿಂಗ್, ರೈತ ಬಹುಮಾನಗಳು, AI ಮಾರ್ಗದರ್ಶನ ಹಾಗೂ ಕನ್ನಡ/ಇಂಗ್ಲಿಷ್ ಬೆಂಬಲದೊಂದಿಗೆ.",
    heroExploreBtn: "AgriSetu ಅನ್ವೇಷಿಸಿ",
    heroRegisterBtn: "ರೈತ ನೋಂದಣಿ",
    heroMarketBtn: "ಬೆಳೆ ಮಾರುಕಟ್ಟೆ",
    snapshotTitle: "ಲೈವ್ ಮಾರುಕಟ್ಟೆ ಸಾರಾಂಶ",
    snapshotSub: "ಬೆಳೆ ಸೇರಿಸಿದಾಗ ಅಥವಾ ಬಿಡ್ ಮಾಡಿದಾಗ ತಕ್ಷಣ ನವೀಕರಣಗೊಳ್ಳುತ್ತದೆ",
    statCrops: "ಸಕ್ರಿಯ ಬೆಳೆಗಳು",
    statBids: "ಮಾದರಿ ಬಿಡ್‌ಗಳು",
    statFee: "ಮಧ್ಯವರ್ತಿ ಶುಲ್ಕ",
    snapshotNote: "ಮಾದರಿ ಡೇಟಾ ಮತ್ತು localStorage ಬಳಸಿ ಸ್ಥಳೀಯವಾಗಿ ಚಾಲನೆಯಲ್ಲಿದೆ",
    exploreTag: "ಸಂಪೂರ್ಣ ಕೃಷಿ ವೇದಿಕೆ",
    exploreTitle: "AgriSetu ಅನ್ವೇಷಿಸಿ",
    exploreSubtitle: "ಕೆಳಗಿನ ಯಾವುದೇ ವೈಶಿಷ್ಟ್ಯ ಕಾರ್ಡ್ ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ ನೇರವಾಗಿ ತೆರೆಯಿರಿ.",
    openFeature: "ತೆರೆಯಿರಿ →",
    card1Title: "ರೈತ ನೋಂದಣಿ",
    card1Desc: "ನಿಮ್ಮ ಗ್ರಾಮದ ಪ್ರೊಫೈಲ್ ರಚಿಸಿ, ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಿ ಮತ್ತು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ.",
    card2Title: "ರೈತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    card2Desc: "ಸೇರಿಸಿದ ಬೆಳೆಗಳು, ಬಂದ ಬಿಡ್‌ಗಳು, ಉತ್ತಮ ಆಫರ್, ಗಳಿಕೆ ಮತ್ತು ಪಾಯಿಂಟ್‌ಗಳನ್ನು ನೋಡಿ.",
    card3Title: "ಖರೀದಿದಾರ ನೋಂದಣಿ",
    card3Desc: "ಬೆಳೆಗಳನ್ನು ನೋಡಲು ಮತ್ತು ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಬಿಡ್ ಮಾಡಲು ಖರೀದಿದಾರರಾಗಿ ನೋಂದಾಯಿಸಿ.",
    card4Title: "ಉತ್ಪನ್ನ ಮಾರುಕಟ್ಟೆ",
    card4Desc: "ತಾಜಾ ಕೃಷಿ ಉತ್ಪನ್ನಗಳು, ಪ್ರಮಾಣ, ಸ್ಥಳ ಮತ್ತು ಲೈವ್ ಬೆಲೆಗಳನ್ನು ಹುಡುಕಿ.",
    card5Title: "ಲೈವ್ ಬಿಡ್ಡಿಂಗ್",
    card5Desc: "ರೈತರಾಗಿ ಬೆಳೆ ಸೇರಿಸಿ ಅಥವಾ ಖರೀದಿದಾರರಾಗಿ ತಕ್ಷಣ ಮಾದರಿ ಬಿಡ್ ಸಲ್ಲಿಸಿ.",
    card6Title: "AI ಸಹಾಯಕ",
    card6Desc: "ಬೆಳೆ ಬೆಲೆ, ಬಿಡ್ಡಿಂಗ್ ಸಲಹೆಗಳು ಮತ್ತು ನಿಮ್ಮ ಅಂಕಿಅಂಶಗಳ ಬಗ್ಗೆ ಕೇಳಿ.",
    card7Title: "ರೈತ ಬಹುಮಾನಗಳು",
    card7Desc: "ನೋಂದಣಿ, ಬೆಳೆ ಸೇರ್ಪಡೆ ಮತ್ತು ಬಿಡ್ ಸ್ವೀಕಾರಕ್ಕೆ ಪಾಯಿಂಟ್‌ಗಳನ್ನು ಗಳಿಸಿ.",
    card8Title: "ಮಾರುಕಟ್ಟೆ ಒಳನೋಟಗಳು",
    card8Desc: "ಮಾದರಿ ಮಂಡಿ ಬೆಲೆಗಳನ್ನು AgriSetu ಲೈವ್ ಬಿಡ್‌ಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ.",
    card9Title: "ಭಾಷಾ ಬೆಂಬಲ",
    card9Desc: "ಯಾವಾಗ ಬೇಕಾದರೂ ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ ನಡುವೆ ಬದಲಾಯಿಸಿ.",
    howTag: "ಸರಳ 3 ಹಂತಗಳು",
    howTitle: "AgriSetu ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    howSubtitle: "ರೈತರು ಮತ್ತು ಖರೀದಿದಾರರಿಬ್ಬರಿಗೂ ಸುಲಭವಾಗಿ ಬಳಸುವಂತೆ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.",
    step1Title: "ರೈತರು ಬೆಳೆ ಸೇರಿಸುತ್ತಾರೆ",
    step1Desc: "ಬೆಳೆ ಹೆಸರು, ಪ್ರಮಾಣ, ಸ್ಥಳ ಮತ್ತು ನಿರೀಕ್ಷಿತ ಬೆಲೆಯನ್ನು ಸರಳ ಫಾರ್ಮ್‌ನಲ್ಲಿ ನಮೂದಿಸಿ.",
    step2Title: "ಖರೀದಿದಾರರು ಬಿಡ್ ಮಾಡುತ್ತಾರೆ",
    step2Desc: "ಖರೀದಿದಾರರು ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಬೆಳೆಗಳನ್ನು ನೋಡಿ ಒಂದೇ ಕ್ಲಿಕ್‌ನಲ್ಲಿ ಬಿಡ್ ಸಲ್ಲಿಸುತ್ತಾರೆ.",
    step3Title: "ನೇರ ಮತ್ತು ನ್ಯಾಯಯುತ ವ್ಯಾಪಾರ",
    step3Desc: "ರೈತರು ಉತ್ತಮ ಬಿಡ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ನೇರವಾಗಿ ಖರೀದಿದಾರರೊಂದಿಗೆ ವ್ಯವಹರಿಸಬಹುದು.",
    marketTag: "ತಾಜಾ ಉತ್ಪನ್ನಗಳು",
    marketTitle: "ಉತ್ಪನ್ನ ಮಾರುಕಟ್ಟೆ",
    marketSubtitle: "ಕೆಳಗಿನ ಮಾದರಿ ಬೆಳೆಗಳನ್ನು ನೋಡಿ ಅಥವಾ ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ಸೇರಿಸಿ.",
    addCropBtn: "+ ನಿಮ್ಮ ಬೆಳೆ ಸೇರಿಸಿ",
    regTag: "ರೈತ ನೋಂದಣಿ",
    regTitle: "ರೈತ ನೋಂದಣಿ",
    regSubtitle: "ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮತ್ತು ಬಹುಮಾನ ಪಾಯಿಂಟ್‌ಗಳನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡಲು ನೋಂದಾಯಿಸಿ.",
    dashTag: "ಸಂಪರ್ಕಿತ ಮಾಹಿತಿ",
    dashTitle: "ರೈತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    dashSubtitle: "ನಿಮ್ಮ ಬೆಳೆಗಳು, ಬಿಡ್‌ಗಳು, ಉತ್ತಮ ಆಫರ್, ಗಳಿಕೆ ಮತ್ತು ಪಾಯಿಂಟ್‌ಗಳ ಲೈವ್ ನೋಟ.",
    buyerRegTag: "ಖರೀದಿದಾರ ನೋಂದಣಿ",
    buyerRegTitle: "ಖರೀದಿದಾರ ನೋಂದಣಿ",
    buyerRegSubtitle: "ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಲೈವ್ ಬಿಡ್ಡಿಂಗ್‌ಗೆ ನಿಮ್ಮ ಖರೀದಿದಾರ ಪ್ರೊಫೈಲ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    biddingTag: "ಲೈವ್ ಮಾದರಿ",
    biddingTitle: "ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ ಮತ್ತು ಬೆಳೆ ಸೇರ್ಪಡೆ",
    biddingSubtitle: "ಎಡಭಾಗದಲ್ಲಿ ರೈತರು ಬೆಳೆ ಸೇರಿಸಬಹುದು; ಬಲಭಾಗದಲ್ಲಿ ಖರೀದಿದಾರರು ಬಿಡ್ ಮಾಡಬಹುದು.",
    rewardsTag: "ಪ್ರೋತ್ಸಾಹ ಮತ್ತು ಬಹುಮಾನ",
    rewardsTitle: "ರೈತ ಬಹುಮಾನಗಳು",
    rewardsSubtitle: "ನೋಂದಣಿ, ಬೆಳೆ ಪಟ್ಟಿ ಮತ್ತು ಬಿಡ್ ಸ್ವೀಕಾರದ ಮೂಲಕ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪಾಯಿಂಟ್‌ಗಳನ್ನು ಪಡೆಯಿರಿ.",
    insightsTag: "ಮಾದರಿ ವಿಶ್ಲೇಷಣೆ",
    insightsTitle: "ಮಾರುಕಟ್ಟೆ ಒಳನೋಟಗಳು",
    insightsSubtitle: "ಮಾದರಿ ಮಂಡಿ ದರಗಳನ್ನು AgriSetu ಲೈವ್ ಬಿಡ್ ದರಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ.",
    aiTag: "ಸ್ಮಾರ್ಟ್ ಸಹಾಯಕ (ಡೆಮೊ)",
    aiTitle: "AgriSetu AI ಸಹಾಯಕ",
    aiSubtitle: "ಬೆಳೆ ಬೆಲೆ, ಮಾರುಕಟ್ಟೆ ಸ್ಥಿತಿ, ಬಹುಮಾನಗಳು ಅಥವಾ ಬಿಡ್ಡಿಂಗ್ ಬಗ್ಗೆ ಕೇಳಿ.",
    langTag: "ದ್ವಿಭಾಷಾ ಬೆಂಬಲ",
    langTitle: "ಭಾಷಾ ಬೆಂಬಲ",
    langSubtitle: "ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಕನ್ನಡವನ್ನು ಆಯ್ಕೆಮಾಡಿ—ನಿಮ್ಮ ಆಯ್ಕೆ ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಯುತ್ತದೆ.",
    contactTag: "ಸಂಪರ್ಕಿಸಿ",
    contactTitle: "AgriSetu ಸಂಪರ್ಕಿಸಿ",
    contactSubtitle: "ಪ್ರಶ್ನೆಗಳು ಅಥವಾ ಸಲಹೆಗಳಿವೆಯೇ? ನಮ್ಮ ಹ್ಯಾಕಥಾನ್ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ."
  }
};

// Safe localStorage helpers
function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    // Ignore storage quota or private mode errors gracefully
  }
}

// Application state loaded from localStorage
let farmerProfile = loadFromStorage(STORAGE_KEYS.PROFILE, null);
let buyerProfile = loadFromStorage(STORAGE_KEYS.BUYER_PROFILE, null);
let crops = loadFromStorage(STORAGE_KEYS.CROPS, getDefaultCrops());
let recentBids = loadFromStorage(STORAGE_KEYS.BIDS, []);
let acceptedDeals = loadFromStorage(STORAGE_KEYS.DEALS, []);
let activityLog = loadFromStorage(STORAGE_KEYS.ACTIVITY, []);
let claimedRewards = loadFromStorage(STORAGE_KEYS.CLAIMED_REWARDS, []);
let currentLanguage = loadFromStorage(STORAGE_KEYS.LANGUAGE, "en");
let activeInsightCategory = "all";

// 2. Grab references to HTML elements
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const marketplaceGrid = document.getElementById("marketplaceGrid");
const searchInput = document.getElementById("searchInput");
const marketBuyerStatus = document.getElementById("marketBuyerStatus");

const totalListingsEl = document.getElementById("totalListings");
const totalBidsEl = document.getElementById("totalBids");

const farmerForm = document.getElementById("farmerForm");
const farmerFeedback = document.getElementById("farmerFeedback");
const cropLocationInput = document.getElementById("cropLocation");

const buyerCropSelect = document.getElementById("buyerCropSelect");
const buyerPreview = document.getElementById("buyerPreview");
const sampleBidBtn = document.getElementById("sampleBidBtn");
const buyerFeedback = document.getElementById("buyerFeedback");
const recentBidsList = document.getElementById("recentBidsList");
const activeBidderBanner = document.getElementById("activeBidderBanner");

const contactForm = document.getElementById("contactForm");
const contactFeedback = document.getElementById("contactFeedback");

// Farmer Registration elements
const registrationForm = document.getElementById("registrationForm");
const farmerNameInput = document.getElementById("farmerName");
const farmerMobileInput = document.getElementById("farmerMobile");
const farmerVillageInput = document.getElementById("farmerVillage");
const farmerDistrictInput = document.getElementById("farmerDistrict");
const farmerStateInput = document.getElementById("farmerState");
const registrationFeedback = document.getElementById("registrationFeedback");
const registrationSuccessBox = document.getElementById("registrationSuccessBox");
const registrationSuccessTitle = document.getElementById("registrationSuccessTitle");
const registrationSuccessDetail = document.getElementById("registrationSuccessDetail");
const openDashboardBtn = document.getElementById("openDashboardBtn");

// Buyer Registration elements
const buyerRegForm = document.getElementById("buyerRegForm");
const buyerNameInput = document.getElementById("buyerName");
const buyerBusinessInput = document.getElementById("buyerBusiness");
const buyerMobileInput = document.getElementById("buyerMobile");
const buyerCityInput = document.getElementById("buyerCity");
const buyerRegFeedback = document.getElementById("buyerRegFeedback");
const buyerSuccessBox = document.getElementById("buyerSuccessBox");
const buyerSuccessTitle = document.getElementById("buyerSuccessTitle");
const buyerSuccessDetail = document.getElementById("buyerSuccessDetail");

// Dashboard elements
const dashboardSection = document.getElementById("dashboard");
const dashboardGate = document.getElementById("dashboardGate");
const dashboardContent = document.getElementById("dashboardContent");
const dashAvatar = document.getElementById("dashAvatar");
const dashFarmerName = document.getElementById("dashFarmerName");
const dashFarmerLocation = document.getElementById("dashFarmerLocation");
const editProfileBtn = document.getElementById("editProfileBtn");
const resetDemoBtn = document.getElementById("resetDemoBtn");

const dashTotalCrops = document.getElementById("dashTotalCrops");
const dashCropsSub = document.getElementById("dashCropsSub");
const dashTotalBids = document.getElementById("dashTotalBids");
const dashHighestBid = document.getElementById("dashHighestBid");
const dashHighestBidCrop = document.getElementById("dashHighestBidCrop");
const dashBestOffer = document.getElementById("dashBestOffer");
const dashBestOfferSub = document.getElementById("dashBestOfferSub");
const dashEarnings = document.getElementById("dashEarnings");
const dashAcceptedCount = document.getElementById("dashAcceptedCount");
const dashPoints = document.getElementById("dashPoints");
const dashPointsTier = document.getElementById("dashPointsTier");

const acceptBestOfferBtn = document.getElementById("acceptBestOfferBtn");
const dashOfferFeedback = document.getElementById("dashOfferFeedback");
const dashOffersList = document.getElementById("dashOffersList");
const dashActivityList = document.getElementById("dashActivityList");

// Rewards elements
const rewardsTotalPoints = document.getElementById("rewardsTotalPoints");
const rewardsAvailablePoints = document.getElementById("rewardsAvailablePoints");
const rewardsTierBadge = document.getElementById("rewardsTierBadge");
const rewardsProgressLabel = document.getElementById("rewardsProgressLabel");
const rewardsProgressPercent = document.getElementById("rewardsProgressPercent");
const rewardsProgressBar = document.getElementById("rewardsProgressBar");
const rewardsBreakdown = document.getElementById("rewardsBreakdown");
const rewardsCatalog = document.getElementById("rewardsCatalog");
const rewardsFeedback = document.getElementById("rewardsFeedback");

// Market Insights elements
const insightsGrid = document.getElementById("insightsGrid");
const insightFilterButtons = document.querySelectorAll(".insight-filter");

// AI Assistant elements
const aiMessages = document.getElementById("aiMessages");
const aiChatForm = document.getElementById("aiChatForm");
const aiInput = document.getElementById("aiInput");
const aiClearBtn = document.getElementById("aiClearBtn");
const quickPromptBtns = document.querySelectorAll(".quick-prompt-btn");

// Language elements
const navLangEn = document.getElementById("navLangEn");
const navLangKn = document.getElementById("navLangKn");
const selectLangEnBtn = document.getElementById("selectLangEnBtn");
const selectLangKnBtn = document.getElementById("selectLangKnBtn");
const statusEnTag = document.getElementById("statusEnTag");
const statusKnTag = document.getElementById("statusKnTag");

// 3. Utility Helpers
function parseQuantityInKg(quantityText) {
  const cleaned = String(quantityText || "").replace(/,/g, "").toLowerCase();
  const match = cleaned.match(/[\d.]+/);
  const numericValue = match ? Number(match[0]) : 1;
  if (!Number.isFinite(numericValue) || numericValue <= 0) return 1;

  if (cleaned.includes("quintal")) return numericValue * 100;
  if (cleaned.includes("ton")) return numericValue * 1000;
  return numericValue;
}

function formatINR(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

function getCurrentTimeLabel() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getRewardTier(points) {
  if (points >= 500) return "AgriSetu Champion";
  if (points >= 250) return "Trusted Seller";
  if (points >= 100) return "Growing Partner";
  return "Starter Farmer";
}

function getNextTierInfo(points) {
  if (points < 100) return { target: 100, label: "Growing Partner" };
  if (points < 250) return { target: 250, label: "Trusted Seller" };
  if (points < 500) return { target: 500, label: "AgriSetu Champion" };
  return { target: 500, label: "Max Tier Reached" };
}

function addActivity(type, title, detail) {
  activityLog.unshift({
    type,
    title,
    detail,
    time: getCurrentTimeLabel()
  });
  if (activityLog.length > 25) {
    activityLog = activityLog.slice(0, 25);
  }
  saveToStorage(STORAGE_KEYS.ACTIVITY, activityLog);
}

function persistAllState() {
  saveToStorage(STORAGE_KEYS.PROFILE, farmerProfile);
  saveToStorage(STORAGE_KEYS.BUYER_PROFILE, buyerProfile);
  saveToStorage(STORAGE_KEYS.CROPS, crops);
  saveToStorage(STORAGE_KEYS.BIDS, recentBids);
  saveToStorage(STORAGE_KEYS.DEALS, acceptedDeals);
  saveToStorage(STORAGE_KEYS.ACTIVITY, activityLog);
  saveToStorage(STORAGE_KEYS.CLAIMED_REWARDS, claimedRewards);
  saveToStorage(STORAGE_KEYS.LANGUAGE, currentLanguage);
}

// 4. Mobile Navigation Toggle
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 5. Update the live numbers in the Hero Snapshot Card
function updateStats() {
  totalListingsEl.textContent = crops.length;
  totalBidsEl.textContent = recentBids.length;
}

// 6. Render the Marketplace Crop Cards
function renderMarketplace(filterText = "") {
  const query = filterText.trim().toLowerCase();
  const filteredCrops = crops.filter((crop) => {
    return (
      crop.name.toLowerCase().includes(query) ||
      crop.location.toLowerCase().includes(query)
    );
  });

  marketplaceGrid.innerHTML = "";

  if (filteredCrops.length === 0) {
    const emptyMsg = document.createElement("div");
    emptyMsg.className = "empty-state";
    emptyMsg.textContent = "No crops match your search. Try another crop name or city!";
    marketplaceGrid.appendChild(emptyMsg);
    return;
  }

  filteredCrops.forEach((crop) => {
    const card = document.createElement("article");
    card.className = "crop-card";

    const topDiv = document.createElement("div");
    topDiv.className = "crop-top";

    const title = document.createElement("h3");
    title.className = "crop-title";
    title.textContent = crop.name;

    const badge = document.createElement("span");
    badge.className = "crop-badge";
    badge.textContent =
      crop.acceptedBidAmount >= crop.highestBid && crop.acceptedBidAmount > 0
        ? "Bid Accepted"
        : "Fresh Stock";

    topDiv.appendChild(title);
    topDiv.appendChild(badge);

    const metaList = document.createElement("ul");
    metaList.className = "crop-meta";

    const details = [
      ["Farmer", crop.farmer],
      ["Quantity", crop.quantity],
      ["Location", crop.location]
    ];

    details.forEach(([label, value]) => {
      const li = document.createElement("li");
      const labelSpan = document.createElement("span");
      labelSpan.textContent = label;
      const valStrong = document.createElement("strong");
      valStrong.textContent = value;
      li.appendChild(labelSpan);
      li.appendChild(valStrong);
      metaList.appendChild(li);
    });

    const priceRow = document.createElement("div");
    priceRow.className = "crop-price-row";

    const expectedBox = document.createElement("div");
    expectedBox.innerHTML = `<span class="price-label">Expected Price</span>`;
    const expectedVal = document.createElement("span");
    expectedVal.className = "price-value";
    expectedVal.textContent = `₹${crop.expectedPrice}/kg`;
    expectedBox.appendChild(expectedVal);

    const bidBox = document.createElement("div");
    bidBox.innerHTML = `<span class="price-label">Current Bid</span>`;
    const bidVal = document.createElement("span");
    bidVal.className = "bid-value";
    bidVal.textContent = `₹${crop.highestBid}/kg`;
    bidBox.appendChild(bidVal);

    priceRow.appendChild(expectedBox);
    priceRow.appendChild(bidBox);

    const bidBtn = document.createElement("button");
    bidBtn.type = "button";
    bidBtn.className = "btn btn-accent btn-full";
    bidBtn.textContent = "Place Sample Bid (+₹2/kg)";
    bidBtn.addEventListener("click", () => {
      placeSampleBid(crop.id);
    });

    card.appendChild(topDiv);
    card.appendChild(metaList);
    card.appendChild(priceRow);
    card.appendChild(bidBtn);

    marketplaceGrid.appendChild(card);
  });
}

// 7. Populate the Buyer Dropdown & Preview Box
function renderBuyerDropdown() {
  const previousSelected = buyerCropSelect.value;
  buyerCropSelect.innerHTML = "";

  crops.forEach((crop) => {
    const option = document.createElement("option");
    option.value = crop.id;
    option.textContent = `${crop.name} (${crop.location})`;
    buyerCropSelect.appendChild(option);
  });

  if (previousSelected && crops.some((c) => String(c.id) === previousSelected)) {
    buyerCropSelect.value = previousSelected;
  }

  updateBuyerPreview();
}

function updateBuyerPreview() {
  const selectedId = Number(buyerCropSelect.value);
  const selectedCrop = crops.find((crop) => crop.id === selectedId);

  if (!selectedCrop) {
    buyerPreview.textContent = "No crops available to bid on yet.";
    return;
  }

  buyerPreview.textContent =
    `${selectedCrop.name} — Expected: ₹${selectedCrop.expectedPrice}/kg | ` +
    `Current Highest Bid: ₹${selectedCrop.highestBid}/kg (${selectedCrop.quantity})`;
}

// 8. Place a Sample Bid (connected to Buyer Profile, Marketplace, Dashboard, Rewards & Insights)
function placeSampleBid(cropId) {
  const crop = crops.find((item) => item.id === cropId);
  if (!crop) return;

  crop.highestBid += 2;

  const timestamp = getCurrentTimeLabel();
  const bidderLabel = buyerProfile
    ? `${buyerProfile.name} (${buyerProfile.business})`
    : "Sample Buyer";

  recentBids.unshift({
    cropId: crop.id,
    cropName: crop.name,
    amount: crop.highestBid,
    buyerName: bidderLabel,
    time: timestamp
  });

  buyerCropSelect.value = String(crop.id);

  addActivity(
    "bid",
    `New bid of ₹${crop.highestBid}/kg on ${crop.name}`,
    `By ${bidderLabel} • Offer now ${formatINR(crop.highestBid * parseQuantityInKg(crop.quantity))} (+10 reward pts)`
  );

  persistAllState();
  renderMarketplace(searchInput.value);
  updateBuyerPreview();
  renderRecentBids();
  updateStats();
  renderDashboard();
  renderRewards();
  renderMarketInsights();

  buyerFeedback.textContent = `Bid of ₹${crop.highestBid}/kg placed on ${crop.name} by ${bidderLabel}!`;
}

function renderRecentBids() {
  recentBidsList.innerHTML = "";

  if (recentBids.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-bid";
    emptyLi.textContent = "No sample bids placed yet. Try clicking the button above!";
    recentBidsList.appendChild(emptyLi);
    return;
  }

  recentBids.slice(0, 5).forEach((bid) => {
    const li = document.createElement("li");
    const nameSpan = document.createElement("span");
    const who = bid.buyerName ? ` • ${bid.buyerName}` : "";
    nameSpan.textContent = `${bid.cropName}${who} (${bid.time})`;
    const amountStrong = document.createElement("strong");
    amountStrong.textContent = `₹${bid.amount}/kg`;
    li.appendChild(nameSpan);
    li.appendChild(amountStrong);
    recentBidsList.appendChild(li);
  });
}

// 9. Farmer Registration Form Validation & Handling
const registrationFieldMap = [
  { input: farmerNameInput, errorId: "errorFarmerName" },
  { input: farmerMobileInput, errorId: "errorFarmerMobile" },
  { input: farmerVillageInput, errorId: "errorFarmerVillage" },
  { input: farmerDistrictInput, errorId: "errorFarmerDistrict" },
  { input: farmerStateInput, errorId: "errorFarmerState" }
];

function clearFieldErrors(fieldMap, feedbackEl) {
  fieldMap.forEach(({ input, errorId }) => {
    input.classList.remove("input-error");
    document.getElementById(errorId).textContent = "";
  });
  feedbackEl.textContent = "";
  feedbackEl.classList.remove("feedback-error");
}

function setFieldError(input, errorId, message) {
  input.classList.add("input-error");
  document.getElementById(errorId).textContent = message;
}

function attachFieldClearListeners(fieldMap, feedbackEl) {
  fieldMap.forEach(({ input, errorId }) => {
    input.addEventListener("input", () => {
      input.classList.remove("input-error");
      document.getElementById(errorId).textContent = "";
      if (feedbackEl.classList.contains("feedback-error")) {
        feedbackEl.textContent = "";
        feedbackEl.classList.remove("feedback-error");
      }
    });
  });
}

attachFieldClearListeners(registrationFieldMap, registrationFeedback);

function validateRegistrationForm() {
  clearFieldErrors(registrationFieldMap, registrationFeedback);
  let isValid = true;

  const name = farmerNameInput.value.trim();
  const mobile = farmerMobileInput.value.trim().replace(/[\s-]/g, "");
  const village = farmerVillageInput.value.trim();
  const district = farmerDistrictInput.value.trim();
  const state = farmerStateInput.value.trim();

  if (name.length < 2) {
    setFieldError(farmerNameInput, "errorFarmerName", "Enter a valid farmer name (at least 2 characters).");
    isValid = false;
  }

  if (!/^\d{10}$/.test(mobile)) {
    setFieldError(farmerMobileInput, "errorFarmerMobile", "Enter a valid 10-digit mobile number.");
    isValid = false;
  }

  if (village.length < 2) {
    setFieldError(farmerVillageInput, "errorFarmerVillage", "Enter your village name.");
    isValid = false;
  }

  if (district.length < 2) {
    setFieldError(farmerDistrictInput, "errorFarmerDistrict", "Enter your district name.");
    isValid = false;
  }

  if (state.length < 2) {
    setFieldError(farmerStateInput, "errorFarmerState", "Enter your state name.");
    isValid = false;
  }

  return {
    isValid,
    data: { name, mobile, village, district, state }
  };
}

function syncRegistrationUI() {
  if (!farmerProfile) {
    registrationSuccessBox.classList.add("hidden");
    return;
  }

  farmerNameInput.value = farmerProfile.name;
  farmerMobileInput.value = farmerProfile.mobile;
  farmerVillageInput.value = farmerProfile.village;
  farmerDistrictInput.value = farmerProfile.district;
  farmerStateInput.value = farmerProfile.state;

  if (!cropLocationInput.value.trim()) {
    cropLocationInput.value = `${farmerProfile.village}, ${farmerProfile.district}, ${farmerProfile.state}`;
  }

  registrationSuccessTitle.textContent = `Welcome, ${farmerProfile.name}!`;
  registrationSuccessDetail.textContent =
    `${farmerProfile.village}, ${farmerProfile.district}, ${farmerProfile.state} • Mobile: ${farmerProfile.mobile}`;
  registrationSuccessBox.classList.remove("hidden");
}

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const { isValid, data } = validateRegistrationForm();

  if (!isValid) {
    registrationFeedback.textContent = "Please fix the highlighted fields before continuing.";
    registrationFeedback.classList.add("feedback-error");
    return;
  }

  const isFirstRegistration = !farmerProfile;

  farmerProfile = {
    ...data,
    registeredAt: farmerProfile ? farmerProfile.registeredAt : new Date().toISOString()
  };

  crops.forEach((crop) => {
    if (crop.isUserCrop) {
      crop.farmer = farmerProfile.name;
    }
  });

  if (isFirstRegistration) {
    addActivity(
      "profile",
      `Farmer Registered: ${farmerProfile.name}`,
      `${farmerProfile.village}, ${farmerProfile.district}, ${farmerProfile.state} (+50 reward pts)`
    );
  } else {
    addActivity(
      "profile",
      `Farmer Profile Updated: ${farmerProfile.name}`,
      `${farmerProfile.village}, ${farmerProfile.district}, ${farmerProfile.state}`
    );
  }

  persistAllState();
  syncRegistrationUI();
  renderMarketplace(searchInput.value);
  renderDashboard();
  renderRewards();

  registrationFeedback.classList.remove("feedback-error");
  registrationFeedback.textContent = isFirstRegistration
    ? `Registration successful! Welcome to AgriSetu, ${farmerProfile.name}.`
    : `Farmer profile updated for ${farmerProfile.name}!`;
});

openDashboardBtn.addEventListener("click", () => {
  renderDashboard();
  dashboardSection.scrollIntoView({ behavior: "smooth" });
});

// 10. Buyer Registration Form Validation & Connection to Marketplace / Bidding
const buyerFieldMap = [
  { input: buyerNameInput, errorId: "errorBuyerName" },
  { input: buyerBusinessInput, errorId: "errorBuyerBusiness" },
  { input: buyerMobileInput, errorId: "errorBuyerMobile" },
  { input: buyerCityInput, errorId: "errorBuyerCity" }
];

attachFieldClearListeners(buyerFieldMap, buyerRegFeedback);

function validateBuyerForm() {
  clearFieldErrors(buyerFieldMap, buyerRegFeedback);
  let isValid = true;

  const name = buyerNameInput.value.trim();
  const business = buyerBusinessInput.value.trim();
  const mobile = buyerMobileInput.value.trim().replace(/[\s-]/g, "");
  const city = buyerCityInput.value.trim();

  if (name.length < 2) {
    setFieldError(buyerNameInput, "errorBuyerName", "Enter buyer name (at least 2 characters).");
    isValid = false;
  }

  if (business.length < 2) {
    setFieldError(buyerBusinessInput, "errorBuyerBusiness", "Enter business or store name.");
    isValid = false;
  }

  if (!/^\d{10}$/.test(mobile)) {
    setFieldError(buyerMobileInput, "errorBuyerMobile", "Enter a valid 10-digit mobile number.");
    isValid = false;
  }

  if (city.length < 2) {
    setFieldError(buyerCityInput, "errorBuyerCity", "Enter city or district.");
    isValid = false;
  }

  return {
    isValid,
    data: { name, business, mobile, city }
  };
}

function syncBuyerUI() {
  if (!buyerProfile) {
    buyerSuccessBox.classList.add("hidden");
    marketBuyerStatus.classList.add("hidden");
    activeBidderBanner.textContent =
      "Pick a crop from the dropdown and click the button below to test placing a live bid.";
    return;
  }

  buyerNameInput.value = buyerProfile.name;
  buyerBusinessInput.value = buyerProfile.business;
  buyerMobileInput.value = buyerProfile.mobile;
  buyerCityInput.value = buyerProfile.city;

  buyerSuccessTitle.textContent = `Buyer Registered: ${buyerProfile.name}`;
  buyerSuccessDetail.textContent =
    `${buyerProfile.business}, ${buyerProfile.city} • Mobile: ${buyerProfile.mobile}`;
  buyerSuccessBox.classList.remove("hidden");

  marketBuyerStatus.textContent = `Bidding as: ${buyerProfile.name} (${buyerProfile.business})`;
  marketBuyerStatus.classList.remove("hidden");

  activeBidderBanner.textContent =
    `Active Buyer: ${buyerProfile.name} (${buyerProfile.business}, ${buyerProfile.city}) — click below to place a live bid.`;
}

buyerRegForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const { isValid, data } = validateBuyerForm();

  if (!isValid) {
    buyerRegFeedback.textContent = "Please fix the highlighted fields before continuing.";
    buyerRegFeedback.classList.add("feedback-error");
    return;
  }

  const isFirstBuyer = !buyerProfile;
  buyerProfile = {
    ...data,
    registeredAt: buyerProfile ? buyerProfile.registeredAt : new Date().toISOString()
  };

  addActivity(
    "profile",
    isFirstBuyer
      ? `Buyer Registered: ${buyerProfile.name}`
      : `Buyer Profile Updated: ${buyerProfile.name}`,
    `${buyerProfile.business}, ${buyerProfile.city}`
  );

  persistAllState();
  syncBuyerUI();
  renderDashboard();

  buyerRegFeedback.classList.remove("feedback-error");
  buyerRegFeedback.textContent =
    `Buyer profile saved! ${buyerProfile.name} is now connected to the Marketplace and Live Bidding.`;
});

// 11. Farmer Dashboard Calculations & Rendering
function calculateDashboardMetrics() {
  const totalCrops = crops.length;
  const userCropsCount = crops.filter((crop) => crop.isUserCrop).length;
  const sampleCropsCount = totalCrops - userCropsCount;
  const totalBids = recentBids.length;

  let highestBidEntry = null;
  recentBids.forEach((bid) => {
    if (!highestBidEntry || bid.amount > highestBidEntry.amount) {
      highestBidEntry = bid;
    }
  });

  const openOffers = crops
    .filter((crop) => crop.highestBid > (crop.acceptedBidAmount || 0))
    .map((crop) => {
      const qtyKg = parseQuantityInKg(crop.quantity);
      const totalValue = Math.round(crop.highestBid * qtyKg);
      return {
        crop,
        qtyKg,
        totalValue
      };
    })
    .sort((a, b) => b.totalValue - a.totalValue);

  const bestOffer = openOffers.length > 0 ? openOffers[0] : null;
  const simulatedEarnings = acceptedDeals.reduce((sum, deal) => sum + deal.totalValue, 0);

  const registrationPoints = farmerProfile ? 50 : 0;
  const listingPoints = userCropsCount * 25;
  const bidPoints = totalBids * 10;
  const acceptedPoints = acceptedDeals.length * 40;
  const rewardPoints = registrationPoints + listingPoints + bidPoints + acceptedPoints;

  const spentPoints = claimedRewards.reduce((sum, item) => sum + item.cost, 0);
  const availablePoints = Math.max(0, rewardPoints - spentPoints);

  return {
    totalCrops,
    userCropsCount,
    sampleCropsCount,
    totalBids,
    highestBidEntry,
    bestOffer,
    simulatedEarnings,
    acceptedCount: acceptedDeals.length,
    rewardPoints,
    availablePoints,
    breakdown: {
      registrationPoints,
      listingPoints,
      bidPoints,
      acceptedPoints
    }
  };
}

function acceptCropOffer(cropId) {
  const crop = crops.find((item) => item.id === cropId);
  if (!crop) return;

  if (crop.acceptedBidAmount && crop.highestBid <= crop.acceptedBidAmount) {
    dashOfferFeedback.textContent = `The current bid on ${crop.name} has already been accepted.`;
    return;
  }

  const qtyKg = parseQuantityInKg(crop.quantity);
  const dealValue = Math.round(crop.highestBid * qtyKg);

  crop.acceptedBidAmount = crop.highestBid;

  acceptedDeals.unshift({
    cropId: crop.id,
    cropName: crop.name,
    ratePerKg: crop.highestBid,
    quantity: crop.quantity,
    totalValue: dealValue,
    time: getCurrentTimeLabel()
  });

  addActivity(
    "accepted",
    `Accepted bid on ${crop.name} (${formatINR(dealValue)})`,
    `${crop.quantity} @ ₹${crop.highestBid}/kg (+40 reward pts)`
  );

  persistAllState();
  renderMarketplace(searchInput.value);
  renderDashboard();
  renderRewards();

  dashOfferFeedback.textContent =
    `Accepted ₹${crop.highestBid}/kg for ${crop.name}! Added ${formatINR(dealValue)} to simulated earnings.`;
}

function renderDashboard() {
  if (!farmerProfile) {
    dashboardGate.classList.remove("hidden");
    dashboardContent.classList.add("hidden");
    return;
  }

  dashboardGate.classList.add("hidden");
  dashboardContent.classList.remove("hidden");

  dashAvatar.textContent = farmerProfile.name.charAt(0).toUpperCase();
  dashFarmerName.textContent = farmerProfile.name;
  dashFarmerLocation.textContent =
    `${farmerProfile.village}, ${farmerProfile.district}, ${farmerProfile.state} • Mobile: ${farmerProfile.mobile}`;

  const metrics = calculateDashboardMetrics();

  dashTotalCrops.textContent = metrics.totalCrops;
  dashCropsSub.textContent = `${metrics.userCropsCount} by you • ${metrics.sampleCropsCount} sample`;

  dashTotalBids.textContent = metrics.totalBids;

  if (metrics.highestBidEntry) {
    dashHighestBid.textContent = `₹${metrics.highestBidEntry.amount}/kg`;
    dashHighestBidCrop.textContent = metrics.highestBidEntry.cropName;
  } else {
    dashHighestBid.textContent = "₹0/kg";
    dashHighestBidCrop.textContent = "Place a sample bid to see updates";
  }

  if (metrics.bestOffer) {
    dashBestOffer.textContent = formatINR(metrics.bestOffer.totalValue);
    dashBestOfferSub.textContent =
      `${metrics.bestOffer.crop.name} (${metrics.bestOffer.crop.quantity} @ ₹${metrics.bestOffer.crop.highestBid}/kg)`;
    acceptBestOfferBtn.disabled = false;
    acceptBestOfferBtn.dataset.cropId = String(metrics.bestOffer.crop.id);
  } else {
    dashBestOffer.textContent = "₹0";
    dashBestOfferSub.textContent = "All current offers accepted";
    acceptBestOfferBtn.disabled = true;
    delete acceptBestOfferBtn.dataset.cropId;
  }

  dashEarnings.textContent = formatINR(metrics.simulatedEarnings);
  dashAcceptedCount.textContent =
    `${metrics.acceptedCount} accepted ${metrics.acceptedCount === 1 ? "bid" : "bids"}`;

  dashPoints.textContent = `${metrics.rewardPoints} pts`;
  dashPointsTier.textContent = getRewardTier(metrics.rewardPoints);

  dashOffersList.innerHTML = "";
  crops.forEach((crop) => {
    const qtyKg = parseQuantityInKg(crop.quantity);
    const totalOffer = Math.round(crop.highestBid * qtyKg);
    const isAccepted = crop.acceptedBidAmount && crop.highestBid <= crop.acceptedBidAmount;

    const row = document.createElement("div");
    row.className = "dash-offer-item";

    const info = document.createElement("div");
    info.className = "dash-offer-info";

    const title = document.createElement("strong");
    title.textContent = crop.name;

    const sub = document.createElement("span");
    sub.textContent = `${crop.quantity} • Current Bid: ₹${crop.highestBid}/kg (Expected ₹${crop.expectedPrice}/kg)`;

    info.appendChild(title);
    info.appendChild(sub);

    const actions = document.createElement("div");
    actions.className = "dash-offer-actions";

    const totalSpan = document.createElement("span");
    totalSpan.className = "offer-total";
    totalSpan.textContent = formatINR(totalOffer);

    const acceptBtn = document.createElement("button");
    acceptBtn.type = "button";
    acceptBtn.className = isAccepted ? "btn btn-ghost btn-small" : "btn btn-primary btn-small";
    acceptBtn.textContent = isAccepted ? "Accepted ✓" : "Accept Bid";
    acceptBtn.disabled = Boolean(isAccepted);
    acceptBtn.addEventListener("click", () => {
      acceptCropOffer(crop.id);
    });

    actions.appendChild(totalSpan);
    actions.appendChild(acceptBtn);

    row.appendChild(info);
    row.appendChild(actions);
    dashOffersList.appendChild(row);
  });

  dashActivityList.innerHTML = "";
  if (activityLog.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "activity-item";
    emptyItem.innerHTML =
      "<strong>No activity yet</strong><span>Add a crop or place a sample bid to see live updates.</span>";
    dashActivityList.appendChild(emptyItem);
  } else {
    activityLog.slice(0, 10).forEach((entry) => {
      const li = document.createElement("li");
      li.className = `activity-item activity-${entry.type}`;

      const title = document.createElement("strong");
      title.textContent = entry.title;

      const detail = document.createElement("span");
      detail.textContent = `${entry.detail} • ${entry.time}`;

      li.appendChild(title);
      li.appendChild(detail);
      dashActivityList.appendChild(li);
    });
  }
}

acceptBestOfferBtn.addEventListener("click", () => {
  const cropId = Number(acceptBestOfferBtn.dataset.cropId);
  if (cropId) {
    acceptCropOffer(cropId);
  }
});

editProfileBtn.addEventListener("click", () => {
  syncRegistrationUI();
  document.getElementById("register").scrollIntoView({ behavior: "smooth" });
  farmerNameInput.focus();
});

resetDemoBtn.addEventListener("click", () => {
  try {
    Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
  } catch (err) {
    // Ignore
  }

  farmerProfile = null;
  buyerProfile = null;
  crops = getDefaultCrops();
  recentBids = [];
  acceptedDeals = [];
  activityLog = [];
  claimedRewards = [];

  registrationForm.reset();
  clearFieldErrors(registrationFieldMap, registrationFeedback);
  registrationSuccessBox.classList.add("hidden");

  buyerRegForm.reset();
  clearFieldErrors(buyerFieldMap, buyerRegFeedback);
  buyerSuccessBox.classList.add("hidden");

  farmerForm.reset();
  farmerFeedback.textContent = "";
  buyerFeedback.textContent = "";
  dashOfferFeedback.textContent = "";
  rewardsFeedback.textContent = "";
  searchInput.value = "";

  syncBuyerUI();
  renderMarketplace();
  renderBuyerDropdown();
  renderRecentBids();
  updateStats();
  renderDashboard();
  renderRewards();
  renderMarketInsights();

  document.getElementById("register").scrollIntoView({ behavior: "smooth" });
});

// 12. Farmer Rewards Section Rendering & Claiming
function renderRewards() {
  const metrics = calculateDashboardMetrics();
  const nextTier = getNextTierInfo(metrics.rewardPoints);
  const pct = Math.min(100, Math.round((metrics.rewardPoints / nextTier.target) * 100));

  rewardsTotalPoints.textContent = `${metrics.rewardPoints} pts`;
  rewardsAvailablePoints.textContent = `${metrics.availablePoints} pts`;
  rewardsTierBadge.textContent = getRewardTier(metrics.rewardPoints);
  rewardsProgressLabel.textContent =
    metrics.rewardPoints >= 500
      ? "500+ pts • Top AgriSetu Champion Tier!"
      : `${metrics.rewardPoints} / ${nextTier.target} pts to ${nextTier.label}`;
  rewardsProgressPercent.textContent = `${pct}%`;
  rewardsProgressBar.style.width = `${pct}%`;

  const rules = [
    ["Farmer Registration", `+${metrics.breakdown.registrationPoints} pts`],
    ["Crops Listed", `+${metrics.breakdown.listingPoints} pts`],
    ["Bids Received", `+${metrics.breakdown.bidPoints} pts`],
    ["Accepted Offers", `+${metrics.breakdown.acceptedPoints} pts`]
  ];

  rewardsBreakdown.innerHTML = "";
  rules.forEach(([label, pts]) => {
    const box = document.createElement("div");
    box.className = "reward-rule-box";
    const span = document.createElement("span");
    span.textContent = label;
    const strong = document.createElement("strong");
    strong.textContent = pts;
    box.appendChild(span);
    box.appendChild(strong);
    rewardsBreakdown.appendChild(box);
  });

  rewardsCatalog.innerHTML = "";
  REWARD_CATALOG.forEach((item) => {
    const isClaimed = claimedRewards.some((entry) => entry.id === item.id);
    const canClaim = !isClaimed && metrics.availablePoints >= item.cost;

    const card = document.createElement("div");
    card.className = "reward-item-card";

    const info = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = item.title;
    const desc = document.createElement("span");
    desc.textContent = `${item.description} (${item.cost} pts)`;
    info.appendChild(title);
    info.appendChild(desc);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = isClaimed
      ? "btn btn-ghost btn-small"
      : canClaim
        ? "btn btn-accent btn-small"
        : "btn btn-outline btn-small";
    btn.textContent = isClaimed
      ? "Claimed ✓"
      : canClaim
        ? `Claim (${item.cost} pts)`
        : `Need ${item.cost} pts`;
    btn.disabled = isClaimed || !canClaim;

    btn.addEventListener("click", () => {
      claimReward(item);
    });

    card.appendChild(info);
    card.appendChild(btn);
    rewardsCatalog.appendChild(card);
  });
}

function claimReward(rewardItem) {
  const metrics = calculateDashboardMetrics();
  if (claimedRewards.some((r) => r.id === rewardItem.id)) return;
  if (metrics.availablePoints < rewardItem.cost) {
    rewardsFeedback.textContent = `You need ${rewardItem.cost} available points to claim ${rewardItem.title}.`;
    return;
  }

  claimedRewards.push({
    id: rewardItem.id,
    title: rewardItem.title,
    cost: rewardItem.cost,
    time: getCurrentTimeLabel()
  });

  addActivity(
    "profile",
    `Reward Claimed: ${rewardItem.title}`,
    `Redeemed ${rewardItem.cost} reward pts (demo perk)`
  );

  persistAllState();
  renderRewards();
  renderDashboard();

  rewardsFeedback.textContent = `Claimed "${rewardItem.title}"! Your demo voucher is saved locally.`;
}

// 13. Market Insights (Clearly Labelled Sample Data + Live Bids)
function renderMarketInsights() {
  const list = activeInsightCategory === "all"
    ? crops
    : crops.filter((crop) => (crop.category || "grains") === activeInsightCategory);

  insightsGrid.innerHTML = "";

  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No sample insight items in this category yet.";
    insightsGrid.appendChild(empty);
    return;
  }

  list.forEach((crop) => {
    const mandiAvg = crop.mandiSampleAvg || Math.max(10, Math.round(crop.expectedPrice * 0.94));
    const maxScale = Math.max(mandiAvg, crop.highestBid, 1) * 1.15;
    const mandiPct = Math.round((mandiAvg / maxScale) * 100);
    const livePct = Math.round((crop.highestBid / maxScale) * 100);
    const advantage = crop.highestBid - mandiAvg;
    const demandLabel = crop.demand || "Steady";

    const card = document.createElement("article");
    card.className = "insight-card";

    const top = document.createElement("div");
    top.className = "insight-top";
    const h3 = document.createElement("h3");
    h3.textContent = crop.name;
    const pill = document.createElement("span");
    pill.className = demandLabel === "Rising" || demandLabel === "High Demand"
      ? "trend-pill trend-rising"
      : "trend-pill";
    pill.textContent = `${demandLabel} (Demo)`;
    top.appendChild(h3);
    top.appendChild(pill);

    const bars = document.createElement("div");
    bars.className = "insight-bars";

    const mandiRow = document.createElement("div");
    mandiRow.className = "bar-row";
    mandiRow.innerHTML = `
      <div class="bar-meta"><span>Sample Mandi Avg</span><strong>₹${mandiAvg}/kg</strong></div>
      <div class="bar-track"><div class="bar-fill-mandi" style="width:${mandiPct}%"></div></div>
    `;

    const liveRow = document.createElement("div");
    liveRow.className = "bar-row";
    liveRow.innerHTML = `
      <div class="bar-meta"><span>AgriSetu Live Bid</span><strong>₹${crop.highestBid}/kg</strong></div>
      <div class="bar-track"><div class="bar-fill-live" style="width:${livePct}%"></div></div>
    `;

    bars.appendChild(mandiRow);
    bars.appendChild(liveRow);

    const note = document.createElement("p");
    note.className = "insight-note";
    note.textContent = advantage >= 0
      ? `AgriSetu bid is +₹${advantage}/kg above sample mandi average (${crop.location}).`
      : `Within ₹${Math.abs(advantage)}/kg of sample mandi average (${crop.location}).`;

    const jumpBtn = document.createElement("button");
    jumpBtn.type = "button";
    jumpBtn.className = "btn btn-outline btn-small";
    jumpBtn.textContent = "Bid on This Crop →";
    jumpBtn.addEventListener("click", () => {
      buyerCropSelect.value = String(crop.id);
      updateBuyerPreview();
      document.getElementById("buyer").scrollIntoView({ behavior: "smooth" });
    });

    card.appendChild(top);
    card.appendChild(bars);
    card.appendChild(note);
    card.appendChild(jumpBtn);

    insightsGrid.appendChild(card);
  });
}

insightFilterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeInsightCategory = btn.dataset.category;
    insightFilterButtons.forEach((b) => {
      const isSelected = b === btn;
      b.classList.toggle("active", isSelected);
      b.classList.toggle("btn-primary", isSelected);
      b.classList.toggle("btn-outline", !isSelected);
    });
    renderMarketInsights();
  });
});

// 14. Demo AI Assistant (Offline Rule-Based Assistant Connected to Live State)
function appendAiMessage(sender, text) {
  const msg = document.createElement("div");
  msg.className = sender === "user" ? "ai-msg ai-msg-user" : "ai-msg ai-msg-bot";
  msg.textContent = text;
  aiMessages.appendChild(msg);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

function generateAiReply(questionRaw) {
  const q = questionRaw.trim().toLowerCase();
  const metrics = calculateDashboardMetrics();

  // Check if question mentions a specific crop in our marketplace
  const matchedCrop = crops.find((crop) =>
    q.includes(crop.name.toLowerCase()) ||
    crop.name.toLowerCase().split(" ").some((word) => word.length > 3 && q.includes(word))
  );

  if (matchedCrop) {
    const qtyKg = parseQuantityInKg(matchedCrop.quantity);
    const total = Math.round(matchedCrop.highestBid * qtyKg);
    return `${matchedCrop.name} (${matchedCrop.location}) has an expected price of ₹${matchedCrop.expectedPrice}/kg and a live bid of ₹${matchedCrop.highestBid}/kg. Total offer for ${matchedCrop.quantity} is ${formatINR(total)}.`;
  }

  if (q.includes("reward") || q.includes("point")) {
    return `You currently have ${metrics.rewardPoints} earned reward points (${metrics.availablePoints} available to claim, tier: ${getRewardTier(metrics.rewardPoints)}). You earn +50 pts for farmer registration, +25 pts per crop listed, +10 pts per bid received, and +40 pts per accepted offer!`;
  }

  if (q.includes("best offer") || q.includes("highest") || q.includes("earning")) {
    const bestText = metrics.bestOffer
      ? `Best open offer right now is ${formatINR(metrics.bestOffer.totalValue)} for ${metrics.bestOffer.crop.name} (@ ₹${metrics.bestOffer.crop.highestBid}/kg).`
      : "All current crop offers have been accepted!";
    return `${bestText} Your simulated earnings so far: ${formatINR(metrics.simulatedEarnings)}.`;
  }

  if (q.includes("bid") || q.includes("bidding")) {
    return `Live Bidding is super easy: register as a buyer (optional) in Buyer Registration, pick any crop in the Marketplace or Live Bidding panel, and click "Place Sample Bid (+₹2/kg)". Farmers can then accept bids on their Dashboard!`;
  }

  if (q.includes("register") || q.includes("farmer") || q.includes("buyer")) {
    const farmerStatus = farmerProfile
      ? `Farmer registered as ${farmerProfile.name} (${farmerProfile.village}).`
      : "No farmer profile saved yet.";
    const buyerStatus = buyerProfile
      ? `Buyer registered as ${buyerProfile.name} (${buyerProfile.business}).`
      : "No buyer profile saved yet.";
    return `${farmerStatus} ${buyerStatus} Both profiles save locally in your browser so your Dashboard, Marketplace, and Bidding stay connected.`;
  }

  if (q.includes("kannada") || q.includes("language")) {
    return `AgriSetu supports both English and ಕನ್ನಡ (Kannada)! Use the EN / ಕನ್ನಡ toggle in the top navbar or visit the Language Support section.`;
  }

  return `Demo AI Tip: There are currently ${crops.length} active crops and ${recentBids.length} sample bids placed. Try asking me about a specific crop (like "Basmati Rice" or "Mango"), "best offer", "reward points", or "how bidding works"!`;
}

function initAiChat() {
  aiMessages.innerHTML = "";
  appendAiMessage(
    "bot",
    "Namaste! I am the AgriSetu Demo AI Assistant. Ask me about crop prices, your live dashboard stats, farmer reward points, or how bidding works."
  );
}

aiChatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = aiInput.value.trim();
  if (!query) return;

  appendAiMessage("user", query);
  aiInput.value = "";

  const reply = generateAiReply(query);
  appendAiMessage("bot", reply);
});

quickPromptBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const promptText = btn.dataset.prompt;
    appendAiMessage("user", promptText);
    appendAiMessage("bot", generateAiReply(promptText));
  });
});

aiClearBtn.addEventListener("click", () => {
  initAiChat();
});

// 15. Language Support (English & Kannada)
function applyLanguage(lang) {
  currentLanguage = lang === "kn" ? "kn" : "en";
  const dict = TRANSLATIONS[currentLanguage];

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // Sync navbar buttons & Language Support cards
  navLangEn.classList.toggle("active", currentLanguage === "en");
  navLangKn.classList.toggle("active", currentLanguage === "kn");
  selectLangEnBtn.classList.toggle("active", currentLanguage === "en");
  selectLangKnBtn.classList.toggle("active", currentLanguage === "kn");

  statusEnTag.textContent = currentLanguage === "en" ? "Active" : "Select";
  statusKnTag.textContent = currentLanguage === "kn" ? "ಸಕ್ರಿಯ (Active)" : "ಆಯ್ಕೆಮಾಡಿ";

  saveToStorage(STORAGE_KEYS.LANGUAGE, currentLanguage);
}

[navLangEn, selectLangEnBtn].forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage("en"));
});

[navLangKn, selectLangKnBtn].forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage("kn"));
});

// 16. Farmer Form Submission (Add New Crop)
farmerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("cropName").value.trim();
  const quantity = document.getElementById("cropQuantity").value.trim();
  const location = cropLocationInput.value.trim();
  const expectedPrice = Number(document.getElementById("cropPrice").value);

  if (!name || !quantity || !location || !expectedPrice || expectedPrice <= 0) {
    farmerFeedback.textContent = "Please fill in all fields with valid values.";
    return;
  }

  const newCrop = {
    id: Date.now(),
    name,
    quantity,
    location,
    expectedPrice,
    highestBid: expectedPrice,
    farmer: farmerProfile ? farmerProfile.name : "Local Farmer (You)",
    category: "grains",
    mandiSampleAvg: Math.max(1, Math.round(expectedPrice * 0.95)),
    demand: "Rising",
    isUserCrop: true,
    acceptedBidAmount: 0
  };

  crops.unshift(newCrop);

  addActivity(
    "crop",
    `Listed ${newCrop.name} (${newCrop.quantity})`,
    `${newCrop.location} • Expected ₹${newCrop.expectedPrice}/kg (+25 reward pts)`
  );

  farmerForm.reset();
  if (farmerProfile) {
    cropLocationInput.value = `${farmerProfile.village}, ${farmerProfile.district}, ${farmerProfile.state}`;
  }
  searchInput.value = "";
  farmerFeedback.textContent = `"${newCrop.name}" has been added to the Marketplace and your Dashboard!`;

  persistAllState();
  renderMarketplace();
  renderBuyerDropdown();
  updateStats();
  renderDashboard();
  renderRewards();
  renderMarketInsights();
});

// 17. Buyer Section Event Listeners
buyerCropSelect.addEventListener("change", () => {
  buyerFeedback.textContent = "";
  updateBuyerPreview();
});

sampleBidBtn.addEventListener("click", () => {
  const selectedId = Number(buyerCropSelect.value);
  placeSampleBid(selectedId);
});

// 18. Search Filter Listener
searchInput.addEventListener("input", (event) => {
  renderMarketplace(event.target.value);
});

// 19. Contact Form Demo Handler
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const senderName = document.getElementById("contactName").value.trim();
  contactFeedback.textContent = `Thank you, ${senderName || "friend"}! Your message was received (demo mode).`;
  contactForm.reset();
});

// 20. Initial Render when the page loads
syncRegistrationUI();
syncBuyerUI();
renderMarketplace();
renderBuyerDropdown();
renderRecentBids();
updateStats();
renderDashboard();
renderRewards();
renderMarketInsights();
initAiChat();
applyLanguage(currentLanguage);
