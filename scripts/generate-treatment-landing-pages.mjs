import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const sourceDir = path.join(root, "public/kondapur-kukatpally-generic");
const sourceHtml = fs.readFileSync(path.join(sourceDir, "index.html"), "utf8");

const leadForms = {
  "root-canal-treatment": ["TKF4rJ7W4edWScQyTzIg", "Root Canal Treatment Google Ads LP"],
  "rct-with-crown": ["MwMB1H3WkhWcwt805A9c", "RCT with Crown Google Ads LP"],
  "gum-disease-treatment": ["POrlqYLDW31DkwQgaQvM", "Gum Disease Treatment Google Ads LP"],
  dentures: ["pWoLhOBV0AB6lkkttWmT", "Dentures Google Ads LP"],
  "dental-veneers": ["Lnp6nS4daAILKKCRVsOU", "Dental Veneers Google Ads LP"],
};

const pages = [
  {
    slug: "dentures", title: "Dentures in Hyderabad", eyebrow: "Dentures in Hyderabad",
    headline: "Missing Teeth Making Chewing Harder?", subhead: "Try the Fit Before Your Final Denture",
    promise: "Flexible & Partial Dentures | 19+ Years of Specialist-Led Care",
    signsTitle: "Signs You May Need Dentures", signsIntro: "Missing teeth change how you chew, speak and smile long before they hurt. If any of these sound familiar, a denture check is worth booking.",
    signs: ["Chewing on one side to avoid a gap", "Food keeps getting stuck where teeth are missing", "Your old denture feels loose or rubs", "Covering your mouth when you laugh"], signsCta: "Book Denture Consultation",
    processTitle: "How Denture Treatment Works", process: [["Consultation & Mouth Check", "The dentist examines your teeth and gums. X-rays or CBCT are added only when needed."], ["Records & Planning", "Impressions or digital impressions record your gums, remaining teeth and bite."], ["Design & Lab Work", "Your denture is designed and made to those records."], ["Trial & Fit", "You try it in, and the fit and look are checked before the final version."], ["Delivery & Review", "The denture fit and bite are adjusted, and any sore spots are eased at a follow-up visit."]],
    optionsTitle: "Denture Options at Eledent Dental Hospital", optionsIntro: "Dentures, often called false teeth, are removable replacements for missing teeth. A flexible partial denture has a bendable, gum-coloured base and usually avoids visible metal clasps.", options: ["Single Tooth Flexible Denture: Replaces one missing tooth.", "Multiple Tooth Flexible Denture: Replaces several missing teeth.", "Flexible Partial Denture: Keeps your remaining natural teeth.", "Fixed Teeth With All-on-4 or All-on-6 Implants: A fixed option for suitable cases."],
    costTitle: "What Affects the Cost of Dentures?", costIntro: "The cost of dentures in Hyderabad depends on how many teeth are replaced and what your mouth needs before fitting. You get a written estimate after the examination.", cost: ["Number of teeth being replaced", "Denture design and clasp support", "Gum treatment, extractions or repairs needed first", "Imaging such as CBCT, when clinically needed"], costNote: "CBCT is a 3D dental scan that shows teeth, jaw and bone in detail. Payment options are available; ask the front desk for details.",
    whyTitle: "Why 30K+ Patients Trust Eledent Dental Hospital", why: [["19+ Years’ Experience", "30,000+ smiles restored, so your dentist has likely handled cases like yours."], ["NABH Hygiene Standards", "Instruments sterilised to hospital-grade protocols before every appointment."], ["Digital Records", "Fewer messy moulds and a clearer plan for how your denture sits."], ["Trial Before Delivery", "You approve how it looks and feels before it is finalised."], ["Same-Day Appointments", "Broken denture or sore gums? Most patients are seen today."], ["Implants On Site", "Prefer fixed teeth later? Switch plans without changing hospitals or records."]],
    extraTitle: "Am I Suitable for a Flexible Denture?", extraIntro: "You may be a good fit if most of these apply. The dentist confirms it after checking your teeth and gums.", extra: ["Missing one or more teeth and want a removable option", "Your remaining teeth are firm enough to support the denture", "You would rather avoid surgery for now", "You can take it out and clean it every day"],
    faq: [["Do Dentures Hurt When You First Wear Them?", "They can feel tight or press on the gums for a few days. Sore spots are adjusted at a review visit, so tell your dentist early."], ["Will Dentures Change the Way I Speak?", "Some words may sound different for a few days. Reading aloud and talking more helps your tongue and lips adjust faster."], ["Can I Eat Normally With Dentures?", "Start with soft foods cut small and chew on both sides. Most people return to their usual meals as they adapt."], ["Can I Sleep With My Dentures In?", "Dentists usually advise taking them out at night so your gums can rest and the denture can be cleaned."], ["How Do I Clean My Dentures?", "Rinse after meals, brush daily with a soft brush and denture cleaner instead of toothpaste, and soak overnight in water."], ["How Long Do Flexible Dentures Last?", "With good care, they typically last several years. Regular reviews keep the fit comfortable as gums change."], ["What If My Denture Breaks or Feels Loose?", "Stop wearing it and call your branch for an adjustment, repair or refit check."]], ctaTitle: "Get Your Denture Options Checked", ctaText: "One visit tells you which denture suits your mouth and what it will cost."
  },
  {
    slug: "gum-disease-treatment", title: "Gum Disease Treatment in Hyderabad", eyebrow: "Gum Disease Treatment in Hyderabad", headline: "Bleeding Gums Every Time You Brush?", subhead: "Get Your Gums Checked by MDS Periodontists", promise: "Deep Cleaning, GBT & Laser-Assisted Care | Same-Day Appointments",
    signsTitle: "Signs Your Gums Need Attention", signsIntro: "Gum disease is an infection of the gums and the tissue that holds your teeth in place. It often starts without pain, so these signs are easy to ignore.", signs: ["Gums bleed when you brush or floss", "Bad breath that keeps coming back", "Red, puffy or tender gums", "Teeth look longer or feel loose"], signsCta: "Book Gum Check",
    processTitle: "How Gum Disease Treatment Works", process: [["Gum Check & X-Ray", "A periodontist examines your gums and takes a digital X-ray."], ["Pocket Measurement", "Each gum pocket is measured to see how deep the infection goes."], ["Cleaning & Disinfection", "Plaque and tartar are removed, with laser disinfection where it suits your case."], ["Root Planing", "Root surfaces below the gumline are smoothed so the gums have a clean surface to heal against."], ["Review & Maintenance", "Follow-up visits check healing and set your next cleaning schedule."]],
    optionsTitle: "Gum Disease Treatment Options at Eledent", optionsIntro: "Periodontal therapy treats infected or inflamed gums and the tissues that support your teeth. The right option depends on how deep your gum pockets are.", options: ["Deep Cleaning (Scaling & Root Planing): Removes tartar below the gumline.", "Guided Biofilm Therapy (GBT): Air-flow cleaning for sensitive gums.", "Laser-Assisted Gum Treatment: Disinfects pockets with a diode laser.", "Laser Flap Surgery: For deeper, advanced gum pockets."],
    costTitle: "What Affects the Cost of Gum Treatment?", costIntro: "The cost depends on how advanced the infection is and how many areas need care. You get a written estimate after your gum check.", cost: ["How advanced the gum disease is", "Number of gum areas treated", "Method: deep cleaning, laser or flap surgery", "Follow-up reviews and maintenance cleanings"], costNote: "Insurance and corporate tie-ups may apply. Confirm your cover at the branch.",
    whyTitle: "Why Patients Choose Eledent for Gum Treatment", why: [["MDS Periodontists", "A gum specialist plans your care, not a general cleaning slot."], ["Pocket-by-Pocket Charting", "Each pocket is measured so treatment targets the areas that need it."], ["Laser Where Suited", "Diode laser disinfection is used in suitable cases."], ["GBT Air-Flow Cleaning", "Air-flow cleaning suits sensitive gums and implants."], ["Same-Day Appointments", "Bleeding or swollen gums? Most patients are seen today."], ["NABH Hygiene Standards", "Hospital-grade sterilisation matters when gums are infected."]],
    faq: [["Does Gum Treatment Hurt?", "Most patients feel little during treatment because the area is numbed. Mild soreness for a day or two is common afterwards."], ["Can Gum Disease Be Reversed?", "Early gingivitis can often be reversed with cleaning and home care. Advanced disease can be controlled, but lost bone does not grow back on its own."], ["Is Gum Disease Linked to Diabetes?", "Yes. Diabetes raises the risk of gum disease, and gum infection can make blood sugar harder to control."], ["Why Do My Gums Bleed When I Brush?", "Bleeding usually means plaque has inflamed the gums. Keep brushing gently and get your gums checked."], ["Is Laser Gum Treatment Better Than Regular Cleaning?", "Not always. A laser supports deep cleaning in suitable cases rather than replacing it."], ["What Should I Eat After Gum Treatment?", "Choose soft, lukewarm foods for a few days and avoid spicy, crunchy or very hot items."], ["How Often Will I Need Gum Cleanings Afterwards?", "Most patients need maintenance cleanings every three to six months, based on how their gums respond."]], ctaTitle: "Get Your Gums Checked Today", ctaText: "One visit shows how deep the infection goes and what treatment it needs."
  },
  {
    slug: "dental-veneers", title: "Dental Veneers in Hyderabad", eyebrow: "Dental Veneers in Hyderabad", headline: "Chipped, Stained or Uneven Front Teeth?", subhead: "Plan Your Smile Digitally Before Any Tooth Is Touched", promise: "Composite & Porcelain Veneers | Same-Day CEREC in Suitable Cases",
    signsTitle: "Signs Veneers Could Suit Your Smile", signsIntro: "Veneers work best on front teeth that are healthy but look worn, stained or uneven. Your dentist confirms suitability after an exam.", signs: ["Stains that whitening has not lifted", "Chipped or worn front teeth", "Small gaps between front teeth", "Teeth that look short or uneven"], signsCta: "Book a Smile Consultation",
    processTitle: "How Dental Veneer Treatment Works", process: [["Consultation & 3D Scan", "An exam, photographs and an intraoral 3D scan of your teeth."], ["Smile Design & Mock-Up", "Shape and shade are planned digitally, with a physical mock-up in suitable cases."], ["Tooth Preparation", "A thin layer of enamel is trimmed under local anaesthesia."], ["Veneer Fabrication", "Veneers are milled same-day with CEREC or made by the lab."], ["Trial & Bonding", "You approve the look and fit before they are bonded."]],
    optionsTitle: "Dental Veneer Options at Eledent", optionsIntro: "Dental veneers are thin shells bonded to the front of teeth to improve shape, size or colour. The right material depends on your teeth, bite and desired look.", options: ["Composite Veneers: Built and shaped in one visit.", "Porcelain Veneers: Custom-made, stain-resistant ceramic.", "Minimal-Prep & No-Prep Veneers: Little or no enamel trimming.", "Same-Day CEREC Veneers: Milled in-clinic in suitable cases."],
    costTitle: "What Affects the Cost of Veneers?", costIntro: "The cost of dental veneers in Hyderabad depends on the material and how many teeth are treated. You get a written estimate after your smile assessment.", cost: ["Veneer material: composite or porcelain", "Number of teeth", "Digital smile design and 3D scans", "Related work such as whitening or gum contouring"],
    whyTitle: "Why Patients Choose Eledent for Veneers", why: [["Digital Smile Design", "See the planned shape and shade before any tooth is prepared."], ["Same-Day CEREC", "Suitable veneers can be milled in-clinic."], ["Conservative Preparation", "Enamel trimming is kept minimal."], ["Trial Before Bonding", "Nothing is bonded until you approve it."], ["Same-Day Appointments", "Chipped a front tooth? Most patients are seen today."], ["One Smile Team", "Whitening, gum contouring and aligners can be planned together."]],
    faq: [["Do Veneers Hurt?", "Most patients feel little because the area is numbed. Mild sensitivity for a day or two is common."], ["Veneers or Teeth Whitening: Which Do I Need?", "Whitening suits surface stains. Veneers suit deeper stains, chips or shape changes."], ["Veneers or Crowns: What Is the Difference?", "A veneer covers the front of a tooth. A crown covers the whole tooth and suits teeth weakened by decay or root canal treatment."], ["How Long Do Veneers Last?", "Porcelain veneers often last 10 years or more. Composite veneers usually last 5 to 7 years."], ["Do Veneers Damage Natural Teeth?", "Most need a thin layer of enamel trimmed. Minimal-prep options remove less in suitable cases."], ["Can Veneers Stain?", "Porcelain resists staining well; composite may pick up stains over time."], ["Can I Eat Normally With Veneers?", "Yes. Avoid biting nails, ice or hard objects with your front teeth."]], ctaTitle: "Get Your Smile Checked Today", ctaText: "One visit shows which veneers suit your teeth and what they will cost."
  },
  {
    slug: "rct-with-crown", title: "RCT with Crown in Hyderabad", eyebrow: "RCT with Crown in Hyderabad", headline: "Need a Root Canal & a Crown?", subhead: "Get It from Expert Endodontists in Hyderabad", promise: "RCT from ₹5K | Zirconia Crown from ₹8K | Same-Day CEREC in Suitable Cases",
    signsTitle: "When a Root Canal Tooth Needs a Crown", signsIntro: "A dental crown covers the whole tooth to restore strength and shape. After root canal treatment, back teeth in particular can turn brittle and crack under chewing force.", signs: ["The treated tooth is a molar", "A large filling or decay weakened it", "Your dentist spots cracks in the tooth", "You grind or clench your teeth"], signsCta: "Book an RCT & Crown Check",
    processTitle: "How Root Canal Treatment With Crown Works", process: [["X-Ray & Plan", "A digital X-ray confirms the infection and the crown is planned upfront."], ["Root Canal Treatment", "Canals are cleaned with rotary files, disinfected and sealed."], ["Core Build-Up", "Weak tooth structure is rebuilt so the crown has a firm base."], ["Scan & Crown Design", "An intraoral scan records the tooth for a lab-made or CEREC crown."], ["Crown Fitting", "Fit, shade and bite are checked before cementing."]],
    optionsTitle: "Crown Options for Root Canal Teeth", optionsIntro: "Choose from durable and natural-looking options after your examination.", options: ["Metal (Nickel-Chromium): From ₹4,000", "PFM (Porcelain-Fused-to-Metal): From ₹7,000", "Basic Zirconia: From ₹8,000", "Monolith Zirconia: From ₹12,000", "All-Ceramic (E-max): From ₹15,000", "Platinum Plus Zirconia: From ₹18,000"],
    costTitle: "What Affects the Cost of RCT With Crown?", costIntro: "Your total is the root canal fee plus the crown fee. A front-tooth RCT with a basic zirconia crown starts at about ₹13,000.", cost: ["Front tooth or molar and number of canals", "RCT type: rotary, laser or microscopic", "Crown material you choose", "Core build-up needed before the crown"], costNote: "Consultation is ₹300 and confirms the full plan and estimate.",
    whyTitle: "Why Patients Choose Eledent for RCT With Crown", why: [["One Treatment Plan", "Root canal and crown are planned together."], ["Same-Day CEREC", "Suitable crowns are designed, milled and fitted the same day."], ["Precise Canal Work", "Canals are shaped and measured precisely."], ["Bite-Checked Fitting", "Fit and bite are adjusted at fitting."], ["Same-Day Appointments", "Pain or a loose temporary? Most patients are seen today."], ["Published Crown Prices", "Six crown options are compared before you decide."]],
    faq: [["Do I Need a Crown After a Root Canal?", "Back teeth usually do because they take heavy chewing force. Your dentist decides after the X-ray."], ["How Soon Should the Crown Go On?", "Ideally within a few weeks of the root canal to reduce cracking or leakage risk."], ["Can I Get the RCT and Crown in One Day?", "Sometimes, when the RCT finishes in one sitting and CEREC suits the tooth."], ["Which Crown Is Best After a Root Canal?", "Zirconia suits most back teeth; all-ceramic suits front teeth. Bite and budget guide the choice."], ["Will the Crown Look Natural?", "Zirconia and all-ceramic crowns are shade-matched to nearby teeth."], ["How Long Do Crowns Last?", "Well-made zirconia crowns often last 10 to 15 years or longer with good care."], ["Will a Crowned Root Canal Tooth Feel Sensitive?", "Usually not to hot or cold. Gum tenderness can last a few days."]], ctaTitle: "Plan Your RCT and Crown Today", ctaText: "One visit gives you the full plan and total cost for both."
  },
  {
    slug: "root-canal-treatment", title: "Root Canal Treatment Hyderabad", eyebrow: "Root Canal Treatment Hyderabad", headline: "Toothache That Won’t Let You Sleep?", subhead: "Get Seen Today to Help Save Your Natural Tooth", promise: "Rotary & Microscopic RCT | 19+ Years of Specialist-Led Care | Starting From ₹5,000",
    signsTitle: "Signs Your Tooth May Need Root Canal Treatment", signsIntro: "Root canal treatment is used when infection or inflammation reaches the inner pulp. Not every toothache needs one; an X-ray confirms it.", signs: ["Pain that wakes you up at night", "Hot or cold sensitivity that lingers", "Pain when biting or chewing", "Swelling or a pimple on the gum"], signsCta: "Book a Tooth Check",
    processTitle: "How Root Canal Treatment Works", process: [["Digital X-Ray", "Shows where the infection is and how far it has spread."], ["Numbing", "Numbing gel and local anaesthesia keep you comfortable."], ["Cleaning & Shaping", "Rotary files clean the canals and an apex locator measures their length."], ["Disinfection & Sealing", "Canals are disinfected and sealed with biocompatible material."], ["Filling & Crown Plan", "The tooth is closed and a crown is planned if needed."]],
    optionsTitle: "Root Canal Treatment Options at Eledent", optionsIntro: "The right approach depends on the tooth, infection and canal complexity.", options: ["Front Tooth (Anterior) RCT: From ₹5,000", "Back Tooth (Posterior) RCT: From ₹5,500", "Laser-Assisted RCT: From ₹9,000", "Microscopic RCT: From ₹12,000"],
    costTitle: "What Affects the Cost of Root Canal Treatment?", costIntro: "The cost depends on the tooth, number of canals and how far the infection has spread. Your final estimate is confirmed after the X-ray.", cost: ["Front tooth or molar", "How deep the infection has spread", "First-time RCT or retreatment", "Laser or microscope use"], costNote: "Consultation is ₹300. A crown after RCT is priced separately.",
    whyTitle: "Why Patients Choose Eledent for Root Canal Treatment", why: [["Rotary Endodontics", "Motorised files shape canals evenly."], ["Apex Locator Accuracy", "Canal length is measured electronically."], ["Microscope When Needed", "Hidden or curved canals are found under magnification."], ["Same-Day Appointments", "Toothache keeping you awake? Most patients are seen today."], ["Crowns In-House", "Same-day CEREC crowns are available in suitable cases."], ["Clear Pricing", "Published starting prices and a ₹300 consultation."]],
    faq: [["Does Root Canal Treatment Hurt?", "With local anaesthesia, most patients find it no more uncomfortable than a filling."], ["Can Antibiotics Replace a Root Canal?", "No. Antibiotics cannot clean infected pulp inside the tooth."], ["Root Canal or Extraction: Which Is Better?", "Saving your natural tooth is usually preferred when it can be restored."], ["Can I Eat After a Root Canal?", "Wait until numbness wears off, then chew on the other side until final restoration."], ["Can I Go to Work the Same Day?", "Most people return to work or college the same day."], ["Is RCT Safe During Pregnancy?", "In most cases, yes, with appropriate anaesthesia and shielded X-rays. Tell your dentist you are pregnant."], ["Can a Root Canal Fail?", "Rarely, infection can return if a canal is missed or the tooth cracks."]], ctaTitle: "Get Your Tooth Checked Today", ctaText: "One X-ray shows whether you need a root canal and what it will cost."
  }
];

const esc = (s = "") => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

function replaceText(html, selector, value) {
  return html.replace(selector, (_, opening, closing) => opening + esc(value) + closing);
}

function updateSection(html, id, update) {
  const section = new RegExp(`<section id="${id}"[\\s\\S]*?</section>`);
  if (!section.test(html)) throw new Error(`Missing reference section: ${id}`);
  return html.replace(section, update);
}

function updateHero(html, p) {
  return updateSection(html, "hero", hero => hero
    .replace("Join Eledent's", esc(p.eyebrow))
    .replace(/(class="offer-price-box">)[\s\S]*?(<\/div>)/, (_, open, close) =>
      open + `<span class="offer-plan-label">${esc(p.subhead)}</span>` + close)
    .replace(/(<h1[^>]*>)[\s\S]*?(<\/h1>)/, (_, open, close) => open + esc(p.headline) + close)
    .replace("Get Advanced Smile Correction Done Within 12 Hours!", esc(p.promise))
    .replace(/(<span class="text-white lg:text-base text-sm font-semibold italic leading-snug">)[\s\S]*?(<\/span>)/g,
      (() => {
        const labels = ["30K+ Smiles Restored", "Open 9 AM – 8 PM, Monday to Sunday"];
        let index = 0;
        return (_, open, close) => open + labels[index++] + close;
      })())
    .replace("> Kondapur & Kukatpally", "> 5 Branches Across Hyderabad"));
}

function updateTreatments(html, p) {
  const asList = pairs => pairs.map(([title, text]) => `${title}: ${text}`);
  const slides = [
    ["Suitability", p.signsTitle, p.signsIntro, p.signs, p.signsCta],
    ["Treatment Process", p.processTitle, "", asList(p.process), "Book an Appointment"],
    ["Treatment Options", p.optionsTitle, p.optionsIntro, p.options, "Get My Recommendation"],
    ["Treatment Cost in Hyderabad", p.costTitle, p.costIntro, p.cost, "Get an Estimate", p.costNote],
  ];
  if (p.extra) slides.push(["Suitability Check", p.extraTitle, p.extraIntro, p.extra, p.signsCta]);

  return updateSection(html, "treatments", section => {
    let index = 0;
    return section
      .replace("What We Treat", "Treatment Information")
      .replace(/(<h2[^>]*>)[\s\S]*?(<\/h2>)/, (_, open, close) => open + esc(p.title) + close)
      .replace(/(<p class="text-gray-500 text-base leading-relaxed text-center[^"]*">)[\s\S]*?(<\/p>)/,
        (_, open, close) => open + esc(p.promise) + close)
      .replace(/<div class="treat-slide">[\s\S]*?(?=<!-- Slide|<\/div><!-- \/treat-track -->)/g, slide => {
        const data = slides[index++];
        if (!data) return "";
        const [label, title, intro, items, cta, note] = data;
        const item = slide.match(/<li\b[\s\S]*?<\/li>/)[0];
        const list = items.map(text => replaceText(item, /(<\/span>)[\s\S]*?(<\/li>)/, text)).join("\n");
        return slide
          .replace(/(rounded mb-4">)[\s\S]*?(<\/span>)/, (_, open, close) => open + esc(label) + close)
          .replace(/(<h3[^>]*>)[\s\S]*?(<\/h3>)/, (_, open, close) => open + esc(title) + close)
          .replace(/(<p class="text-gray-500 text-base leading-relaxed mb-5">)[\s\S]*?(<\/p>)/,
            (_, open, close) => intro ? open + esc(intro) + close : "")
          .replace(/(<ul[^>]*>)[\s\S]*?(<\/ul>)/,
            (_, open, close) => open + list + close + (note ? `<p class="text-gray-500 text-base leading-relaxed mb-5">${esc(note)}</p>` : ""))
          .replace(/(<a href="#booking-form-card"[\s\S]*?>)[\s\S]*?(<svg)/,
            (_, open, icon) => open + esc(cta) + " " + icon);
      })
      .replace(/<button class="treat-dot[^>]*data-i="(\d+)"[^>]*><\/button>/g,
        (dot, i) => Number(i) < slides.length ? dot : "");
  });
}

function updateWhy(html, p) {
  return updateSection(html, "why", section => {
    const cardPattern = /<div class="bg-gray-50 rounded-xl p-4[^"]*">[\s\S]*?<\/p>\s*<\/div>/g;
    const cards = [...section.matchAll(cardPattern)].map(match => match[0]);
    const updated = p.why.map(([title, description], i) => {
      const card = cards[i % cards.length];
      const withTitle = replaceText(card, /(<h3[^>]*>)[\s\S]*?(<\/h3>)/, title);
      return replaceText(withTitle, /(<p\b[^>]*>)[\s\S]*?(<\/p>)/, description);
    });
    let index = 0;
    return replaceText(section, /(<h2[^>]*>)[\s\S]*?(<\/h2>)/, p.whyTitle)
      .replace(cardPattern, () => index++ === 0 ? updated.join("\n") : "");
  });
}

function updateFaq(html, p) {
  return updateSection(html, "faq", section => {
    let index = 0;
    return section.replace(/<div class="faq-item[^>]*>[\s\S]*?<\/button>[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/g, item => {
      const pair = p.faq[index++];
      if (!pair) return "";
      const [question, answer] = pair;
      const withQuestion = replaceText(item, /(<span[^>]*>)[\s\S]*?(<\/span>)/, question);
      return replaceText(withQuestion, /(<div class="px-5 pb-4[^"]*">)[\s\S]*?(<\/div>)/, answer);
    });
  });
}

function updateLeadForms(html, p) {
  const [formId, formName] = leadForms[p.slug];
  return html
    .replaceAll("7LyhbdlmO8a3W1TBm8KZ", formId)
    .replaceAll("Kondapur-Generic Google Ads LP", formName)
    .replaceAll("Generic Google Ads LP", formName)
    .replaceAll('data-height="580"', 'data-height="952" data-cookie-consent="true" data-cookie-consent-provider="auto"')
    .replaceAll('data-height="442"', 'data-height="952" data-cookie-consent="true" data-cookie-consent-provider="auto"')
    .replace("</body>", '    <script src="https://link.msgsndr.com/js/form_embed.js"></script>\n</body>');
}

for (const p of pages) {
  const outDir = path.join(root, "public", p.slug);
  fs.cpSync(sourceDir, outDir, { recursive: true, filter: src => !src.includes("index.backup-") });
  let html = sourceHtml
    .replace('<base href="/kondapur-kukatpally-generic/" />', `<base href="/${p.slug}/" />`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)} | Eledent Dental Hospital</title>`)
    .replace(/<meta name="description"[\s\S]*?>/, `<meta name="description" content="${esc(p.headline)} ${esc(p.promise)} Book an appointment at Eledent Dental Hospital in Hyderabad.">`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(p.title)} | Eledent Dental Hospital">`)
    .replace(/<meta property="og:description"[\s\S]*?>/, `<meta property="og:description" content="${esc(p.headline)} ${esc(p.promise)}">`)
    .replaceAll("https://eledenthospitals.com/kondapur-kukatpally-generic", `https://eledenthospitals.com/${p.slug}`)
    .replaceAll("/kondapur-kukatpally-generic/thankyou.html", `/${p.slug}/thankyou.html`);
  html = updateHero(html, p);
  html = updateWhy(html, p);
  html = updateTreatments(html, p);
  html = updateFaq(html, p);
  html = updateLeadForms(html, p);
  html = updateSection(html, "cta", section => {
    const withHeading = replaceText(section, /(<h2[^>]*>)[\s\S]*?(<\/h2>)/, p.ctaTitle);
    return replaceText(withHeading, /(<p\b[^>]*>)[\s\S]*?(<\/p>)/, p.ctaText);
  });
  const schema = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":p.faq.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))};
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(schema)}</script>`);
  fs.writeFileSync(path.join(outDir, "index.html"), html);
  for (const file of ["thankyou.html", "Thank.html"]) {
    const target = path.join(outDir, file);
    if (fs.existsSync(target)) fs.writeFileSync(target, fs.readFileSync(target, "utf8").replaceAll("/kondapur-kukatpally-generic/", `/${p.slug}/`).replaceAll("kondapur-kukatpally-generic", p.slug));
  }
}

console.log(`Generated ${pages.length} treatment landing pages.`);
