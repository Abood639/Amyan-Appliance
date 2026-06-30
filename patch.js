const fs = require('fs');
let content = fs.readFileSync('src/pages.js', 'utf8');

const newServices = `  services: \`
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
          <p style="color: var(--text-muted); margin-bottom: 1.5rem; line-height: 1.8;">Your refrigerator is the heart of your kitchen. Even a slight temperature drop can lead to spoiled food and major inconvenience. <strong>Why check it?</strong> Catching failing compressors or worn seals early prevents complete breakdowns. <strong>Repair vs. Replace?</strong> Most cooling issues are caused by single failing components like a thermostat or fan motor. Repairing these parts is significantly cheaper than buying a new $2,000+ unit, and it's better for the environment. <strong>Why ASAP?</strong> A struggling fridge consumes extra electricity and risks ruining hundreds of dollars of groceries. Call us to secure your food today.</p>
        </div>
      </div>
    </section>

    <section class="section section--bg">
      <div class="container hero__grid">
        <div style="order: 2;">
          <h2 class="section__title">Cooking <span class="highlight">Appliances</span></h2>
          <p style="color: var(--text-muted); margin-bottom: 1.5rem; line-height: 1.8;">Whether it's an oven that won't heat or a stove burner that won't ignite, broken cooking appliances disrupt family meals. <strong>Why check it?</strong> Inconsistent heating can undercook food (a health hazard) or overwork internal components. <strong>Repair vs. Replace?</strong> Heating elements and igniters are highly durable but eventually burn out. Swapping a $100 element restores your trusted stove to factory performance, saving you the hassle of shopping, delivery, and installation of a new unit. <strong>Why ASAP?</strong> Gas issues or electrical shorts are serious safety hazards. Don't rely on microwaves—let us restore your kitchen's potential safely and quickly.</p>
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
          <p style="color: var(--text-muted); margin-bottom: 1.5rem; line-height: 1.8;">A broken washer or dryer turns a chore into a mountain of unwashed clothes. <strong>Why check it?</strong> Strange noises, leaks, or failure to drain can quickly escalate into severe water damage in your home. <strong>Repair vs. Replace?</strong> Modern washers and dryers are complex, but issues are often rooted in simple mechanical wear: a snapped belt, a clogged pump, or a worn bearing. Replacing these specific parts extends the life of your machine by years without the premium price tag of a new set. <strong>Why ASAP?</strong> Water leaks won't fix themselves and can rot floors and walls. Ensure your home stays dry and your clothes stay clean by addressing laundry issues immediately.</p>
        </div>
      </div>
    </section>
  \`,`;

const regex = /\s*services:\s*\`[\s\S]*?\`,/;
content = content.replace(regex, '\n' + newServices);
fs.writeFileSync('src/pages.js', content);
console.log('Successfully patched src/pages.js');
