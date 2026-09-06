// ============================================================
// DHAAN — Community Mock Data
// Posts, categories, help requests, and contributor badges
// ============================================================

export const COMMUNITY_CATEGORIES = [
  { id: 'all', label: 'All Posts', labelHi: 'सभी पोस्ट', icon: '📋' },
  { id: 'crop-disease', label: 'Crop & Disease', labelHi: 'फसल और रोग', icon: '🌾' },
  { id: 'irrigation', label: 'Irrigation', labelHi: 'सिंचाई', icon: '💧' },
  { id: 'weather', label: 'Weather', labelHi: 'मौसम', icon: '🌤️' },
  { id: 'insurance', label: 'Insurance', labelHi: 'बीमा', icon: '🛡️' },
  { id: 'crop-growth', label: 'Crop Growth', labelHi: 'फसल विकास', icon: '🌱' },
  { id: 'govt-schemes', label: 'Govt. Schemes', labelHi: 'सरकारी योजनाएं', icon: '🏛️' },
  { id: 'farming-ideas', label: 'Farming Ideas', labelHi: 'कृषि विचार', icon: '💡' },
  { id: 'app-help', label: 'App Help', labelHi: 'ऐप सहायता', icon: '📱' },
  { id: 'general', label: 'General', labelHi: 'सामान्य', icon: '💬' },
];

export const POST_TYPES = [
  { id: 'question', label: 'Question', icon: '❓' },
  { id: 'suggestion', label: 'Suggestion', icon: '💡' },
  { id: 'help', label: 'Help Request', icon: '🆘' },
  { id: 'idea', label: 'Idea', icon: '🌟' },
  { id: 'photo', label: 'Photo', icon: '📷' },
];

export const CONTRIBUTOR_BADGES = {
  helpful: { emoji: '🌱', label: 'Helpful Farmer', threshold: 5 },
  helper: { emoji: '🤝', label: 'Community Helper', threshold: 15 },
  top: { emoji: '⭐', label: 'Top Contributor', threshold: 30 },
};

// ── Community Posts ─────────────────────────────────────────
export const communityPosts = [
  {
    id: 'CP001',
    type: 'question',
    category: 'crop-disease',
    author: { name: 'Ramesh Kumar', farmerId: 'FMR-001', role: 'owner', badge: 'top' },
    title: 'Yellow spots appearing on wheat leaves — what could this be?',
    content: 'I noticed yellow-brown spots on my wheat leaves in the lower canopy. Started 3 days ago. Field is near Varanasi. Could this be yellow rust? What spray should I use?',
    image: '/crops/wheat.jpg',
    likes: 24,
    comments: [
      { id: 'C001', author: 'Sunita Devi', content: 'This looks like yellow rust. I had the same issue last year. Propiconazole spray worked well for me. Apply early morning.', likes: 12, isHelpful: true, time: '2 hours ago' },
      { id: 'C002', author: 'Arjun Singh', content: 'Check with your local KVK (Krishi Vigyan Kendra) for the exact diagnosis. They provide free consultancy.', likes: 8, isHelpful: false, time: '1 hour ago' },
      { id: 'C003', author: 'Priya Verma', content: 'Also make sure your field drainage is good. Excess moisture can worsen fungal infections.', likes: 5, isHelpful: false, time: '45 min ago' },
    ],
    time: '3 hours ago',
    isResolved: false,
  },
  {
    id: 'CP002',
    type: 'suggestion',
    category: 'irrigation',
    author: { name: 'Sunita Devi', farmerId: 'FMR-002', role: 'renter', badge: 'helper' },
    title: 'Drip irrigation saves 40% water — my experience',
    content: 'Switched from flood irrigation to drip this season for my maize field. Water usage dropped by nearly 40% and plant health improved. The initial investment is around ₹18,000/acre but worth it in 2 seasons. Government subsidy covers 55% under PMKSY.',
    image: null,
    likes: 42,
    comments: [
      { id: 'C004', author: 'Ramesh Kumar', content: 'Great suggestion! Which brand of drip system did you install?', likes: 6, isHelpful: false, time: '5 hours ago' },
      { id: 'C005', author: 'Vikram Patel', content: 'I can confirm drip works great for maize. I use Jain Irrigation drip pipes.', likes: 9, isHelpful: true, time: '4 hours ago' },
    ],
    time: '6 hours ago',
    isResolved: false,
  },
  {
    id: 'CP003',
    type: 'idea',
    category: 'farming-ideas',
    author: { name: 'Vikram Patel', farmerId: 'FMR-004', role: 'owner', badge: 'helpful' },
    title: 'Inter-cropping maize with soybean for better soil health',
    content: 'I have been practising inter-cropping for 3 seasons. Growing soybean between maize rows fixes nitrogen in soil and reduces fertilizer costs by ₹2,000-3,000 per acre. Happy to share photos of my field layout.',
    image: '/crops/soybean.jpg',
    likes: 31,
    comments: [
      { id: 'C006', author: 'Sunita Devi', content: 'What spacing do you maintain between maize and soybean rows?', likes: 4, isHelpful: false, time: '1 day ago' },
    ],
    time: '1 day ago',
    isResolved: false,
  },
  {
    id: 'CP004',
    type: 'question',
    category: 'insurance',
    author: { name: 'Meena Kumari', farmerId: 'FMR-005', role: 'renter', badge: null },
    title: 'How long does PMFBY claim settlement take after field inspection?',
    content: 'My field was inspected 3 weeks ago after hailstorm damage. The agent took photos and filed the report. How much more time will it take for the claim to be settled? Anyone with experience?',
    image: null,
    likes: 18,
    comments: [
      { id: 'C007', author: 'Ramesh Kumar', content: 'In my experience, it takes 4-6 weeks after inspection. You can check the status in the Insurance section of this app.', likes: 15, isHelpful: true, time: '12 hours ago' },
      { id: 'C008', author: 'Arjun Singh', content: 'Sometimes it can take up to 8 weeks if they need additional verification. Stay in touch with your agent.', likes: 7, isHelpful: false, time: '10 hours ago' },
    ],
    time: '1 day ago',
    isResolved: false,
  },
  {
    id: 'CP005',
    type: 'photo',
    category: 'crop-growth',
    author: { name: 'Arjun Singh', farmerId: 'FMR-003', role: 'worker', badge: 'helpful' },
    title: 'My sugarcane field is looking amazing this season!',
    content: 'After following the DHAAN advisory to increase irrigation frequency and apply organic mulch, the sugarcane growth has been excellent. Sharing photos from today\'s field visit. The canes are already 8 feet tall!',
    image: '/crops/sugarcane.jpg',
    likes: 56,
    comments: [
      { id: 'C009', author: 'Vikram Patel', content: 'Incredible growth! What variety are you growing?', likes: 3, isHelpful: false, time: '2 days ago' },
      { id: 'C010', author: 'Meena Kumari', content: 'Beautiful! 🌱 How often do you irrigate?', likes: 2, isHelpful: false, time: '2 days ago' },
    ],
    time: '2 days ago',
    isResolved: false,
  },
  {
    id: 'CP006',
    type: 'question',
    category: 'weather',
    author: { name: 'Priya Verma', farmerId: 'FMR-006', role: 'owner', badge: null },
    title: 'Heavy rain forecast for next week — should I harvest wheat early?',
    content: 'IMD says heavy rain next week in eastern UP. My wheat is at grain fill stage. Should I harvest early to prevent damage or wait? Early harvest means lower yield but at least I save something.',
    image: null,
    likes: 33,
    comments: [
      { id: 'C011', author: 'Ramesh Kumar', content: 'If grain moisture is below 20%, you can consider early harvest. Otherwise, the grains won\'t store well. Test with a moisture meter.', likes: 18, isHelpful: true, time: '3 hours ago' },
    ],
    time: '5 hours ago',
    isResolved: false,
  },
  {
    id: 'CP007',
    type: 'suggestion',
    category: 'govt-schemes',
    author: { name: 'Ramesh Kumar', farmerId: 'FMR-001', role: 'owner', badge: 'top' },
    title: 'PM-KISAN 18th installment is out — check your bank account',
    content: 'The 18th installment of ₹2,000 under PM-KISAN scheme has been released. Check your linked bank account. If not received, log in to pmkisan.gov.in and verify your details. The helpline number is 155261.',
    image: null,
    likes: 67,
    comments: [
      { id: 'C012', author: 'Meena Kumari', content: 'Thank you! I just checked and received it. 🙏', likes: 8, isHelpful: false, time: '1 day ago' },
      { id: 'C013', author: 'Arjun Singh', content: 'My payment is showing "FTO Generated". When will it come to bank?', likes: 3, isHelpful: false, time: '23 hours ago' },
    ],
    time: '2 days ago',
    isResolved: false,
  },
];

// ── Help Requests ───────────────────────────────────────────
export const helpRequests = [
  {
    id: 'HR001',
    author: { name: 'Meena Kumari', farmerId: 'FMR-005', role: 'renter' },
    type: 'photo-upload',
    title: 'Cannot upload crop photo — camera not opening',
    description: 'When I tap "Open Camera" in the timeline section, nothing happens. My phone is Samsung Galaxy M12 with Android 13. Please help!',
    status: 'open',
    helpers: [],
    time: '2 hours ago',
  },
  {
    id: 'HR002',
    author: { name: 'Ramu Yadav', farmerId: 'FMR-007', role: 'worker' },
    type: 'phone-problem',
    title: 'Phone camera is broken — need to borrow a phone to upload evidence',
    description: 'My phone\'s rear camera is damaged. I need to upload crop photos for insurance verification but cannot take clear pictures. Is there anyone near Allahabad who can help me take photos?',
    status: 'open',
    helpers: [
      { name: 'Arjun Singh', note: 'I am available this weekend. Contact me at the village market.', time: '1 hour ago' },
    ],
    time: '5 hours ago',
  },
  {
    id: 'HR003',
    author: { name: 'Sunita Devi', farmerId: 'FMR-002', role: 'renter' },
    type: 'app-understanding',
    title: 'How to check insurance claim status in the app?',
    description: 'I filed a claim 2 weeks ago but don\'t know where to check the status in DHAAN app. Can someone guide me step by step?',
    status: 'resolved',
    helpers: [
      { name: 'Ramesh Kumar', note: 'Go to Farmer Portal → Insurance → Your active policy → "Claims" section at the bottom. You\'ll see the status there.', time: '3 hours ago' },
    ],
    time: '1 day ago',
  },
  {
    id: 'HR004',
    author: { name: 'Geeta Devi', farmerId: 'FMR-008', role: 'owner' },
    type: 'internet-problem',
    title: 'Slow internet — photos not uploading in time for verification deadline',
    description: 'I live in a remote area with 2G/3G network. The crop photos are too large to upload. Is there a way to reduce file size or upload when I go to town?',
    status: 'open',
    helpers: [],
    time: '8 hours ago',
  },
];

// ── Top Contributors ────────────────────────────────────────
export const topContributors = [
  { name: 'Ramesh Kumar', farmerId: 'FMR-001', badge: 'top', helpfulAnswers: 34, postsCount: 12, crop: 'Wheat' },
  { name: 'Sunita Devi', farmerId: 'FMR-002', badge: 'helper', helpfulAnswers: 18, postsCount: 8, crop: 'Rice' },
  { name: 'Arjun Singh', farmerId: 'FMR-003', badge: 'helpful', helpfulAnswers: 9, postsCount: 5, crop: 'Sugarcane' },
  { name: 'Vikram Patel', farmerId: 'FMR-004', badge: 'helpful', helpfulAnswers: 7, postsCount: 6, crop: 'Soybean' },
  { name: 'Priya Verma', farmerId: 'FMR-006', badge: null, helpfulAnswers: 3, postsCount: 2, crop: 'Wheat' },
];
