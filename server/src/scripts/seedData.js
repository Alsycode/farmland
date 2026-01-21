// src/scripts/seedData.js

const mongoose = require('mongoose');
const BUILDER_ID = "6969fb3b3066f92d4afc2a4d";

const PREMIUM_PACKAGE_ID = "695795651c82dc86260ec217";
const BASIC_PACKAGE_ID = "695795651c82dc86260ec216";

const FAR_FUTURE = new Date("2026-12-31");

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

// Pre-defined ObjectIds for packages (used in packageSnapshot)
// const BASIC_PACKAGE_ID = new mongoose.Types.ObjectId('670000000000000000000001');
// const PREMIUM_PACKAGE_ID = new mongoose.Types.ObjectId('670000000000000000000002');

const now = Date.now();

module.exports = {
  users: [
    {
      name: 'Admin User',
      email: 'admin@example.com',
      password: process.env.SEED_ADMIN_PASSWORD || 'admin123',
      role: 'admin'
    },
    {
      name: 'Manager User',
      email: 'manager@example.com',
      password: process.env.SEED_MANAGER_PASSWORD || 'manager123',
      role: 'manager'
    },
    {
      name: 'Alice Farmer',
      email: 'alice@example.com',
      password: process.env.SEED_USER_PASSWORD || 'alice123',
      role: 'user'
    },
    {
      name: 'Bob Buyer',
      email: 'bob@example.com',
      password: process.env.SEED_USER_PASSWORD || 'bob123',
      role: 'user'
    }
  ],

  packages: [
    {
      // _id: BASIC_PACKAGE_ID,
      name: 'Basic',
      description: 'Basic visibility for farmland listings',
      price: 0,
      durationDays: 30,
      isActive: true,
      limits: {
        maxImages: 3
      },
      permissions: {
        showVideo: false,
        showContact: false,
        showExactLocation: false
      },
      visibility: {
        priorityRank: 0,
        showOnHomepage: false,
        featured: false
      }
    },
    {
      // _id: PREMIUM_PACKAGE_ID,
      name: 'Premium',
      description: 'High visibility listing with video, priority ranking, and direct contact',
      price: 4999,
      durationDays: 90,
      isActive: true,
      limits: {
        maxImages: 10
      },
      permissions: {
        showVideo: true,
        showContact: true,
        showExactLocation: true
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
  title: "Tea Plantation Estate in Wayanad",
  slug: "tea-plantation-estate-wayanad",
  description: "<p>Large tea plantation estate in Wayanad hills.</p>",

  price: 60000000,
  area: 12,
  unit: "acre",

  address: "Vythiri, Wayanad District, Kerala",
  location: {
    type: "Point",
    coordinates: [76.080956, 11.685357]
  },

  builder: BUILDER_ID,

  images: [
    { url: "/Farmland-Ownership.jpg", alt: "Tea plantation Wayanad" }
  ],

  amenities: ["water", "road"],
  tags: ["tea-plantation", "hill-area"],

  seoTitle: "Tea Plantation Estate in Wayanad",
  seoDescription: "12 acre tea plantation estate in Wayanad hills.",

  legal: {
    landType: "Agricultural",
    documentsClear: true,
    ownershipHistoryYears: 120
  },

  idealFor: ["plantation"],
  facing: "South",
  waterSource: ["stream"],
  roadType: "Tar Road",
  electricityAvailability: true,

  packageSnapshot: {
    packageId: BASIC_PACKAGE_ID,
    name: "Basic",
    visibility: {
      priorityRank: 0,
      showOnHomepage: false,
      featured: false
    },
    permissions: {
      showVideo: false,
      showContact: false,
      showExactLocation: false
    },
    limits: { maxImages: 3 },
    expiresAt: FAR_FUTURE
  },

  status: "published"
},{
  title: "Managed Farm Plots Near Tumkur",
  slug: "managed-farm-plots-tumkur",
  description: "<p>2 acre managed farm plots with professional maintenance.</p>",

  price: 7200000,
  area: 2,
  unit: "acre",

  address: "NH 73, Tumkur District, Karnataka",
  location: {
    type: "Point",
    coordinates: [77.101872, 13.340219]
  },

  builder: BUILDER_ID,

  images: [
    { url: "/Farmland-Ownership.jpg", alt: "Managed farm plots Tumkur" }
  ],

  amenities: ["water", "road", "security"],
  tags: ["managed-farms", "weekend-home"],

  seoTitle: "Managed Farm Plots Near Tumkur",
  seoDescription: "Professionally managed farm plots near Tumkur.",

  legal: {
    landType: "Agricultural",
    documentsClear: true,
    ownershipHistoryYears: 50
  },

  idealFor: ["weekend-home"],
  facing: "East",
  waterSource: ["borewell"],
  roadType: "Tar Road",
  electricityAvailability: true,

  packageSnapshot: {
    packageId: BASIC_PACKAGE_ID,
    name: "Basic",
    visibility: {
      priorityRank: 15,
      showOnHomepage: false,
      featured: false
    },
    permissions: {
      showVideo: false,
      showContact: false,
      showExactLocation: false
    },
    limits: { maxImages: 3 },
    expiresAt: FAR_FUTURE
  },

  status: "published"
},{
  title: "Fertile Agricultural Land in Hassan",
  slug: "fertile-agricultural-land-hassan",
  description: "<p>6 acre fertile agricultural land suitable for mixed farming.</p>",

  price: 27000000,
  area: 6,
  unit: "acre",

  address: "Belur Road, Hassan District, Karnataka",
  location: {
    type: "Point",
    coordinates: [76.099432, 13.006814]
  },

  builder: BUILDER_ID,

  images: [
    { url: "/Farmland-Ownership.jpg", alt: "Fertile land in Hassan" }
  ],

  amenities: ["borewell", "road"],
  tags: ["fertile-soil", "investment"],

  seoTitle: "Agricultural Land for Sale in Hassan",
  seoDescription: "6 acre fertile agricultural land in Hassan district.",

  legal: {
    landType: "Agricultural",
    documentsClear: true,
    ownershipHistoryYears: 65
  },

  idealFor: ["farming", "investment"],
  facing: "North",
  waterSource: ["borewell"],
  roadType: "Tar Road",
  electricityAvailability: true,

  packageSnapshot: {
    packageId: BASIC_PACKAGE_ID,
    name: "Basic",
    visibility: {
      priorityRank: 20,
      showOnHomepage: false,
      featured: false
    },
    permissions: {
      showVideo: false,
      showContact: false,
      showExactLocation: false
    },
    limits: { maxImages: 3 },
    expiresAt: FAR_FUTURE
  },

  status: "published"
},{
  title: "Organic Farmland Near KRS Dam",
  slug: "organic-farmland-near-krs-dam",
  description: "<p>4.5 acre organic farmland close to KRS dam with canal water.</p>",

  price: 22000000,
  area: 4.5,
  unit: "acre",

  address: "KRS Backwaters Road, Mandya District, Karnataka",
  location: {
    type: "Point",
    coordinates: [76.572345, 12.424892]
  },

  builder: BUILDER_ID,

  images: [
    { url: "/Farmland-Ownership.jpg", alt: "Organic farmland near KRS" }
  ],

  amenities: ["canal-water", "electricity", "road"],
  facilities: ["security"],

  listingType: ["featured"],
  tags: ["organic", "investment", "canal-water"],

  seoTitle: "Organic Farmland Near KRS Dam",
  seoDescription: "4.5 acre organic farmland with canal water near KRS dam.",

  highlights: [
    "Canal irrigation",
    "High appreciation zone"
  ],

  legal: {
    landType: "Agricultural",
    documentsClear: true,
    ownershipHistoryYears: 75
  },

  idealFor: ["organic-farming", "investment"],
  facing: "East",
  waterSource: ["canal"],
  roadType: "Tar Road",
  electricityAvailability: true,

  packageSnapshot: {
    packageId: PREMIUM_PACKAGE_ID,
    name: "Premium",
    visibility: {
      priorityRank: 85,
      showOnHomepage: false,
      featured: true
    },
    permissions: {
      showVideo: true,
      showContact: true,
      showExactLocation: true
    },
    limits: { maxImages: 10 },
    expiresAt: FAR_FUTURE
  },

  status: "published"
},{
  title: "Palm Grove Retreat",
  slug: "palm-grove-retreat-udupi",
  description: "<p>Coconut plantation near coastal belt.</p>",

  price: 9800000,
  area: 3,

  address: "Coastal Belt Road, Udupi, Karnataka",
  location: {
    type: "Point",
    coordinates: [74.742142, 13.340881]
  },

  builder: BUILDER_ID,

  images: [
    { url: "/Farmland-Ownership.jpg", alt: "Palm grove retreat" }
  ],

  amenities: ["water", "electricity"],
  tags: ["coconut", "coastal"],

  seoTitle: "Palm Grove Coconut Plantation",
  seoDescription: "Coconut plantation farmland in Udupi.",

  legal: {
    landType: "Agricultural",
    documentsClear: true,
    ownershipHistoryYears: 90
  },

  idealFor: ["plantation"],
  facing: "West",
  waterSource: ["open-well"],
  roadType: "Tar Road",
  electricityAvailability: true,

  packageSnapshot: {
    packageId: BASIC_PACKAGE_ID,
    name: "Basic",
    visibility: {
      priorityRank: 0,
      showOnHomepage: false,
      featured: false
    },
    permissions: {
      showVideo: false,
      showContact: false,
      showExactLocation: false
    },
    limits: { maxImages: 3 },
    expiresAt: FAR_FUTURE
  },

  status: "published"
},
{
  title: "Green Horizon Estate",
  slug: "green-horizon-estate-chikkaballapur",
  description: "<p>4 acre red soil farmland suitable for plantation.</p>",

  price: 12500000,
  area: 4,

  address: "Hillview Panchayat, Chikkaballapur, Karnataka",
  location: {
    type: "Point",
    coordinates: [77.730401, 13.42608]
  },

  builder: BUILDER_ID,

  images: [
    { url: "/Farmland-Ownership.jpg", alt: "Green horizon estate" }
  ],

  amenities: ["water", "road"],
  tags: ["plantation-ready", "red-soil"],

  seoTitle: "Green Horizon Estate Farmland",
  seoDescription: "Fertile red soil farmland in Chikkaballapur.",

  legal: {
    landType: "Agricultural",
    documentsClear: true,
    ownershipHistoryYears: 80
  },

  idealFor: ["plantation"],
  facing: "North",
  waterSource: ["borewell"],
  roadType: "Mud Road",
  electricityAvailability: false,

  packageSnapshot: {
    packageId: BASIC_PACKAGE_ID,
    name: "Basic",
    visibility: {
      priorityRank: 10,
      showOnHomepage: false,
      featured: false
    },
    permissions: {
      showVideo: false,
      showContact: false,
      showExactLocation: false
    },
    limits: { maxImages: 3 },
    expiresAt: FAR_FUTURE
  },

  status: "published"
},{
  title: "Sunny River Farm in Mandya",
  slug: "sunny-river-farm-mandya",
  description: "<p>2.5 acre organic farmland near river belt in Mandya.</p>",

  price: 8500000,
  area: 2.5,
  unit: "acre",

  address: "Green Valley, Mandya District, Karnataka",
  location: {
    type: "Point",
    coordinates: [76.894600, 12.523800]
  },

  builder: BUILDER_ID,

  images: [
    { url: "/Farmland-Ownership.jpg", alt: "Sunny river farm" }
  ],

  amenities: ["water", "electricity", "road"],
  facilities: ["farm-management"],

  listingType: ["trending"],
  tags: ["river-view", "organic", "investment"],

  seoTitle: "Sunny River Farm for Sale in Mandya",
  seoDescription: "Organic farmland with river access in Mandya.",

  highlights: ["Organic-ready land", "Good resale value"],

  legal: {
    landType: "Agricultural",
    documentsClear: true,
    ownershipHistoryYears: 100
  },

  idealFor: ["organic-farming", "investment"],
  facing: "East",
  waterSource: ["canal"],
  roadType: "Tar Road",
  electricityAvailability: true,

  packageSnapshot: {
    packageId: PREMIUM_PACKAGE_ID,
    name: "Premium",
    visibility: {
      priorityRank: 90,
      showOnHomepage: false,
      featured: true
    },
    permissions: {
      showVideo: true,
      showContact: true,
      showExactLocation: true
    },
    limits: { maxImages: 10 },
    expiresAt: FAR_FUTURE
  },

  status: "published"
},{
  title: "Beautiful Riverside Farmland in Mysore",
  slug: "beautiful-riverside-farmland-in-mysore",
  description: "<p>5-acre fertile farmland with river access, borewell and tar road.</p>",

  price: 25000000,
  area: 5,
  unit: "acre",

  address: "Near Nanjangud Road, Mysore District, Karnataka",
  location: {
    type: "Point",
    coordinates: [76.894684, 12.523731]
  },

  builder: BUILDER_ID,

  images: [
    {
      url: "/Farmland-Ownership.jpg",
      alt: "Riverside farmland"
    }
  ],

  videos: [
    { url: "https://www.youtube.com/watch?v=y1F0qpSlhgk", provider: "youtube" }
  ],

  amenities: ["borewell", "electricity", "tar-road", "fencing"],
  facilities: ["farm-house", "security"],

  listingType: ["featured"],
  tags: ["river-view", "organic", "investment"],

  seoTitle: "5 Acre Riverside Farmland for Sale in Mysore",
  seoDescription: "Premium 5 acre agricultural land with river access in Mysore.",

  highlights: [
    "Clear ownership documents",
    "Year-round water source",
    "30ft tar road access"
  ],

  nearby: [
    { label: "Mysore City", distance: "25 km" }
  ],

  legal: {
    landType: "Agricultural",
    documentsClear: true,
    ownershipHistoryYears: 80
  },

  idealFor: ["organic-farming", "investment"],
  facing: "East",
  waterSource: ["borewell", "river"],
  roadType: "Tar Road",
  electricityAvailability: true,

  packageSnapshot: {
    packageId: PREMIUM_PACKAGE_ID,
    name: "Premium",
    visibility: {
      priorityRank: 100,
      showOnHomepage: true,
      featured: true
    },
    permissions: {
      showVideo: true,
      showContact: true,
      showExactLocation: true
    },
    limits: { maxImages: 10 },
    expiresAt: FAR_FUTURE
  },

  status: "published"
}






  ],

  bookings: [
    {
      userEmail: 'alice@example.com',
      propertySlug: 'sunny-river-farm-mandya',
      preferredDate: new Date('2026-01-10T09:00:00Z'),
      preferredTime: 'Morning',
      status: 'confirmed',
      adminProposedDate: new Date('2026-01-12T11:00:00Z'),
      adminProposedTime: '11:00 AM',
      respondedAt: new Date('2026-01-05T10:30:00Z')
    },
    {
      userEmail: 'bob@example.com',
      propertySlug: 'green-horizon-estate-chikkaballapur',
      preferredDate: new Date('2026-01-15T10:00:00Z'),
      preferredTime: 'Forenoon',
      status: 'pending'
    }
  ],

  favorites: [],

  messages: [
    {
      bookingRef: 'sunny-river-farm-mandya|alice@example.com',
      fromEmail: 'alice@example.com',
      toRole: 'admin',
      content: 'I would like to visit the property sometime next week morning.'
    },
    {
      bookingRef: 'sunny-river-farm-mandya|alice@example.com',
      fromRole: 'admin',
      toEmail: 'alice@example.com',
      content: 'Sure. Visit confirmed for 12 Jan at 11:00 AM.'
    },
    {
      bookingRef: 'green-horizon-estate-chikkaballapur|bob@example.com',
      fromEmail: 'bob@example.com',
      toRole: 'admin',
      content: 'Is it possible to schedule a site visit next week?'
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
