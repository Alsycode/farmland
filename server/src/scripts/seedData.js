// path: src/scripts/seedData.js
const SPP_DESCRIPTION_HTML = `
  <div class="section intro-section">
    <h1 class="main-title">🌿 Sai Properties and Projects (SPP)</h1>
    <p class="intro-text">
      ISO 9001:2016 certified company with 18 years of proven excellence in commercial development 
      and specialized Red Sandalwood plantations.
    </p>
  </div>

  <div class="section">
    <h2 class="section-title">Our Expertise & Scale</h2>
    <div class="divider"></div>
    <ul class="stats-grid">
      <li><strong>Total Experience:</strong> 18 years in commercial development, 8 years in Red Sandalwood</li>
      <li><strong>Completed Ventures:</strong> 53 projects successfully delivered</li>
      <li><strong>Total Acreage:</strong> 4,421+ acres developed</li>
      <li><strong>Customer Base:</strong> 13,500+ satisfied customers</li>
      <li><strong>Plantation Volume:</strong> 16 lakh+ Red Sandalwood saplings planted</li>
    </ul>
  </div>

  <div class="section">
    <h2 class="section-title">🌳 The Red Sandalwood Advantage</h2>
    <div class="divider"></div>
    <ul class="feature-list">
      <li><strong>Organic Farming:</strong> 100% organic methods to protect land fertility</li>
      <li><strong>Prime Location:</strong> Red soils surrounded by Seshachalam & Nalamalla forest ranges</li>
      <li><strong>Venture Districts:</strong> Prakasam, Nellore, Kadapa, Ananthapur</li>
      <li><strong>Land Authenticity:</strong> 100% normal lands with 100+ years ownership history</li>
    </ul>
  </div>

  <div class="section">
    <h2 class="section-title">💰 Investment Details & Returns</h2>
    <div class="divider"></div>
    
    <div class="pricing-table-container">
      <table class="pricing-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Pricing</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>One Acre</td>
            <td>₹34 Lakhs</td>
          </tr>
          <tr>
            <td>Five Acres</td>
            <td>₹1.7 Crore</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 class="subsection-title">Return Projections</h3>
    <ul class="feature-list">
      <li><strong>10-Year Return:</strong> Up to ₹12 Crores per acre</li>
      <li><strong>5-Year Resale:</strong> 3× original investment</li>
    </ul>
  </div>

  <div class="section">
    <h2 class="section-title">📄 Ownership & Documentation</h2>
    <div class="divider"></div>
    <ul class="docs-list">
      <li>✓ Original land documents</li>
      <li>✓ Lease agreement with SPP</li>
      <li>✓ 100-year ownership document trail</li>
    </ul>
  </div>

  <div class="section">
    <h3 class="subsection-title">Profit Sharing Model</h3>
    <div class="divider small"></div>
    <div class="profit-sharing">
      <div class="profit-item">
        <span class="profit-label">Owner:</span>
        <span class="profit-value">60%</span>
      </div>
      <div class="profit-item">
        <span class="profit-label">Company:</span>
        <span class="profit-value">40%</span>
      </div>
    </div>
  </div>

  <div class="section">
    <h3 class="subsection-title">Future Vision</h3>
    <div class="divider small"></div>
    <p class="vision-text">
      Establishing Red Sandalwood processing factory in Nandyala and producing high-value 
      byproducts like premium oil extracts.
    </p>
  </div>
`;
const BASIC_PACKAGE = {
  packageName: 'Basic',
  visibility: {
    priorityRank: 0,
    showOnHomepage: false,
    featured: false
  },
  permissions: {
    showVideo: false,
    showContact: false,
    showExactLocation: false
  }
};

const PREMIUM_PACKAGE = {
  packageName: 'Premium',
  visibility: {
    priorityRank: 100,
    showOnHomepage: true,
    featured: true
  },
  permissions: {
    showVideo: true,
    showContact: true,
    showExactLocation: true
  }
};

module.exports = {
  users: [
    {
      name: 'Admin User',
      email: 'admin@example.com',
      password: process.env.SEED_ADMIN_PASSWORD || 's',
      role: 'admin'
    },
    {
      name: 'Manager User',
      email: 'manager@example.com',
      password: process.env.SEED_MANAGER_PASSWORD || 'ManagerPass123!',
      role: 'manager'
    },
    {
      name: 'Alice Farmer',
      email: 'alice@example.com',
      password: process.env.SEED_USER_PASSWORD || 'UserPass123!',
      role: 'user'
    },
    {
      name: 'Bob Buyer',
      email: 'bob@example.com',
      password: process.env.SEED_USER_PASSWORD || 'UserPass123!',
      role: 'user'
    }
  ],
  packages: [
  {
    name: 'Basic',
    description: 'Basic visibility for farmland listings',
    price: 0,
    durationDays: 30,
    isActive: true,

    limits: {
      maxImages: 3,
      maxVideos: 0
    },

    features: {
      videoAllowed: false,
      showContact: false,
      showExactLocation: false,
      showDocuments: false,
      analyticsEnabled: false
    },

    visibility: {
      priorityRank: 0,
      showOnHomepage: false,
      featured: false
    }
  },

  {
    name: 'Premium',
    description: 'High visibility listing with video, priority ranking, and direct contact',
    price: 4999,
    durationDays: 90,
    isActive: true,

    limits: {
      maxImages: 10,
      maxVideos: 1
    },

    features: {
      videoAllowed: true,
      showContact: true,
      showExactLocation: true,
      showDocuments: true,
      analyticsEnabled: true
    },

    visibility: {
      priorityRank: 100,
      showOnHomepage: true,
      featured: true
    }
  }
],

properties: [
  {
    title: 'Sunny River Farm',
    slug: 'sunny-river-farm-mandya',

    description: SPP_DESCRIPTION_HTML,

    seoTitle: 'Sunny River Farm for Sale in Mandya | Organic Farmland',
    seoDescription:
      '2.5 acre organic farmland in Mandya with water source and road access. Ideal for farming and long-term investment.',

    price: 8500000,
    area: 2.5,
    unit: 'acre',

    address: 'Green Valley, Mandya District, Karnataka',

    location: {
      type: 'Point',
      coordinates: [76.894684, 12.523731]
    },

    masterPlan: {
      url: 'https://via.placeholder.com/1400x900.png?text=Sunny+River+Farm+Master+Plan'
    },

    descriptionFile: {
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },

    listingType: ['featured', 'trending'],

    highlights: [
      'Clear title & ownership documents',
      'Year-round water source',
      'Motorable road access',
      'Ideal for organic farming'
    ],

    nearby: [
      { label: 'Mandya Town', distance: '8 km' },
      { label: 'NH-275 Highway', distance: '3 km' }
    ],

    amenities: ['water', 'electricity', 'road', 'fencing'],
    facilities: ['Farm management support', 'On-site caretaker'],
    waterSource: ['Borewell', 'Canal'],

    legal: {
      landType: 'Agricultural',
      documentsClear: true,
      ownershipHistoryYears: 100
    },

    idealFor: ['Organic farming', 'Long-term investment'],

    status: 'published',

    images: [{ url: '/Farmland-Ownership.jpg' }],

    videos: [
      { url: 'https://www.youtube.com/watch?v=example1', provider: 'youtube' }
    ],

    packageSnapshot: PREMIUM_PACKAGE
  },

  {
    title: 'Green Horizon Estate',
    slug: 'green-horizon-estate-chikkaballapur',

    description: 'Spacious agricultural land with fertile red soil.',

    seoTitle: 'Green Horizon Estate Farmland in Chikkaballapur',
    seoDescription:
      '4 acre fertile agricultural land in Chikkaballapur with fencing and borewell.',

    price: 12500000,
    area: 4,
    unit: 'acre',

    address: 'Hillview Panchayat, Chikkaballapur',

    location: {
      type: 'Point',
      coordinates: [77.730401, 13.42608]
    },

    masterPlan: {
      url: 'https://via.placeholder.com/1400x900.png?text=Green+Horizon+Estate+Master+Plan'
    },

    descriptionFile: {
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },

    listingType: ['featured'],

    highlights: [
      'Fertile red soil',
      'Clear boundary fencing',
      'Good road connectivity'
    ],

    amenities: ['water', 'road', 'fencing'],
    facilities: ['Caretaker support'],
    waterSource: ['Borewell'],

    legal: {
      landType: 'Agricultural',
      documentsClear: true,
      ownershipHistoryYears: 80
    },

    idealFor: ['Plantation', 'Investment'],

    status: 'published',

    images: [{ url: '/Farmland-Ownership.jpg' }],

    videos: [
      { url: 'https://www.youtube.com/watch?v=example2', provider: 'youtube' }
    ],

    packageSnapshot: PREMIUM_PACKAGE
  },

  {
    title: 'Hillside Orchard',
    slug: 'hillside-orchard-anantapur',

    description: 'Established orchard land with gentle slope.',

    seoTitle: 'Hillside Orchard Land for Sale in Anantapur',
    seoDescription:
      '3.2 acre orchard land in Anantapur with fencing and seasonal water source.',

    price: 12000000,
    area: 3.2,
    unit: 'acre',

    address: 'Hillside Estate, Anantapur',

    location: {
      type: 'Point',
      coordinates: [77.595406, 14.685564]
    },

    masterPlan: {
      url: 'https://via.placeholder.com/1400x900.png?text=Hillside+Orchard+Master+Plan'
    },

    descriptionFile: {
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },

    listingType: ['trending'],

    highlights: [
      'Established fruit orchard',
      'Natural slope for drainage',
      'Internal fencing'
    ],

    amenities: ['fencing'],
    facilities: ['Maintenance support'],
    waterSource: ['Rainwater'],

    legal: {
      landType: 'Agricultural',
      documentsClear: true,
      ownershipHistoryYears: 60
    },

    idealFor: ['Orchard farming'],

    status: 'published',

    images: [{ url: '/Farmland-Ownership.jpg' }],

    packageSnapshot: BASIC_PACKAGE
  },

  {
    title: 'Palm Grove Retreat',
    slug: 'palm-grove-retreat-udupi',

    description: 'Coconut plantation with internal roads.',

    seoTitle: 'Palm Grove Coconut Plantation in Udupi',
    seoDescription:
      '3 acre coconut plantation near Udupi with electricity and internal roads.',

    price: 9800000,
    area: 3,
    unit: 'acre',

    address: 'Coastal Belt Road, Udupi',

    location: {
      type: 'Point',
      coordinates: [74.742142, 13.340881]
    },

    masterPlan: {
      url: 'https://via.placeholder.com/1400x900.png?text=Palm+Grove+Retreat+Master+Plan'
    },

    descriptionFile: {
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },

    listingType: ['featured'],

    highlights: [
      'Established coconut trees',
      'Electricity connection',
      'Good internal roads'
    ],

    amenities: ['water', 'electricity', 'road'],
    facilities: ['Farm supervision'],
    waterSource: ['Open well'],

    legal: {
      landType: 'Agricultural',
      documentsClear: true,
      ownershipHistoryYears: 90
    },

    idealFor: ['Plantation', 'Passive income'],

    status: 'published',

    images: [{ url: '/Farmland-Ownership.jpg' }],

    videos: [
      { url: 'https://www.youtube.com/watch?v=example3', provider: 'youtube' }
    ],

    packageSnapshot: PREMIUM_PACKAGE
  },

  {
    title: 'Forest Edge Plantation',
    slug: 'forest-edge-plantation-kadapa',

    description: 'Plantation land bordering reserve forest.',

    seoTitle: 'Forest Edge Plantation Land in Kadapa',
    seoDescription:
      '5 acre plantation land near forest belt in Kadapa with natural water flow.',

    price: 14500000,
    area: 5,
    unit: 'acre',

    address: 'Forest Border Zone, Kadapa',

    location: {
      type: 'Point',
      coordinates: [78.822, 14.475]
    },

    masterPlan: {
      url: 'https://via.placeholder.com/1400x900.png?text=Forest+Edge+Plantation+Master+Plan'
    },

    descriptionFile: {
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },

    listingType: ['featured', 'trending'],

    highlights: [
      'Forest-facing land',
      'Natural water flow',
      'High long-term appreciation'
    ],

    amenities: ['fencing'],
    facilities: ['Security support'],
    waterSource: ['Stream'],

    legal: {
      landType: 'Agricultural',
      documentsClear: true,
      ownershipHistoryYears: 120
    },

    idealFor: ['Plantation', 'Long-term holding'],

    status: 'published',

    images: [{ url: '/Farmland-Ownership.jpg' }],

    videos: [
      { url: 'https://www.youtube.com/watch?v=example4', provider: 'youtube' }
    ],

    packageSnapshot: PREMIUM_PACKAGE
  },

  {
    title: 'Canal Side Holdings',
    slug: 'canal-side-holdings-kurnool',

    description: 'Productive farmland adjacent to irrigation canal.',

    seoTitle: 'Canal Side Farmland for Sale in Kurnool',
    seoDescription:
      '3.5 acre irrigated farmland in Kurnool next to canal with road access.',

    price: 11000000,
    area: 3.5,
    unit: 'acre',

    address: 'Canal Bank, Kurnool',

    location: {
      type: 'Point',
      coordinates: [78.0498, 15.824]
    },

    masterPlan: {
      url: 'https://via.placeholder.com/1400x900.png?text=Canal+Side+Holdings+Master+Plan'
    },

    descriptionFile: {
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },

    listingType: ['featured'],

    highlights: [
      'Canal irrigation',
      'Fertile soil',
      'Easy road access'
    ],

    amenities: ['road'],
    facilities: ['Water management support'],
    waterSource: ['Canal'],

    legal: {
      landType: 'Agricultural',
      documentsClear: true,
      ownershipHistoryYears: 70
    },

    idealFor: ['Commercial farming'],

    status: 'published',

    images: [{ url: '/Farmland-Ownership.jpg' }],

    videos: [
      { url: 'https://www.youtube.com/watch?v=example5', provider: 'youtube' }
    ],

    packageSnapshot: PREMIUM_PACKAGE
  },

  {
    title: 'Village Core Farmland',
    slug: 'village-core-farmland-ramanagara',

    description: 'Accessible farmland within village limits.',

    seoTitle: 'Village Core Farmland in Ramanagara',
    seoDescription:
      '1.8 acre farmland within village limits in Ramanagara with utilities.',

    price: 6800000,
    area: 1.8,
    unit: 'acre',

    address: 'Main Village Street, Ramanagara',

    location: {
      type: 'Point',
      coordinates: [77.28176, 12.72031]
    },

    masterPlan: {
      url: 'https://via.placeholder.com/1400x900.png?text=Village+Core+Farmland+Master+Plan'
    },

    descriptionFile: {
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },

    listingType: ['trending'],

    highlights: [
      'Inside village limits',
      'Electricity available',
      'Good resale potential'
    ],

    amenities: ['water', 'electricity', 'road'],
    facilities: ['Local caretaker'],
    waterSource: ['Borewell'],

    legal: {
      landType: 'Agricultural',
      documentsClear: true,
      ownershipHistoryYears: 50
    },

    idealFor: ['Small farming', 'Weekend farming'],

    status: 'published',

    images: [{ url: '/Farmland-Ownership.jpg' }],

    packageSnapshot: BASIC_PACKAGE
  }
],






  bookings: [],
  favorites: [],

  messages: [
    {
      subject: 'Inquiry about availability',
      content: 'Is the Sunny River Farm available for immediate purchase?'
    },
    {
      subject: 'Request visit',
      content: 'I want to schedule a site visit next week morning.'
    }
  ],

  /* ====================== BLOGS (UPDATED) ====================== */

  blogs: [
    {
  title: 'Beginner’s Guide to Farmland Ownership',

  category: 'Farmland',

  excerpt:
    'Learn the fundamentals of buying and owning farmland in India, from due diligence to long-term value creation.',

  readingTime: '6 Min Read',

  content: `
    <h1>🌿 Sai Properties and Projects (SPP) Overview</h1>

    <p>
      Sai Properties and Projects (SPP) is an ISO 9001:2016 certified company with a proven track record
      in commercial development and a specialized focus on Red Sandalwood plantations.
    </p>

    <h2>Our Expertise & Scale</h2>

    <ul>
      <li><strong>Total Experience:</strong> 18 years in commercial development, with 8 dedicated years in Red Sandalwood cultivation.</li>
      <li><strong>Completed Ventures:</strong> 53 projects successfully completed.</li>
      <li><strong>Total Acreage:</strong> Over 4,421 acres developed.</li>
      <li><strong>Customer Base:</strong> Serving more than 13,500 satisfied customers.</li>
      <li><strong>Plantation Volume:</strong> Over 16 lakh (1.6 million) Red Sandalwood saplings planted across all ventures.</li>
    </ul>

    <h2>🌳 The Red Sandalwood Advantage</h2>

    <p>
      We are fully committed to providing sustainable, excellent, and expert Red Sandalwood plantation
      cultivation through organic farming methods.
    </p>

    <ul>
      <li>
        <strong>Commitment to Organic:</strong>
        We exclusively use organic farming to protect the land, recognizing that this investment
        provides excellent returns as other traditional farmlands are degraded by fertilizer use.
      </li>
      <li>
        <strong>Prime Location:</strong>
        Most of our ventures are situated on red soils surrounded by the rich hilly ranges of the
        Seshachalam and Nalamalla forests.
      </li>
      <li>
        <strong>Venture Districts:</strong>
        Our locations primarily cover Prakasam, Nellore, Kadapa, and Ananthapur districts—areas known
        to produce A or B quality Red Sandalwood output.
      </li>
      <li>
        <strong>Land Authenticity:</strong>
        All lands used for our projects are 100% normal lands exchanged from farmers, with documented
        ownership history spanning hundreds of years.
      </li>
    </ul>

    <h2>💰 Investment Details & Returns</h2>

    <table style="width:100%;border-collapse:collapse;margin:16px 0;">
      <thead>
        <tr>
          <th style="border:1px solid #ccc;padding:8px;text-align:left;">Product</th>
          <th style="border:1px solid #ccc;padding:8px;text-align:left;">Pricing</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="border:1px solid #ccc;padding:8px;">One Acre</td>
          <td style="border:1px solid #ccc;padding:8px;">₹34 Lakhs</td>
        </tr>
        <tr>
          <td style="border:1px solid #ccc;padding:8px;">Five Acres</td>
          <td style="border:1px solid #ccc;padding:8px;">₹1.7 Crore</td>
        </tr>
      </tbody>
    </table>

    <h3>Return & Resale Projections</h3>

    <ul>
      <li>
        <strong>Expected Return (10 Years):</strong>
        A single acre of Red Sandalwood planted land is projected to yield returns of up to ₹12 Crores
        after 10 years.
      </li>
      <li>
        <strong>Resale Option (5 Years):</strong>
        Option to resell the land after 5 years for three times the original purchase price.
      </li>
    </ul>

    <h2>📄 Ownership, Partnership, and Future Plans</h2>

    <h3>Documentation and Ownership</h3>

    <p>Upon 100% payment, the company will provide:</p>

    <ul>
      <li>Original Land Ownership Documents in your name</li>
      <li>Lease Agreement between you and SPP</li>
      <li>Xerox copies of historical land documents tracing ownership over the last 100 years</li>
    </ul>

    <h3>Profit Sharing Model</h3>

    <p>
      SPP manages the land through a Lease Agreement with the owner, operating on a profit-sharing
      basis from the harvest:
    </p>

    <ul>
      <li><strong>Owner's Share:</strong> 60%</li>
      <li><strong>Company's Share:</strong> 40%</li>
    </ul>

    <p>
      <strong>Note:</strong> The company charges no additional amount beyond the prescribed price for
      the total 10 years of maintenance included in the investment.
    </p>

    <h3>Vision and Current Progress</h3>

    <ul>
      <li>
        <strong>Future Goal:</strong>
        Establishing a factory in Nandyala town to create high-value byproducts such as Red Sandalwood oil.
      </li>
      <li>
        <strong>Current Tree Growth:</strong>
        Ventures started in 2017 currently feature trees weighing more than 500 kg. Previous venture
        locations are available for viewing to demonstrate long-term maintenance practices.
      </li>
    </ul>
  `,

  featuredImage: '/Farmland-Ownership.jpg',

  tags: ['farmland', 'ownership', 'beginners', 'investment'],

  author: 'Farmland Team',

  published: true,

  publishedAt: new Date('2024-01-15T10:00:00Z'),

  seoTitle: 'Beginner’s Guide to Farmland Ownership',

  seoDescription:
    'Learn how to buy farmland safely, including due diligence, legal checks, and long-term planning.'
}
,

    {
      title: 'How Managed Farmland Projects Work',

      category: 'Investment',

      excerpt:
        'Managed farmlands allow city buyers to own agricultural land without handling daily operations.',

      readingTime: '5 Min Read',

      content: `
        <p>
          Managed farmland projects are designed for investors who want the
          benefits of land ownership without the burden of daily farming
          operations.
        </p>

        <h2>What Is Managed Farmland?</h2>

        <p>
          In a managed farmland model, you own a specific plot of land while a
          professional team handles farming, irrigation, staffing, and
          compliance.
        </p>

        <blockquote>
          <p>
            “The best investments are those that run quietly in the background.”
          </p>
        </blockquote>

        <h3>Benefits of Managed Farmland</h3>

        <ul>
          <li>Hands-off ownership</li>
          <li>Professional farm management</li>
          <li>Transparent reporting</li>
          <li>Long-term appreciation</li>
        </ul>

        <img
          src="/Farmland-Ownership.jpg"
          alt="Managed farmland"
          style="width:100%;border-radius:16px;margin:24px 0;"
        />

        <p>
          This model works well for urban professionals who want exposure to
          farmland without lifestyle disruption.
        </p>
      `,

      featuredImage: '/Farmland-Ownership.jpg',

      tags: ['managed farmland', 'passive income', 'investment'],

      author: 'Farmland Team',

      published: true,

      publishedAt: new Date('2024-02-01T09:30:00Z'),

      seoTitle: 'How Managed Farmland Projects Work',

      seoDescription:
        'Understand the managed farmland ownership model, benefits, and risks.'
    },

    {
      title: 'Checklist Before Visiting a Farmland Site',

      category: 'Due Diligence',

      excerpt:
        'Use this practical checklist before and during your farmland site visit to avoid costly mistakes.',

      readingTime: '4 Min Read',

      content: `
        <p>
          A farmland site visit is your best opportunity to verify claims made
          in brochures and presentations.
        </p>

        <h2>Before You Visit</h2>

        <ul>
          <li>Review land documents in advance</li>
          <li>Confirm exact plot boundaries</li>
          <li>Check approach roads on maps</li>
        </ul>

        <h2>During the Visit</h2>

        <ul>
          <li>Inspect soil and water sources</li>
          <li>Verify electricity and fencing</li>
          <li>Speak with nearby landowners</li>
        </ul>

        <blockquote>
          <p>
            “Seeing the land in person reveals truths no brochure ever will.”
          </p>
        </blockquote>

        <img
          src="/Farmland-Ownership.jpg"
          alt="Farmland site visit"
          style="width:100%;border-radius:16px;margin:24px 0;"
        />

        <p>
          Document everything with photos and videos so you can make a calm,
          informed decision later.
        </p>
      `,

      featuredImage: '/Farmland-Ownership.jpg',

      tags: ['site visit', 'checklist', 'due diligence'],

      author: 'Farmland Team',

      published: true,

      publishedAt: new Date('2024-03-10T12:00:00Z'),

      seoTitle: 'Farmland Site Visit Checklist',

      seoDescription:
        'A complete farmland site visit checklist covering access, utilities, soil, and documentation.'
    }
  ]
};
