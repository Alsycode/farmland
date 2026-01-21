import React from 'react';

/**
 * Terms & Conditions Page
 * Redesign aligned with Explore / Listing pages
 * Philosophy: Organic minimalism, calm farmland theme, premium legal layout
 */

const TERMS_HTML = `
  <div class="section">
    <p class="intro">
      <strong>Welcome to myFarmland Pvt. Ltd.</strong><br/>
      By accessing or using our platform, you agree to comply with and be bound by the
      following terms and conditions. Please read them carefully before proceeding.
    </p>
  </div>

  <div class="section">
    <h2 class="section-title">1. General Disclaimer</h2>
    <div class="divider"></div>
    <p class="content">
      myFarmland Pvt. Ltd. provides an online platform to connect property seekers,
      providers, and related service providers. While we strive to ensure accurate and
      reliable information, the content and listings on our platform are provided for
      reference purposes only.
    </p>
    <p class="content">
      Users are advised to independently verify all information before making decisions.
      myFarmland Pvt. Ltd. does not offer professional advice or guarantee the accuracy,
      authenticity, or reliability of any user-submitted content.
    </p>
  </div>

  <div class="section">
    <h2 class="section-title">2. User Responsibilities</h2>
    <div class="divider"></div>
    <ul class="content-list">
      <li>Users must exercise caution and due diligence when engaging with other users.</li>
      <li>Compliance with all applicable laws and regulations is the sole responsibility of the user.</li>
      <li>myFarmland Pvt. Ltd. is not liable for any financial, legal, or transactional obligations between users.</li>
    </ul>
  </div>

  <div class="section">
    <h2 class="section-title">3. Zero-Brokerage Policy</h2>
    <div class="divider"></div>
    <p class="content">
      myFarmland Pvt. Ltd. follows a zero-brokerage model. However, we do not evaluate
      financial capability or legality of transactions conducted on the platform.
    </p>
  </div>

  <div class="section">
    <h2 class="section-title">4. Limitation of Liability</h2>
    <div class="divider"></div>
    <ul class="content-list">
      <li>No liability for errors, delays, interruptions, or inaccuracies.</li>
      <li>No responsibility for network, server, or technical failures.</li>
      <li>No liability for damages arising from use of the platform.</li>
      <li>No guarantee of virus-free systems or third-party links.</li>
    </ul>
  </div>

  <div class="section">
    <h2 class="section-title">5. User-Generated Content</h2>
    <div class="divider"></div>
    <ul class="content-list">
      <li>myFarmland Pvt. Ltd. does not control user-generated content.</li>
      <li>Users assume full responsibility for postings and communications.</li>
    </ul>
  </div>

  <div class="section">
    <h2 class="section-title">6. Transactions & Relationships</h2>
    <div class="divider"></div>
    <ul class="content-list">
      <li>No intermediary role assumed by myFarmland Pvt. Ltd.</li>
      <li>No guarantee of transaction completion.</li>
      <li>Users must independently verify other parties.</li>
    </ul>
  </div>

  <div class="section">
    <h2 class="section-title">7. Privacy & Security</h2>
    <div class="divider"></div>
    <ul class="content-list">
      <li>Reasonable measures are taken to protect user data.</li>
      <li>No absolute guarantee against unauthorized access.</li>
    </ul>
  </div>

  <div class="section">
    <h2 class="section-title">8. No Warranty</h2>
    <div class="divider"></div>
    <p class="content">
      Services are provided on an “as-is” basis without warranties of any kind,
      including uninterrupted availability.
    </p>
  </div>

  <div class="section">
    <h2 class="section-title">9. Intellectual Property</h2>
    <div class="divider"></div>
    <ul class="content-list">
      <li>All platform content is owned by myFarmland Pvt. Ltd.</li>
      <li>Unauthorized use is strictly prohibited.</li>
    </ul>
  </div>

  <div class="section">
    <h2 class="section-title">10. Modifications</h2>
    <div class="divider"></div>
    <p class="content">
      Terms may be modified without prior notice. Continued use implies acceptance.
    </p>
  </div>

  <div class="section">
    <h2 class="section-title">11. Governing Law</h2>
    <div class="divider"></div>
    <p class="content">
      Governed by Indian law. Jurisdiction lies with courts in Bangalore, Karnataka.
    </p>
  </div>

  <div class="section">
    <p class="closing">
      By using myFarmland Pvt. Ltd., you acknowledge and agree to these terms.
    </p>
  </div>
`;

export default function TermsAndConditions() {
  return (
    <div className="bg-emerald-50">

      {/* HERO */}
      <section
        className="relative h-[300px] flex items-end"
        style={{
          backgroundImage: "url('/Farmland-Ownership.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-emerald-900/60" />
        <div className="relative max-w-7xl mx-auto px-6 pb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-emerald-100/80">
            Legal & Compliance
          </p>
          <h1 className="mt-2 text-4xl md:text-5xl font-semibold text-white">
            Terms & Conditions
          </h1>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div
            className="
              bg-white rounded-3xl p-8 md:p-12
              shadow-sm hover:shadow-md transition
              border border-emerald-100
            "
          >
            {/* META */}
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-emerald-100">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                  myFarmland Pvt. Ltd.
                </p>
                <p className="mt-1 text-sm text-emerald-600">
                  Last updated: 18 December 2025
                </p>
              </div>
              <span className="
                inline-flex items-center rounded-full
                border border-emerald-200
                px-4 py-1.5 text-xs font-medium
                text-emerald-800 bg-emerald-50
              ">
                Legal · Terms of Use
              </span>
            </div>

            {/* LEGAL CONTENT */}
            <div
              className="
                prose max-w-none
                prose-p:my-0
                [&_.section]:mb-10
                [&_.section-title]:text-2xl
                [&_.section-title]:font-semibold
                [&_.section-title]:text-emerald-900
                [&_.divider]:h-px
                [&_.divider]:w-full
                [&_.divider]:bg-gradient-to-r
                [&_.divider]:from-transparent
                [&_.divider]:via-emerald-200
                [&_.divider]:to-transparent
                [&_.divider]:my-5
                [&_.content]:text-base
                [&_.content]:leading-relaxed
                [&_.content]:text-emerald-800
                [&_.content-list]:space-y-3
                [&_.content-list_li]:text-base
                [&_.content-list_li]:text-emerald-800
                [&_.content-list_li]:before:content-['•']
                [&_.content-list_li]:before:mr-3
                [&_.content-list_li]:before:text-emerald-500
                [&_.intro]:text-lg
                [&_.intro]:font-medium
                [&_.intro]:text-emerald-900
                [&_.closing]:mt-14
                [&_.closing]:pt-8
                [&_.closing]:border-t
                [&_.closing]:border-emerald-100
                [&_.closing]:text-lg
                [&_.closing]:font-semibold
                [&_.closing]:text-emerald-900
              "
            >
              <div dangerouslySetInnerHTML={{ __html: TERMS_HTML }} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
