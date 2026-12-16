// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile navigation toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Portfolio category filter
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Schema snippets from portfolio documentation
const schemaSnippets = {
  legal: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LegalService",
  "name": "Killian Law | Grand Junction, CO Personal Injury Attorney",
  "legalName": "Killian, Davis, & Richter, PC",
  "foundingDate": 1999,
  "address": "202 North 7th Street, Grand Junction, CO 81501",
  "telephone": "+1-970-241-0707",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": 4.6,
    "ratingCount": 74
  },
  "areaServed": [
    { "@type": "Place", "name": "Grand Junction, Colorado, USA" },
    { "@type": "Place", "name": "Fruita, Colorado" },
    { "@type": "Place", "name": "Montrose, Colorado" }
  ],
  "knowsAbout": [
    { "@type": "Thing", "name": "Personal Injury", "sameAs": "https://en.wikipedia.org/wiki/Personal_injury" },
    { "@type": "Thing", "name": "Workers' compensation", "sameAs": "https://en.wikipedia.org/wiki/Workers%27_compensation_(United_States)" }
  ]
}
</script>`,

  medical: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "name": "Invisalign Treatment",
  "url": "https://www.circdental.co.uk/treatmentcategory/invisalign/",
  "bodyLocation": "Teeth",
  "medicalSpecialty": "Orthodontics",
  "procedureType": "Non-Surgical",
  "provider": {
    "@type": "Dentist",
    "name": "Standish Dentist | Circ Dental",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "The Standish Centre, Cross St.",
      "addressLocality": "Standish",
      "addressRegion": "Wigan",
      "postalCode": "WN6 0HQ",
      "addressCountry": "UK"
    }
  },
  "possibleTreatment": {
    "@type": "HowTo",
    "name": "How Invisalign Works",
    "step": [
      { "@type": "HowToStep", "name": "Initial Consultation", "text": "Digital scans and customized treatment planning." },
      { "@type": "HowToStep", "name": "Custom Aligner Fitting", "text": "Clear aligners fitted for precise tooth movement." }
    ]
  }
}
</script>`,

  local: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": ["Dentist", "LocalBusiness", "MedicalBusiness"],
  "name": "Wallasey Village Dental Practice",
  "url": "https://www.wvdp.co.uk/",
  "slogan": "Delivering distinctive dentistry on the Wirral for over 50 years!",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "39 Leasowe Road, Wallasey Village",
    "addressLocality": "Wirral",
    "postalCode": "CH45 8NY",
    "addressCountry": "United Kingdom"
  },
  "telephone": "+0151 638 9685",
  "priceRange": "££",
  "isAcceptingNewPatients": true
}
</script>`
};

const schemaCodeEl = document.getElementById('schema-code');
const tabButtons = document.querySelectorAll('.tab-btn');
const copyBtn = document.getElementById('copy-schema');

function renderSchema(key) {
  schemaCodeEl.textContent = schemaSnippets[key];
}

renderSchema('legal');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderSchema(btn.dataset.schema);
  });
});

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(schemaCodeEl.textContent).then(() => {
    const original = copyBtn.textContent;
    copyBtn.textContent = 'Copied!';
    setTimeout(() => {
      copyBtn.textContent = original;
    }, 1800);
  });
});
