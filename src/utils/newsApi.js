// NewsAPI.org free tier key (replace with your own for production)
// Using a demo/mock approach with GNews API as fallback
const GNEWS_KEY = 'demo'; // Replace with your GNews API key

// We'll use GNews API (free tier available at gnews.io)
// Fallback to mock data if API is unavailable
const BASE_URL = 'https://gnews.io/api/v4';

// Category → GNews topic mapping
const TOPIC_MAP = {
  world: 'world',
  national: 'nation',
  tech: 'technology',
  science: 'science',
  sports: 'sports',
  entertainment: 'entertainment',
};


/**
 * Fetch news by GNews topic
 */
export async function fetchByTopic(topic, max = 12) {
  const gnewsTopic = TOPIC_MAP[topic] || topic;
  const url = `${BASE_URL}/top-headlines?topic=${gnewsTopic}&lang=en&country=in&max=${max}&apikey=${GNEWS_KEY}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const data = await res.json();
  return normalizeArticles(data.articles || [], topic);
}

/**
 * Fetch news by keyword search
 */
export async function fetchByQuery(query, category, max = 12) {
  const url = `${BASE_URL}/search?q=${encodeURIComponent(query)}&lang=en&max=${max}&apikey=${GNEWS_KEY}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const data = await res.json();
  return normalizeArticles(data.articles || [], category);
}

/**
 * Normalize GNews articles to a consistent shape
 */
function normalizeArticles(articles, category) {
  return articles.map(a => ({
    title: a.title,
    description: a.description,
    url: a.url,
    image: a.image,
    publishedAt: a.publishedAt,
    source: a.source?.name,
    category,
  }));
}

// ─── Mock data (used when API quota exhausted / demo mode) ─────────────────
const MOCK_IMAGES = {
  world: [
    'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=600&q=75',
    'https://images.unsplash.com/photo-1591696205602-2f950c417cb9?w=600&q=75',
    'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=75',
    'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=600&q=75',
  ],
  national: [
    'https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=600&q=75',
    'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&q=75',
    'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=600&q=75',
    'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=75',
  ],
  odisha: [
    'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=75',
    'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?w=600&q=75',
    'https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=75',
    'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d6?w=600&q=75',
  ],
  tech: [
    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=75',
    'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=75',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=75',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=75',
  ],
  science: [
    'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=600&q=75',
    'https://images.unsplash.com/photo-1564325724739-bae0bd08762c?w=600&q=75',
    'https://images.unsplash.com/photo-1632516643720-287d0ef51f7a?w=600&q=75',
    'https://images.unsplash.com/photo-1569395557970-9b5a631e2a2c?w=600&q=75',
  ],
};

function mockArticles(category, titles, descriptions) {
  const images = MOCK_IMAGES[category] || MOCK_IMAGES.world;
  return titles.map((title, i) => ({
    title,
    description: descriptions[i] || 'Click to read the full article.',
    url: `https://news.google.com/search?q=${encodeURIComponent(title)}`,
    image: images[i % images.length],
    publishedAt: new Date(Date.now() - i * 3600000).toISOString(),
    source: ['BBC News', 'Reuters', 'The Hindu', 'NDTV', 'Times of India', 'ANI'][i % 6],
    category,
  }));
}

export const MOCK_DATA = {
  world: mockArticles('world',
    [
      'G7 Leaders Agree on New Climate Finance Framework',
      'UN Security Council Calls Emergency Meeting Over Middle East Crisis',
      'NATO Expands Eastern Flank With New Rapid Reaction Force',
      'Global Food Prices Hit Record High Amid Supply Chain Disruptions',
      'China Launches New Space Station Module in Ambitious Mission',
      'European Union Adopts Landmark Digital Rights Charter',
      'South American Nations Form New Trade Alliance',
      'Arctic Ice Levels Reach Historic Low, Scientists Warn',
    ],
    [
      'World leaders gathered in Geneva to finalize a $500 billion climate finance package aimed at helping developing nations transition to clean energy by 2035.',
      'Emergency session convened after escalating tensions in the region, with calls for immediate ceasefire from multiple nations.',
      'The 40,000-strong force can be deployed within 72 hours to any NATO border, officials announced.',
      'Food and Agriculture Organization index surges 18% year-on-year as droughts and conflict disrupt global supply chains.',
      'The Tianlong-3 module docks successfully with Tiangong station, expanding capacity for long-duration missions.',
      'The new charter grants EU citizens the right to algorithmic transparency and data portability across all platforms.',
      'Mercosur Plus bloc launched to boost regional commerce and reduce dependence on US dollar trade.',
      'Sea ice extent in September fell to 3.4 million sq km, the lowest since satellite records began.',
    ]
  ),
  national: mockArticles('national',
    [
      'India\'s GDP Growth Projected at 7.2% for FY2025-26',
      'Parliament Passes Historic Uniform Civil Code Bill',
      'ISRO Successfully Launches Chandrayaan-4 Lunar Mission',
      'New Education Policy 2.0 to Focus on AI and Coding Skills',
      'Supreme Court Delivers Landmark Verdict on Digital Privacy',
      'India Signs Semiconductor Pact with Japan and South Korea',
      'Vande Bharat Express Network Expands to 200 Routes',
      'PM Launches ₹10 Lakh Crore Infrastructure Development Plan',
    ],
    [
      'Finance Ministry projects robust 7.2% growth driven by manufacturing, infrastructure investment, and services exports.',
      'After years of debate, both houses passed the UCC with strong majority, to be implemented from 2026.',
      'The fourth lunar mission aims to bring back samples from the lunar south pole region within 14 months.',
      'National Curriculum Framework update mandates AI literacy and basic coding from Class 6 onwards.',
      'Nine-judge bench unanimously rules that digital data privacy is a fundamental right under Article 21.',
      'Trilateral agreement covers chip design, fabrication technology transfer, and building 5 new fabs in India.',
      'Railway Ministry announces expansion connecting 87 new cities to the high-speed rail network by December.',
      'PM Modi inaugurates the VIKSIT BHARAT infrastructure push covering roads, ports, airports, and digital networks.',
    ]
  ),
  odisha: mockArticles('odisha',
    [
      'Puri Jagannath Temple Corridor Development Phase 2 Inaugurated',
      'Odisha Government Launches ₹5000 Crore Industrial Corridor',
      'Konark Sun Temple Receives UNESCO World Heritage Enhancement Grant',
      'CM Announces Free Higher Education for Girls in State',
      'Chilika Lake Flamingo Population Reaches 10-Year High',
      'Bhubaneswar Smart City Project Wins National Award',
      'Odisha Steel Sector to Generate 2 Lakh New Jobs by 2026',
      'KISS University Opens New Campus in Sambalpur',
    ],
    [
      'The second phase of the shrine corridor development opens new pilgrimage routes and devotee facilities around the sacred temple.',
      'New industrial corridor connecting Bhubaneswar to Paradeep Port promises 3 lakh jobs in five years.',
      'UNESCO provides $12 million to restore the 13th-century Sun Temple and improve visitor experience.',
      'Subhadra Yojana 2.0 offers free graduation and postgraduate education for all girls in government colleges.',
      'The flamingo colony at Chilika counted 42,000 birds this season, up from 28,000 last year.',
      'The Ministry of Housing named Bhubaneswar the best-ranked smart city for digital governance and mobility.',
      'New policy framework attracts major steel players including TATA and JSW to expand Odisha capacity.',
      'The new Sambalpur campus will accommodate 5,000 tribal students with full scholarship programs.',
    ]
  ),
  tech: mockArticles('tech',
    [
      'OpenAI Releases GPT-5 with Real-Time Multimodal Reasoning',
      'Apple Vision Pro 2 Launches with Groundbreaking Holographic Display',
      'India\'s Homegrown 5G Chip CHEETAH Enters Mass Production',
      'Google DeepMind Breaks Barrier in Quantum Error Correction',
      'Tesla\'s Optimus Robot Begins Real Factory Floor Deployment',
      'Meta Launches Orion Smart Glasses with Full AR Overlay',
      'Microsoft Azure Offers Free Tier AI Compute to Indian Startups',
      'World\'s First Carbon Nanotube Processor Achieves 3nm Record',
    ],
    [
      'GPT-5 demonstrates real-time reasoning across text, images, audio and video with unprecedented contextual accuracy.',
      'The new headset features holographic projection without requiring screens, using photonic waveguide technology.',
      'India\'s indigenously designed 5G modem chip enters volume manufacturing at TATA Electronics fab in Gujarat.',
      'New quantum error correction algorithm reduces fault rate by 90%, bringing reliable quantum computing closer.',
      'Optimus Gen 3 robots handle assembly line tasks at Fremont factory with 98.7% task completion rate.',
      'The glasses project full AR overlays via a neural interface wristband, no hand gestures required.',
      'Microsoft\'s Startup Hub India offers $50,000 in Azure credits to AI foundation model developers.',
      'Stanford team fabricates a carbon nanotube processor equivalent to 3nm silicon, consuming 40% less power.',
    ]
  ),
  science: mockArticles('science',
    [
      'Scientists Discover Evidence of Liquid Water Ocean on Jupiter\'s Moon Europa',
      'CERN Detects New Particle That Could Rewrite Standard Model',
      'First Complete Human Brain Connectome Map Published',
      'James Webb Telescope Finds Potential Biosignatures on Exoplanet K2-18b',
      'AI Model Predicts Protein Structures with Atom-Level Precision',
      'First Gene-Editing Therapy for Sickle Cell Disease Cleared Worldwide',
      'Scientists Develop Room-Temperature Superconductor Material',
      'Fossil Discovery Reveals Missing Link in Human Evolution',
    ],
    [
      'Europa Clipper data confirms a subsurface ocean with 100x Earth\'s liquid water, raising hopes for extraterrestrial life.',
      'The X-boson particle, detected at Run 4 collisions, doesn\'t fit any existing theoretical model.',
      'The 130-terabyte connectome maps 86 billion neurons and 100 trillion synaptic connections in full detail.',
      'JWST detects dimethyl sulfide, a molecule only known to be produced by living organisms, in K2-18b\'s atmosphere.',
      'AlphaFold 3 achieves sub-ångström accuracy in predicting all protein-ligand interactions, transforming drug discovery.',
      'Casgevy, a CRISPR-based therapy, receives regulatory approval in 15 countries after dramatically reducing crises.',
      'Room-temp superconductor LuHNx verified by three independent labs, potentially revolutionizing power transmission.',
      'Homo naledi fossils dated to 250,000 years ago show evidence of symbolic burial practices.',
    ]
  ),
};
