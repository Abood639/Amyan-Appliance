export const pages = {
  home: `
    <!-- HERO SECTION -->
    <section class="hero">
      <div class="container hero__grid">
        <div class="hero__content">
          <div class="section__tag" style="margin-bottom: 1.5rem;">
            <span class="badge-dot" style="display:inline-block; margin-right: 8px;"></span>
            Expert repair. Same-day service.
          </div>
          <h1 class="hero__title">Appliance repair, <br><span class="highlight">made simple.</span></h1>
          <p class="hero__desc">
            Whether your refrigerator is leaking, your dryer won't spin, or your oven won't heat, Amyan Appliance Service offers clear guidance and transparent flat-rates.
          </p>
          <div class="hero__ctas">
            <a href="#contact" data-route="contact" class="btn btn--primary">Book Service</a>
            <a href="tel:+17273866594" class="btn btn--secondary">Call Technician</a>
          </div>
          <div class="hero__trust">
            <div class="hero__stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <span class="hero__trust-text">Rated 4.9/5 stars by Florida homeowners</span>
          </div>
        </div>
        <!-- HERO ILLUSTRATION -->
        <div class="hero__visual-image">
          <img src="/hero_appliance.png" alt="Premium Appliance Repair" class="hero__image">
        </div>
      </div>
    </section>

    <!-- TRUST BAR -->
    <section class="trust-bar">
      <div class="container trust-bar__container">
        <p style="font-size: 0.85rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); margin-bottom: 0;">Servicing all major brands</p>
        <div class="trust-bar__marquee">
          <div class="trust-bar__track">
            <span class="trust-logo">GE Appliances</span>
            <span class="trust-logo">Maytag</span>
            <span class="trust-logo">Electrolux</span>
            <span class="trust-logo">Haier</span>
            <span class="trust-logo">LG</span>
            <span class="trust-logo">Frigidaire</span>
            <span class="trust-logo">Samsung</span>
            <span class="trust-logo">Whirlpool</span>
            <span class="trust-logo">KitchenAid</span>
            <span class="trust-logo">JennAir</span>
            <span class="trust-logo">Amana</span>
            <span class="trust-logo">Fisher & Paykel</span>
          </div>
          <div class="trust-bar__track" aria-hidden="true">
            <span class="trust-logo">GE Appliances</span>
            <span class="trust-logo">Maytag</span>
            <span class="trust-logo">Electrolux</span>
            <span class="trust-logo">Haier</span>
            <span class="trust-logo">LG</span>
            <span class="trust-logo">Frigidaire</span>
            <span class="trust-logo">Samsung</span>
            <span class="trust-logo">Whirlpool</span>
            <span class="trust-logo">KitchenAid</span>
            <span class="trust-logo">JennAir</span>
            <span class="trust-logo">Amana</span>
            <span class="trust-logo">Fisher & Paykel</span>
          </div>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section class="section">
      <div class="container">
        <div class="section__header text-center">
          <span class="section__tag">Tailored Repair Plans</span>
          <h2 class="section__title">Solutions for every appliance</h2>
          <p>We provide straightforward repair options to meet the needs of Florida homeowners.</p>
        </div>

        <div class="grid-3">
          <div class="card">
            <div class="card__icon">
              <!-- Refrigerator Icon -->
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" stroke-width="2"/>
                <line x1="5" y1="9" x2="19" y2="9" stroke="currentColor" stroke-width="2"/>
                <line x1="9" y1="5" x2="9" y2="7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <line x1="9" y1="12" x2="9" y2="16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <h3 class="card__title">Refrigeration</h3>
            <p class="card__desc">Navigating a broken fridge doesn't have to be stressful. We simplify compressor swaps, ice maker fixes, and seal replacements.</p>
            <a href="#services" data-route="services" class="card__link">Explore Refrigeration <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>

          <div class="card">
            <div class="card__icon">
              <!-- Oven/Stove Icon -->
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" stroke-width="2"/>
                <circle cx="12" cy="14" r="4" stroke="currentColor" stroke-width="2"/>
                <circle cx="8" cy="7" r="1" fill="currentColor"/>
                <circle cx="12" cy="7" r="1" fill="currentColor"/>
                <circle cx="16" cy="7" r="1" fill="currentColor"/>
                <line x1="4" y1="10" x2="20" y2="10" stroke="currentColor" stroke-width="2"/>
              </svg>
            </div>
            <h3 class="card__title">Cooking Appliances</h3>
            <p class="card__desc">Secure peace of mind for your kitchen. Get straightforward repairs for ovens, ranges, and cooktops, including igniters and heating elements.</p>
            <a href="#services" data-route="services" class="card__link">Compare Cooking Repairs <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>

          <div class="card">
            <div class="card__icon">
              <!-- Washer/Dryer Icon -->
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" stroke-width="2"/>
                <circle cx="12" cy="13" r="5" stroke="currentColor" stroke-width="2"/>
                <circle cx="12" cy="13" r="2" fill="currentColor"/>
                <line x1="5" y1="7" x2="19" y2="7" stroke="currentColor" stroke-width="2"/>
                <circle cx="16" cy="5" r="1" fill="currentColor"/>
              </svg>
            </div>
            <h3 class="card__title">Laundry Systems</h3>
            <p class="card__desc">Keep your household running smoothly with robust washer and dryer repair packages. We customize solutions to fit your budget and needs.</p>
            <a href="#services" data-route="services" class="card__link">Explore Laundry Plans <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>
        </div>
      </div>
    </section>

    <!-- PROCESS SLIDER -->
    <section class="section section--bg">
      <div class="container">
        <div class="section__header text-center">
          <span class="section__tag">Simple Process</span>
          <h2 class="section__title">Getting repaired in three steps</h2>
          <p>We've stripped away the complexity to make securing a repair quick, clean, and worry-free.</p>
        </div>

        <div class="slider" id="process-slider">
          <div class="slider__grid">
            <div class="slider__content">
              <div class="stepper">
                <div class="stepper__line"><div class="stepper__progress" id="stepper-progress-bar"></div></div>
                <div class="stepper__step stepper__step--active" data-slide="0">
                  <span class="stepper__num">1</span><span class="stepper__label">Consultation</span>
                </div>
                <div class="stepper__step" data-slide="1">
                  <span class="stepper__num">2</span><span class="stepper__label">Diagnose</span>
                </div>
                <div class="stepper__step" data-slide="2">
                  <span class="stepper__num">3</span><span class="stepper__label">Repaired</span>
                </div>
              </div>

              <div class="slider__slide slider__slide--active" data-step="0">
                <h3 class="slider__title">1. Schedule Consultation</h3>
                <p class="slider__desc">Connect with our dispatcher to schedule a convenient time for an expert technician to review your appliance issues.</p>
              </div>
              <div class="slider__slide" data-step="1">
                <h3 class="slider__title">2. Diagnose & Quote</h3>
                <p class="slider__desc">We analyze the problem directly at your home and identify the necessary parts, providing a competitive, flat-rate quote.</p>
              </div>
              <div class="slider__slide" data-step="2">
                <h3 class="slider__title">3. Repair & Guarantee</h3>
                <p class="slider__desc">We finalize the repair, often on the same day, ensuring your appliance is fully functional and backed by our warranty.</p>
              </div>

              <div class="slider__nav">
                <button class="slider__btn" id="slider-prev" disabled aria-label="Previous step">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 18L9 12L15 6"/></svg>
                </button>
                <button class="slider__btn" id="slider-next" aria-label="Next step">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 5L15 12L9 19"/></svg>
                </button>
              </div>
            </div>

            <div class="slider__visual">
              <div class="slider__visual-card">
                <strong>Seamless scheduling</strong>
                <p style="font-size: 0.85rem; color: rgba(255,255,255,0.7); margin-top: 4px;">Direct connection with local technicians in your area.</p>
              </div>
              <div class="slider__visual-card" style="border-left-color: var(--text-light);">
                <strong>Zero hidden fees</strong>
                <p style="font-size: 0.85rem; color: rgba(255,255,255,0.7); margin-top: 4px;">Get straightforward pricing before any work begins.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section">
      <div class="container">
        <div class="section__header text-center">
          <span class="section__tag">Client Reviews</span>
          <h2 class="section__title">What our community says</h2>
          <p>Real repair stories from homeowners across Pinellas County.</p>
        </div>

        <div class="grid-3">
          <div class="card">
            <div class="hero__stars" style="margin-bottom: 16px;">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p class="card__desc">"When my fridge stopped cooling, I was overwhelmed. The technician at Amyan walked me through the repair and cleared up all the confusion in 15 minutes."</p>
            <div><strong>Arthur K.</strong><p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 2px;">Refrigerator Repair</p></div>
          </div>
          <div class="card">
            <div class="hero__stars" style="margin-bottom: 16px;">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p class="card__desc">"Finding someone to fix our oven before the holidays was quick and painless. Rates were exactly what was quoted, no hidden fees."</p>
            <div><strong>Maria S.</strong><p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 2px;">Oven Repair</p></div>
          </div>
          <div class="card">
            <div class="hero__stars" style="margin-bottom: 16px;">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p class="card__desc">"We set up a service call for our washer. The team was professional, arrived on time, and the price fit our budget perfectly."</p>
            <div><strong>David L.</strong><p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 2px;">Washer Repair</p></div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section section--bg">
      <div class="container">
        <div class="section__header text-center">
          <span class="section__tag">Questions & Answers</span>
          <h2 class="section__title">Frequently asked questions</h2>
          <p>Everything you need to know about our repair processes and policies.</p>
        </div>

        <div class="accordion" id="faq-accordion">
          <div class="accordion__item">
            <button class="accordion__header">Do you offer same-day service? <span class="accordion__icon"></span></button>
            <div class="accordion__content"><div class="accordion__content-inner">Yes, we strive to provide same-day service for most repair calls in our service area, depending on technician availability.</div></div>
          </div>
          <div class="accordion__item">
            <button class="accordion__header">Do you use OEM parts? <span class="accordion__icon"></span></button>
            <div class="accordion__content"><div class="accordion__content-inner">Absolutely. We use Original Equipment Manufacturer parts to ensure the longevity of your repair and maintain manufacturer standards.</div></div>
          </div>
          <div class="accordion__item">
            <button class="accordion__header">Is there a warranty on repairs? <span class="accordion__icon"></span></button>
            <div class="accordion__content"><div class="accordion__content-inner">Yes, we stand by our work with a comprehensive parts and labor warranty for your peace of mind.</div></div>
          </div>
          <div class="accordion__item">
            <button class="accordion__header">What brands do you repair? <span class="accordion__icon"></span></button>
            <div class="accordion__content"><div class="accordion__content-inner">We service all major residential home appliance manufacturers, including Whirlpool, Samsung, LG, GE, and more.</div></div>
          </div>
          <div class="accordion__item">
            <button class="accordion__header">How much is a service call? <span class="accordion__icon"></span></button>
            <div class="accordion__content"><div class="accordion__content-inner">Our diagnostic fee covers the trip and assessment. If you proceed with the repair, that fee is applied toward the final cost.</div></div>
          </div>
          <div class="accordion__item">
            <button class="accordion__header">Are your technicians certified? <span class="accordion__icon"></span></button>
            <div class="accordion__content"><div class="accordion__content-inner">Yes, we are fully licensed, insured, and hold NATE and EPA certifications for handling refrigerants.</div></div>
          </div>
          <div class="accordion__item">
            <button class="accordion__header">Should I repair or replace my appliance? <span class="accordion__icon"></span></button>
            <div class="accordion__content"><div class="accordion__content-inner">We always provide honest advice. If a repair exceeds 50% of the cost of a new appliance, we generally recommend replacement.</div></div>
          </div>
        </div>
      </div>
    </section>

    <!-- CONTACT FORM -->
    <section class="section">
      <div class="container" style="max-width: 800px;">
        <div class="section__header text-center">
          <span class="section__tag">Free Quote</span>
          <h2 class="section__title">Ready to book a service?</h2>
          <p>Speak to a licensed, friendly Amyan Appliance agent today for a free estimate with zero obligations.</p>
        </div>

        <div class="contact-card">
          <form class="lead-form">
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label">Full Name *</label>
                <input type="text" class="form-input" placeholder="John Doe" required>
              </div>
              <div class="form-group">
                <label class="form-label">Phone Number *</label>
                <input type="tel" class="form-input" placeholder="(727) 555-0199" required>
              </div>
              <div class="form-group form-group--full">
                <label class="form-label">Street Address *</label>
                <input type="text" class="form-input" placeholder="123 Main St" required>
              </div>
              <div class="form-group form-group--full">
                <label class="form-label">Appliance Issue *</label>
                <input type="text" class="form-input" placeholder="e.g., Refrigerator not cooling" required>
              </div>
            </div>
            <div class="form-actions text-center">
              <button type="button" class="btn btn--primary btn--submit">Submit Request</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  `,
  about: `
    <section class="hero" style="min-height: 40vh; padding: 10rem 0 4rem;">
      <div class="container text-center">
        <div class="section__tag">Our Story</div>
        <h1 class="hero__title">About <span class="highlight">Daniel Amyan</span></h1>
      </div>
    </section>
    <section class="section">
      <div class="container grid-3">
        <div class="card" style="grid-column: span 2;">
          <h2 class="card__title">10 Years of Excellence</h2>
          <p class="card__desc">Amyan Appliance Service LLC. is a family-owned, licensed, and insured appliance repair company serving Pinellas County.</p>
          <p class="card__desc">Owner and operator, Daniel Amyan, has gained the trust and loyalty of customers over the last 10 years with his expert services. What started as a passion for fixing things and helping neighbors has grown into one of the most reliable appliance repair services in Southwest Florida.</p>
        </div>
        <div class="card" style="padding:0; overflow:hidden;">
          <img src="/appliance_parts.png" style="width:100%; height:100%; object-fit:cover;" alt="Parts">
        </div>
      </div>
    </section>
  `,
  services: `
    <section class="hero" style="min-height: 40vh; padding: 10rem 0 4rem;">
      <div class="container text-center">
        <div class="section__tag">What We Do</div>
        <h1 class="hero__title">Our <span class="highlight">Services</span></h1>
      </div>
    </section>
    <section class="section">
      <div class="container hero__grid">
        <div class="hero__visual-image">
          <img src="/refrigerator_repair.png" alt="Refrigerator Repair">
        </div>
        <div>
          <h2 class="section__title">Refrigerator <span class="highlight">Repair</span></h2>
          <p style="color: var(--text-muted); margin-bottom: 1.5rem; line-height: 1.8;">Your refrigerator is the heart of your kitchen. Even a slight temperature drop can lead to spoiled food and major inconvenience.</p>
          <div style="display: flex; flex-direction: column; gap: 1.25rem; color: var(--text-muted); line-height: 1.7;">
            <div><strong style="color: var(--primary-color); display: block; font-size: 1.1rem; margin-bottom: 0.25rem;">Why check it?</strong> Catching failing compressors or worn seals early prevents complete breakdowns.</div>
            <div><strong style="color: var(--primary-color); display: block; font-size: 1.1rem; margin-bottom: 0.25rem;">Repair vs. Replace?</strong> Most cooling issues are caused by single failing components like a thermostat or fan motor. Repairing these parts is significantly cheaper than buying a new $2,000+ unit, and it's better for the environment.</div>
            <div><strong style="color: var(--primary-color); display: block; font-size: 1.1rem; margin-bottom: 0.25rem;">Why ASAP?</strong> A struggling fridge consumes extra electricity and risks ruining hundreds of dollars of groceries. Call us to secure your food today.</div>
          </div>
        </div>
      </div>
    </section>
    <section class="section section--bg">
      <div class="container hero__grid">
        <div style="order: 2;">
          <h2 class="section__title">Cooking <span class="highlight">Appliances</span></h2>
          <p style="color: var(--text-muted); margin-bottom: 1.5rem; line-height: 1.8;">Whether it's an oven that won't heat or a stove burner that won't ignite, broken cooking appliances disrupt family meals.</p>
          <div style="display: flex; flex-direction: column; gap: 1.25rem; color: var(--text-muted); line-height: 1.7;">
            <div><strong style="color: var(--primary-color); display: block; font-size: 1.1rem; margin-bottom: 0.25rem;">Why check it?</strong> Inconsistent heating can undercook food (a health hazard) or overwork internal components.</div>
            <div><strong style="color: var(--primary-color); display: block; font-size: 1.1rem; margin-bottom: 0.25rem;">Repair vs. Replace?</strong> Heating elements and igniters are highly durable but eventually burn out. Swapping a $100 element restores your trusted stove to factory performance, saving you the hassle of shopping, delivery, and installation of a new unit.</div>
            <div><strong style="color: var(--primary-color); display: block; font-size: 1.1rem; margin-bottom: 0.25rem;">Why ASAP?</strong> Gas issues or electrical shorts are serious safety hazards. Don't rely on microwaves—let us restore your kitchen's potential safely and quickly.</div>
          </div>
        </div>
        <div class="hero__visual-image" style="order: 1;">
          <img src="/oven_repair.png" alt="Oven and Stove Repair">
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container hero__grid">
        <div class="hero__visual-image">
          <img src="/laundry_repair.png" alt="Laundry Machine Repair">
        </div>
        <div>
          <h2 class="section__title">Laundry <span class="highlight">Machines</span></h2>
          <p style="color: var(--text-muted); margin-bottom: 1.5rem; line-height: 1.8;">A broken washer or dryer turns a chore into a mountain of unwashed clothes.</p>
          <div style="display: flex; flex-direction: column; gap: 1.25rem; color: var(--text-muted); line-height: 1.7;">
            <div><strong style="color: var(--primary-color); display: block; font-size: 1.1rem; margin-bottom: 0.25rem;">Why check it?</strong> Strange noises, leaks, or failure to drain can quickly escalate into severe water damage in your home.</div>
            <div><strong style="color: var(--primary-color); display: block; font-size: 1.1rem; margin-bottom: 0.25rem;">Repair vs. Replace?</strong> Modern washers and dryers are complex, but issues are often rooted in simple mechanical wear: a snapped belt, a clogged pump, or a worn bearing. Replacing these specific parts extends the life of your machine by years without the premium price tag of a new set.</div>
            <div><strong style="color: var(--primary-color); display: block; font-size: 1.1rem; margin-bottom: 0.25rem;">Why ASAP?</strong> Water leaks won't fix themselves and can rot floors and walls. Ensure your home stays dry and your clothes stay clean by addressing laundry issues immediately.</div>
          </div>
        </div>
      </div>
    </section>
  `,
  serviceareas: `
    <section class="hero" style="min-height: 40vh; padding: 10rem 0 4rem;">
      <div class="container text-center">
        <div class="section__tag">Local Coverage</div>
        <h1 class="hero__title">Our <span class="highlight">Service Areas</span></h1>
      </div>
    </section>
    <section class="section">
      <div class="container grid-3">
        <div class="card" style="grid-column: span 3;">
          <h2 class="card__title">Proudly Serving Pinellas County</h2>
          <p class="card__desc">We are locally based, which means we navigate the area efficiently and arrive quickly. We serve all the major communities and beaches in the county.</p>
          <div style="display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 1.5rem;">
            <span class="section__tag" style="margin:0;">Largo</span>
            <span class="section__tag" style="margin:0;">Seminole</span>
            <span class="section__tag" style="margin:0;">St. Pete</span>
            <span class="section__tag" style="margin:0;">Clearwater</span>
            <span class="section__tag" style="margin:0;">Indian Rocks Beach</span>
            <span class="section__tag" style="margin:0;">Redington Beach</span>
            <span class="section__tag" style="margin:0;">Madeira Beach</span>
            <span class="section__tag" style="margin:0;">Treasure Island</span>
          </div>
        </div>
        <div class="card" style="padding:0; overflow:hidden; display: flex; flex-direction: column;">
          <img src="/st_pete_pier.png" style="width:100%; height:250px; object-fit:cover;" alt="St Pete Pier">
          <div style="padding: 1.5rem;">
            <h3 class="card__title" style="margin-bottom: 0.5rem; font-size: 1.25rem;">St. Petersburg</h3>
            <p class="card__desc" style="font-size: 0.85rem; margin-bottom: 0;"><strong>Landmarks:</strong> St. Pete Pier, Tropicana Field, Salvador Dali Museum</p>
          </div>
        </div>
        <div class="card" style="padding:0; overflow:hidden; display: flex; flex-direction: column;">
          <img src="/clearwater_beach.png" style="width:100%; height:250px; object-fit:cover;" alt="Clearwater Beach">
          <div style="padding: 1.5rem;">
            <h3 class="card__title" style="margin-bottom: 0.5rem; font-size: 1.25rem;">Clearwater</h3>
            <p class="card__desc" style="font-size: 0.85rem; margin-bottom: 0;"><strong>Landmarks:</strong> Clearwater Beach, Clearwater Marine Aquarium, Pier 60</p>
          </div>
        </div>
        <div class="card" style="padding:0; overflow:hidden; display: flex; flex-direction: column;">
          <img src="/treasure_island.png" style="width:100%; height:250px; object-fit:cover;" alt="Treasure Island">
          <div style="padding: 1.5rem;">
            <h3 class="card__title" style="margin-bottom: 0.5rem; font-size: 1.25rem;">Treasure Island</h3>
            <p class="card__desc" style="font-size: 0.85rem; margin-bottom: 0;"><strong>Landmarks:</strong> Treasure Island Beach, John's Pass Village, Sunset Beach</p>
          </div>
        </div>
      </div>
    </section>
  `,
  gallery: `
    <section class="hero" style="min-height: 40vh; padding: 10rem 0 4rem;">
      <div class="container text-center">
        <div class="section__tag">Our Work</div>
        <h1 class="hero__title">Project <span class="highlight">Gallery</span></h1>
      </div>
    </section>
    <section class="section">
      <div class="container grid-3">
        <div class="card" style="padding:0; overflow:hidden;"><img src="/kitchen_repair.png" style="width:100%; height:100%; object-fit:cover;" alt="Gallery"></div>
        <div class="card" style="padding:0; overflow:hidden;"><img src="/happy_customer.png" style="width:100%; height:100%; object-fit:cover;" alt="Gallery"></div>
        <div class="card" style="padding:0; overflow:hidden;"><img src="/appliance_parts.png" style="width:100%; height:100%; object-fit:cover;" alt="Gallery"></div>
      </div>
    </section>
  `,
  contact: `
    <section class="hero" style="min-height: 40vh; padding: 10rem 0 4rem;">
      <div class="container text-center">
        <div class="section__tag">Get in Touch</div>
        <h1 class="hero__title">We're here when you <br><span class="highlight">need us most.</span></h1>
        <p class="hero__desc" style="margin-left: auto; margin-right: auto; max-width: 600px;">Fast, reliable, and straightforward appliance repair. Reach out today and let's get your home running smoothly again.</p>
      </div>
    </section>
    <section class="section">
      <div class="container grid-3">
        <div class="card" style="grid-column: span 2;">
          <h2 class="card__title">Send us a message</h2>
          <form class="lead-form">
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label">Full Name *</label>
                <input type="text" class="form-input" placeholder="John Doe" required>
              </div>
              <div class="form-group">
                <label class="form-label">Phone Number *</label>
                <input type="tel" class="form-input" placeholder="(727) 555-0199" required>
              </div>
              <div class="form-group form-group--full">
                <label class="form-label">Street Address *</label>
                <input type="text" class="form-input" placeholder="123 Main St" required>
              </div>
              <div class="form-group form-group--full">
                <label class="form-label">Appliance Issue *</label>
                <input type="text" class="form-input" placeholder="e.g., Refrigerator not cooling" required>
              </div>
            </div>
            <button type="button" class="btn btn--primary">Submit Request</button>
          </form>
        </div>
        <div class="card text-center">
          <h2 class="card__title">Call Us Directly</h2>
          <a href="tel:+17273866594" style="color: var(--primary-color); font-size: 2rem; text-decoration: none; font-weight: 800;">727-386-6594</a>
          <h3 class="card__title" style="margin-top: 2rem;">Email</h3>
          <a href="mailto:Daniel@AmyanApplianceService.com" style="color: var(--text-muted); text-decoration: none;">Daniel@AmyanAppliance...</a>
        </div>
      </div>
    </section>
  `
};
