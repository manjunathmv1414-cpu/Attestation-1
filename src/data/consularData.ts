import heroVerificationImg from '../assets/images/hero_consular_verification_1795784107940.jpg';
import heroConsultantImg from '../assets/images/hero_consultant_desk_1795784113690.jpg';
import educationalDocsImg from '../assets/images/service_educational_docs_1795784115090.jpg';
import commercialTradeImg from '../assets/images/service_commercial_trade_1795784116915.jpg';
import personalPassportImg from '../assets/images/service_personal_passport_1795784117632.jpg';

export type DocumentCategoryId = 'educational' | 'personal' | 'commercial' | 'pcc';

export const ASSETS = {
  heroVerification: heroVerificationImg,
  heroConsultant: heroConsultantImg,
  educationalDocs: educationalDocsImg,
  commercialTrade: commercialTradeImg,
  personalPassport: personalPassportImg,
} as const;

export const CONTACT_INFO = {
  brandName: 'Meridian Consular',
  phoneDisplay: '+91 80 4128 7490',
  phoneHref: 'tel:+918041287490',
  whatsappNumber: '918041287490',
  email: 'desk@meridianconsular.in',
  addressLine1: 'Suite 402, Meridian Chambers, Residency Road',
  addressLine2: 'Bengaluru, Karnataka 560025, India',
  hours: 'Monday – Saturday, 9:30 AM – 6:30 PM IST',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface HeroScene {
  id: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
}

export const HERO_SCENES: HeroScene[] = [
  {
    id: 'authentication',
    label: '01. Consular Verification',
    caption: 'Embossed certificates, official seals, and passport readiness',
    image: ASSETS.heroVerification,
    alt: 'Official embossed certificates, navy passport, and brass verification stamp on a slate desk',
  },
  {
    id: 'consultation',
    label: '02. Bangalore Advisory Desk',
    caption: 'One-on-one documentation review with our Bangalore specialists',
    image: ASSETS.heroConsultant,
    alt: 'Documentation specialist assisting a client with official folders in a sunlit Bangalore office',
  },
  {
    id: 'academic',
    label: '03. Academic Credentials',
    caption: 'University degrees, diplomas, and transcripts prepared for foreign institutions',
    image: ASSETS.educationalDocs,
    alt: 'University degree certificates and navy linen academic transcript folio on an oak table',
  },
  {
    id: 'commercial',
    label: '04. Global Trade & Commerce',
    caption: 'Export invoices, certificates of origin, and corporate filings authenticated',
    image: ASSETS.commercialTrade,
    alt: 'International trade agreements and export documentation portfolios in a city boardroom',
  },
];

export interface DocumentCategory {
  id: DocumentCategoryId;
  shortLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  documents: string[];
  typicalPathway: string[];
  supportingPapers: string[];
  advisoryNote: string;
}

export const DOCUMENT_CATEGORIES: DocumentCategory[] = [
  {
    id: 'educational',
    shortLabel: 'Educational',
    title: 'Educational Documents',
    subtitle: 'Academic verification for overseas universities, healthcare licensing, and skilled migration',
    summary:
      'Whether you are pursuing postgraduate study in Europe, completing nursing registration in the UK or GCC, or onboarding for an overseas technical role, educational records require structured state and central authentication before foreign authorities recognize them.',
    ctaLabel: 'Explore Educational Attestation',
    image: ASSETS.educationalDocs,
    imageAlt: 'University degree certificates with embossed gold seals and official academic transcript folder',
    documents: [
      'Degree Certificates',
      'Diploma Certificates',
      'Mark Sheets',
      'School Certificates',
      'University Documents',
    ],
    typicalPathway: [
      'University or Issuing Board Verification (where mandated)',
      'State HRD Department / SDM Authentication',
      'Ministry of External Affairs (MEA) Attestation or Apostille',
      'Destination Embassy & MOFA Attestation (for non-Hague countries)',
    ],
    supportingPapers: [
      'Original certificate requiring authentication',
      'Clear copy of passport (front and back pages)',
      'Consolidated mark sheets or provisional certificate (where requested by HRD/Embassy)',
      'Offer letter or university admission copy (for specific embassy submissions)',
    ],
    advisoryNote:
      'State HRD requirements vary by the state where the university is located; certain destination countries accept SDM pre-authentication while others strictly require State HRD verification.',
  },
  {
    id: 'personal',
    shortLabel: 'Personal',
    title: 'Personal Documents',
    subtitle: 'Civil registration authentication for family visas, spousal sponsorship, and long-term residency',
    summary:
      'Civil status records are scrutinized closely by immigration ministries and municipal registries abroad. We assist individuals and families in sequencing notary, Home Department or SDM verification, and MEA Apostille or Embassy attestation accurately.',
    ctaLabel: 'Explore Personal Attestation',
    image: ASSETS.personalPassport,
    imageAlt: 'Linen archival document folios, civil registration certificates, and passport wallet on stone desk',
    documents: [
      'Birth Certificates',
      'Marriage Certificates',
      'Death Certificates',
      'Affidavits',
      'Personal Documents',
    ],
    typicalPathway: [
      'Notary Public Pre-Verification',
      'State Home Department or Sub-Divisional Magistrate (SDM) Authentication',
      'Ministry of External Affairs (MEA) Apostille or Attestation',
      'Destination Embassy Legalization (where applicable)',
    ],
    supportingPapers: [
      'Original civil certificate issued by municipal or registrar authority',
      'Passport copies of the applicant (and spouse/parents where relevant)',
      'Supporting identity proof matching spelling across records',
    ],
    advisoryNote:
      'Name consistency across the passport and civil certificate is essential prior to submission to avoid rejection at the state department or embassy counter.',
  },
  {
    id: 'commercial',
    shortLabel: 'Commercial',
    title: 'Commercial Documents',
    subtitle: 'Corporate and export legalization for international trade, branch setup, and tenders',
    summary:
      'Indian exporters, manufacturing groups, and expanding enterprises rely on properly legalized commercial papers to clear customs, register foreign subsidiaries, and authorize overseas signatories without shipment or contractual delays.',
    ctaLabel: 'Explore Commercial Attestation',
    image: ASSETS.commercialTrade,
    imageAlt: 'International commercial trade portfolios and export agreements on a dark conference table',
    documents: [
      'Commercial Invoices',
      'Certificate of Origin',
      'Company Documents',
      'Business Agreements',
      'Power of Attorney',
    ],
    typicalPathway: [
      'Chamber of Commerce Attestation in India',
      'Ministry of External Affairs (MEA) Attestation or Apostille',
      'Destination Embassy Commercial Section Legalization (where required)',
      'Foreign Ministry / Customs Clearance Readiness',
    ],
    supportingPapers: [
      'Original commercial document on company letterhead with authorized signatory stamp',
      'Covering letter explaining export or corporate purpose',
      'Certificate of Incorporation or IEC copy (where requested by Chamber/Embassy)',
      'Authorized signatory passport or ID copy',
    ],
    advisoryNote:
      'Commercial documents follow the Chamber of Commerce channel rather than State HRD or Home Department, and embassy fees often scale by document type or invoice value.',
  },
  {
    id: 'pcc',
    shortLabel: 'PCC',
    title: 'PCC Documents',
    subtitle: 'Police Clearance Certificate verification for overseas work permits and permanent residency',
    summary:
      'Police Clearance Certificates carry strict validity windows. Coordinated handling ensures your PCC moves through required authentication channels promptly so it remains valid when your visa officer reviews the application.',
    ctaLabel: 'Explore PCC Services',
    image: ASSETS.heroVerification,
    imageAlt: 'Official verification certificate, brass consular stamp, and passport prepared for international travel',
    documents: [
      'Police Clearance Certificates',
      'Employment-Related Documentation',
      'Immigration-Related Documentation',
    ],
    typicalPathway: [
      'Verification of Issuing Authority Format (Passport Seva Kendra / Regional Passport Office)',
      'MEA Apostille or MEA Attestation',
      'Destination Embassy Attestation (for non-Hague work or residency visas)',
      'Dispatched Ready for Visa Submission',
    ],
    supportingPapers: [
      'Original Police Clearance Certificate issued by RPO / Passport Office',
      'Copy of valid Indian passport (front, back, and observation pages)',
      'Visa category details and destination country specification',
    ],
    advisoryNote:
      'Because many embassies only accept PCCs issued within 3 to 6 months, we recommend confirming your visa filing timeline before initiating authentication.',
  },
];

export interface JourneyStep {
  stepNumber: string;
  title: string;
  shortTitle: string;
  description: string;
  detail: string;
  authority: string;
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    stepNumber: '01',
    title: 'Submit Your Enquiry',
    shortTitle: 'Enquiry',
    description:
      'Tell us which certificates you hold and your destination country via our online form, phone desk, or WhatsApp.',
    detail:
      'No commitment is required at this stage—our Bangalore desk reviews your destination rules before advising next steps.',
    authority: 'Client Intake',
  },
  {
    stepNumber: '02',
    title: 'Share Your Document Details',
    shortTitle: 'Review',
    description:
      'Share clear scans or details of your certificates, issuing state, and visa purpose so we can check eligibility and formatting.',
    detail:
      'We inspect issuing stamps, spelling alignment with your passport, and whether original laminated certificates require careful assessment.',
    authority: 'Document Pre-Check',
  },
  {
    stepNumber: '03',
    title: 'Receive Process Guidance',
    shortTitle: 'Guidance',
    description:
      'Receive a transparent breakdown of the applicable authentication route, supporting papers, estimated timelines, and service charges.',
    detail:
      'You will know upfront whether your destination requires a Hague MEA Apostille or full Embassy & MOFA Attestation.',
    authority: 'Consular Advisory',
  },
  {
    stepNumber: '04',
    title: 'Complete Required Verification',
    shortTitle: 'State / Chamber',
    description:
      'Documents undergo mandatory pre-authentication through the relevant State HRD, Home Department, SDM, or Chamber of Commerce.',
    detail:
      'The pre-authentication authority depends strictly on whether the document is educational, personal, commercial, or PCC.',
    authority: 'State / Chamber Level',
  },
  {
    stepNumber: '05',
    title: 'MEA Apostille or Attestation, Where Applicable',
    shortTitle: 'MEA Stage',
    description:
      'Authenticated documents are presented to the Ministry of External Affairs (MEA), Government of India for official attestation or Hague Apostille sticker.',
    detail:
      'For Hague Convention destination countries, the MEA Apostille sticker typically completes the Indian legalization stage.',
    authority: 'Ministry of External Affairs',
  },
  {
    stepNumber: '06',
    title: 'Embassy Attestation, Where Required',
    shortTitle: 'Embassy / MOFA',
    description:
      'For non-Hague destinations such as the UAE, Saudi Arabia, Qatar, or Kuwait, documents proceed to the respective foreign embassy in India.',
    detail:
      'Where applicable, guidance is also provided for post-arrival MOFA attestation in the destination country.',
    authority: 'Foreign Mission',
  },
  {
    stepNumber: '07',
    title: 'Receive Your Documents',
    shortTitle: 'Delivery',
    description:
      'Once final seals and stickers are verified for accuracy, your originals are handed over at our Bangalore office or dispatched via tracked courier.',
    detail:
      'Every dossier undergoes a final completeness inspection before release to you.',
    authority: 'Verified Handover',
  },
];

export type CountryRegion = 'middle-east' | 'europe' | 'americas-oceania';

export interface DestinationCountry {
  id: string;
  name: string;
  region: CountryRegion;
  regionLabel: string;
  pathwayType: 'Embassy Attestation' | 'MEA Apostille' | 'Apostille / Consular Guidance';
  summary: string;
  processChain: string[];
  keyNote: string;
  commonUses: string[];
  mapX: number;
  mapY: number;
}

// Equirectangular projection coordinates on 1000x500 SVG viewport:
// x = ((lon + 180) / 360) * 1000
// y = ((90 - lat) / 180) * 500
// Bangalore, India: lat 12.97, lon 77.59 -> x: 716, y: 214
export const BANGALORE_COORDS = { x: 716, y: 214, label: 'Bengaluru, India' } as const;

export const DESTINATION_COUNTRIES: DestinationCountry[] = [
  {
    id: 'uae',
    name: 'UAE',
    region: 'middle-east',
    regionLabel: 'Middle East',
    pathwayType: 'Embassy Attestation',
    summary:
      'The United Arab Emirates is not a Hague Apostille Convention signatory. Indian educational, personal, and commercial documents require full Embassy Attestation in India followed by UAE MOFAIC attestation.',
    processChain: [
      'State HRD / SDM / Chamber of Commerce',
      'MEA Attestation (India)',
      'UAE Embassy Attestation (New Delhi / Mumbai)',
      'UAE MOFAIC Attestation (Optional / Destination)',
    ],
    keyNote:
      'Employment visas in Dubai and Abu Dhabi typically require attested degree certificates, while family residency visas require attested marriage and birth certificates.',
    commonUses: ['Employment Visas', 'Family Sponsorship', 'Company Setup'],
    mapX: 651,
    mapY: 182,
  },
  {
    id: 'saudi-arabia',
    name: 'Saudi Arabia',
    region: 'middle-east',
    regionLabel: 'Middle East',
    pathwayType: 'Embassy Attestation',
    summary:
      'Saudi Arabia has specific documentation rules for employment, engineering, and healthcare professionals, often involving HRD verification, MEA attestation, and Royal Embassy of Saudi Arabia legalization.',
    processChain: [
      'State HRD / Home / Chamber Pre-Authentication',
      'MEA Attestation (India)',
      'Saudi Embassy Attestation (with Cultural Attaché where required)',
      'Saudi MOFA Verification (where applicable)',
    ],
    keyNote:
      'Educational degrees for Saudi work visas frequently require verified university transcripts and an employer offer letter matching the qualification.',
    commonUses: ['Skilled Employment', 'Healthcare Licensing', 'Commercial Trade'],
    mapX: 625,
    mapY: 184,
  },
  {
    id: 'qatar',
    name: 'Qatar',
    region: 'middle-east',
    regionLabel: 'Middle East',
    pathwayType: 'Embassy Attestation',
    summary:
      'Qatar requires Indian certificates to pass through state authentication, MEA attestation, and Qatar Embassy attestation before acceptance by Qatari employers and ministries.',
    processChain: [
      'State HRD / SDM / Chamber of Commerce',
      'MEA Attestation (India)',
      'Embassy of the State of Qatar Attestation',
      'Qatar MOFA Attestation',
    ],
    keyNote:
      'For degree attestation, Qatari authorities commonly request the original degree alongside final-year or consolidated mark sheets and bona fide confirmation.',
    commonUses: ['Work Permits', 'Family Residence', 'Corporate Contracts'],
    mapX: 642,
    mapY: 179,
  },
  {
    id: 'kuwait',
    name: 'Kuwait',
    region: 'middle-east',
    regionLabel: 'Middle East',
    pathwayType: 'Embassy Attestation',
    summary:
      'Kuwait Embassy attestation is mandatory for Indian educational, civil, PCC, and commercial documents presented to Kuwaiti ministries, hospitals, or corporate sponsors.',
    processChain: [
      'State HRD / Home / SDM / Chamber',
      'MEA Attestation (India)',
      'Embassy of the State of Kuwait Attestation',
      'Kuwait MOFA (Destination)',
    ],
    keyNote:
      'PCC attestation for Kuwait employment visas is strictly time-sensitive; ensure your PCC issuance date aligns with embassy submission windows.',
    commonUses: ['PCC for Work Visas', 'Healthcare & Engineering Roles', 'Family Visas'],
    mapX: 632,
    mapY: 168,
  },
  {
    id: 'oman',
    name: 'Oman',
    region: 'middle-east',
    regionLabel: 'Middle East',
    pathwayType: 'Apostille / Consular Guidance',
    summary:
      'Oman is a member of the Hague Apostille Convention, allowing MEA Apostille for many personal and educational documents—though certain employers and commercial filings still specify Embassy or MOFA steps.',
    processChain: [
      'State HRD / SDM / Chamber Pre-Verification',
      'MEA Apostille (for Hague-eligible filings) OR MEA + Embassy Attestation',
      'Confirmation against Omani Sponsor Requirements',
    ],
    keyNote:
      'We verify your exact employer or Ministry of Labour letter before initiating so you avoid unnecessary steps or re-submission.',
    commonUses: ['Employment Onboarding', 'Family Joining Visas', 'Export Invoices'],
    mapX: 658,
    mapY: 191,
  },
  {
    id: 'bahrain',
    name: 'Bahrain',
    region: 'middle-east',
    regionLabel: 'Middle East',
    pathwayType: 'Apostille / Consular Guidance',
    summary:
      'Bahrain participates in the Hague Apostille Convention for public documents, while specific commercial papers or institutional applications may request Embassy or Chamber confirmation.',
    processChain: [
      'Notary & State / SDM / Chamber Authentication',
      'MEA Apostille (where accepted) or Consular Legalization',
      'Bahrain Authority Verification (where applicable)',
    ],
    keyNote:
      'Checking whether your receiving institution in Bahrain accepts a standard MEA Apostille saves both processing time and consular expense.',
    commonUses: ['Work Residency', 'Civil Status Registration', 'Trade Documents'],
    mapX: 640,
    mapY: 177,
  },
  {
    id: 'germany',
    name: 'Germany',
    region: 'europe',
    regionLabel: 'Europe',
    pathwayType: 'MEA Apostille',
    summary:
      'As a Hague Convention member, Germany generally requires MEA Apostille on Indian public documents (such as birth, marriage, and certain educational records), subject to specific German embassy or Standesamt rules.',
    processChain: [
      'Notary & State Home / HRD / SDM Verification',
      'MEA Apostille Sticker (Government of India)',
      'Certified Translation (where requested by German authority)',
    ],
    keyNote:
      'Certain German municipal offices (Standesamt) or visa sections may conduct independent document verification in addition to apostille; we advise based on your visa category.',
    commonUses: ['EU Blue Card', 'Opportunity Card & Study', 'Family Reunion'],
    mapX: 529,
    mapY: 108,
  },
  {
    id: 'france',
    name: 'France',
    region: 'europe',
    regionLabel: 'Europe',
    pathwayType: 'MEA Apostille',
    summary:
      'France recognizes the Hague Apostille issued by India’s Ministry of External Affairs for civil, academic, and PCC records used in study, long-stay work, and family applications.',
    processChain: [
      'State / SDM / Chamber Authentication',
      'MEA Apostille (India)',
      'Sworn French Translation (if required by prefecture)',
    ],
    keyNote:
      'Birth and marriage certificates submitted to French prefectures should be recent official extracts before apostilling.',
    commonUses: ['Higher Education', 'Talent Passport', 'Civil Registration'],
    mapX: 506,
    mapY: 120,
  },
  {
    id: 'italy',
    name: 'Italy',
    region: 'europe',
    regionLabel: 'Europe',
    pathwayType: 'MEA Apostille',
    summary:
      'Italy accepts MEA Apostille on Indian educational and personal documents, often paired with Declaration of Value (DOV) preparation for university admissions and work permits.',
    processChain: [
      'State HRD / SDM Verification',
      'MEA Apostille Sticker',
      'Italian Translation & Consulate DOV Guidance (where needed)',
    ],
    keyNote:
      'Italian universities frequently require both the degree certificate and consolidated transcripts to carry MEA Apostille.',
    commonUses: ['University Admissions (DOV)', 'Work Visas', 'Family Reunification'],
    mapX: 535,
    mapY: 134,
  },
  {
    id: 'spain',
    name: 'Spain',
    region: 'europe',
    regionLabel: 'Europe',
    pathwayType: 'MEA Apostille',
    summary:
      'Spain is a Hague Convention signatory requiring MEA Apostille on Indian PCCs, birth/marriage certificates, and academic diplomas submitted for Spanish student, nomad, or work visas.',
    processChain: [
      'State / SDM / Issuing Verification',
      'MEA Apostille (India)',
      'Sworn Spanish Translation (Traductor Jurado, where requested)',
    ],
    keyNote:
      'Police Clearance Certificates for Spanish long-term visas must typically be apostilled within their validity period prior to consulate submission.',
    commonUses: ['Student Visas', 'Digital Nomad & Work Visas', 'Residency Filings'],
    mapX: 490,
    mapY: 138,
  },
  {
    id: 'netherlands',
    name: 'Netherlands',
    region: 'europe',
    regionLabel: 'Europe',
    pathwayType: 'MEA Apostille',
    summary:
      'Dutch municipalities (BRP registration) and the IND require MEA Apostille on Indian birth and marriage certificates for highly skilled migrants and their accompanying family members.',
    processChain: [
      'Notary & SDM / State Home Department Verification',
      'MEA Apostille (India)',
      'Ready for Dutch Municipal Registration',
    ],
    keyNote:
      'Ensure both parents’ names and place of birth match your passport exactly before apostilling for municipal BRP registration in the Netherlands.',
    commonUses: ['Highly Skilled Migrant', 'Partner Registration', 'Municipal BRP'],
    mapX: 515,
    mapY: 105,
  },
  {
    id: 'united-kingdom',
    name: 'United Kingdom',
    region: 'europe',
    regionLabel: 'Europe',
    pathwayType: 'MEA Apostille',
    summary:
      'The United Kingdom recognizes Indian MEA Apostille under the Hague Convention for civil, academic, corporate, and legal documents requiring formal cross-border legalization.',
    processChain: [
      'Notary / State / SDM / Chamber Pre-Authentication',
      'MEA Apostille (India)',
      'Verification for UK Employer, NMC, or Home Office Use',
    ],
    keyNote:
      'Requirements differ between UKVI visa filings, professional licensing bodies, and legal deeds—we confirm whether apostille is mandated for your exact dossier.',
    commonUses: ['Healthcare & Skilled Worker', 'UK Study & Legal Deeds', 'Corporate Filings'],
    mapX: 495,
    mapY: 102,
  },
  {
    id: 'australia',
    name: 'Australia',
    region: 'americas-oceania',
    regionLabel: 'Americas & Oceania',
    pathwayType: 'MEA Apostille',
    summary:
      'Australia is a Hague Apostille Convention member. Where formal legalization of Indian civil, educational, or commercial records is requested by Australian bodies, MEA Apostille applies.',
    processChain: [
      'State / SDM / Chamber Authentication',
      'MEA Apostille (Government of India)',
      'Ready for Australian Institution or Legal Filing',
    ],
    keyNote:
      'While many Australian migration filings rely on certified copies, specific legal, corporate, and civil registrations formally request an MEA Apostille.',
    commonUses: ['Skills & Study Documentation', 'Civil Records', 'Commercial Powers of Attorney'],
    mapX: 872,
    mapY: 320,
  },
  {
    id: 'canada',
    name: 'Canada',
    region: 'americas-oceania',
    regionLabel: 'Americas & Oceania',
    pathwayType: 'MEA Apostille',
    summary:
      'Canada joined the Hague Apostille Convention in January 2024. Eligible Indian public documents destined for Canadian authorities now use the streamlined MEA Apostille route where legalization is requested.',
    processChain: [
      'State / SDM / Chamber Pre-Authentication',
      'MEA Apostille (India)',
      'Submission to Canadian Authority or Institution',
    ],
    keyNote:
      'Immigration programs like Express Entry have separate ECA rules, whereas civil, legal, and corporate documents requiring cross-border authentication utilize MEA Apostille.',
    commonUses: ['Legal & Civil Filings', 'Corporate Authorization', 'Academic Verification'],
    mapX: 205,
    mapY: 94,
  },
  {
    id: 'united-states',
    name: 'United States',
    region: 'americas-oceania',
    regionLabel: 'Americas & Oceania',
    pathwayType: 'MEA Apostille',
    summary:
      'The United States is a Hague Convention signatory. Indian birth, marriage, academic, and corporate documents requiring formal authentication for US courts, agencies, or institutions use MEA Apostille.',
    processChain: [
      'Notary & State / SDM / Chamber Verification',
      'MEA Apostille (India)',
      'Accepted Across US Federal & State Authorities',
    ],
    keyNote:
      'Always verify whether your US university or licensing board requires an apostilled original or a sealed transcript evaluation alongside apostille.',
    commonUses: ['USCIS & Civil Filings', 'Higher Education', 'Corporate & Legal Deeds'],
    mapX: 222,
    mapY: 142,
  },
];

export interface WhyChoosePillar {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    number: '01',
    title: 'Professional Documentation Assistance',
    description:
      'Structured pre-verification of every certificate before submission, reducing preventable rejections caused by mismatched names, missing seals, or incorrect routing.',
  },
  {
    number: '02',
    title: 'Guidance on Attestation Procedures',
    description:
      'Clear explanation of State HRD, Home Department, SDM, Chamber of Commerce, MEA Apostille, and Embassy Attestation sequences tailored to your destination.',
  },
  {
    number: '03',
    title: 'Support Across Multiple Document Categories',
    description:
      'Coordinated handling across educational degrees, personal civil records, commercial trade documents, and Police Clearance Certificates under one roof.',
  },
  {
    number: '04',
    title: 'Customer-Focused Communication',
    description:
      'Direct updates from our Bangalore documentation desk at every authentication milestone—without opaque jargon or unanswered follow-ups.',
  },
  {
    number: '05',
    title: 'Convenient Enquiry Process',
    description:
      'Begin online, by telephone, or via WhatsApp with rapid document checklists and transparent step-by-step preparation advice before handing over originals.',
  },
  {
    number: '06',
    title: 'International Documentation Guidance',
    description:
      'Up-to-date procedural familiarity with Hague Apostille Convention countries as well as GCC and non-Hague Embassy & MOFA frameworks.',
  },
];

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  relatedService: DocumentCategoryId;
  relatedServiceLabel: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string;
  }[];
  keyTakeaway: string;
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'apostille-vs-embassy',
    title: 'Apostille vs Embassy Attestation: Key Differences',
    category: 'Foundations',
    readTime: '4 min read',
    relatedService: 'educational',
    relatedServiceLabel: 'Educational & Personal Attestation',
    excerpt:
      'Understand when an Indian certificate needs a Hague Convention MEA Apostille sticker versus multi-tier Embassy and MOFA Attestation.',
    sections: [
      {
        heading: 'When MEA Apostille Applies',
        body: 'If your destination country is a signatory to the 1961 Hague Apostille Convention—such as Germany, Italy, France, the Netherlands, Spain, the UK, the US, Australia, or Canada—the Ministry of External Affairs (MEA) affixes a square computer-generated Apostille sticker after required state or SDM pre-authentication. In most standard filings, separate embassy legalization is not required after apostille.',
      },
      {
        heading: 'When Embassy Attestation Applies',
        body: 'Countries outside the Hague Convention—including the UAE, Saudi Arabia, Qatar, and Kuwait—require traditional diplomatic legalization. After state or Chamber of Commerce verification and MEA Attestation, the document must be stamped by the destination country’s embassy or consulate in India, and often followed by MOFA attestation abroad.',
      },
      {
        heading: 'Confirming Before You Submit',
        body: 'Requirements can vary by visa subclass, university, or employer. Verifying the exact authentication chain before initiating state verification protects your timeline and prevents duplicate fees.',
      },
    ],
    keyTakeaway:
      'The destination country’s treaty status—not just the document type—determines whether you need an MEA Apostille or Embassy Attestation.',
  },
  {
    id: 'what-is-mea-apostille',
    title: 'What Is MEA Apostille?',
    category: 'MEA Guidelines',
    readTime: '3 min read',
    relatedService: 'personal',
    relatedServiceLabel: 'Personal Document Services',
    excerpt:
      'A clear overview of the Ministry of External Affairs Apostille sticker, online verification codes, and how Indian public documents qualify.',
    sections: [
      {
        heading: 'The Role of the Ministry of External Affairs',
        body: 'In India, the Ministry of External Affairs (MEA) is the sole central authority designated to issue Apostilles under the Hague Convention. The MEA does not authenticate raw documents directly; it authenticates the signature and seal of the designated Indian state or sub-divisional officer who pre-verified the record.',
      },
      {
        heading: 'Digital Verification Features',
        body: 'Modern Indian Apostille stickers include a unique identification number and QR verification reference that foreign immigration officers, universities, and registries can inspect online to confirm authenticity.',
      },
    ],
    keyTakeaway:
      'An MEA Apostille confirms the legal origin of an Indian public document across over 120 Hague Convention member nations.',
  },
  {
    id: 'degree-certificate-attestation-india',
    title: 'How to Get Degree Certificate Attestation in India',
    category: 'Educational',
    readTime: '5 min read',
    relatedService: 'educational',
    relatedServiceLabel: 'Educational Document Attestation',
    excerpt:
      'Step-by-step preparation for university degrees, diplomas, and mark sheets—covering HRD vs SDM routing and supporting papers.',
    sections: [
      {
        heading: 'State HRD vs SDM Pre-Authentication',
        body: 'Certain destination embassies—most notably Saudi Arabia, Qatar, and specific European university DOV tracks—strictly require Human Resource Development (HRD) attestation from the state where the university is located. Other destinations permit Sub-Divisional Magistrate (SDM) authentication prior to MEA processing, which can significantly reduce turnaround time.',
      },
      {
        heading: 'Preparing Your Academic Dossier',
        body: 'Keep your original convocation degree certificate unlaminated where possible (or consult before attempting removal), alongside clear copies of your passport and consolidated mark sheets.',
      },
    ],
    keyTakeaway:
      'Always confirm whether your destination embassy mandates State HRD verification or accepts SDM pre-authentication before submitting your degree.',
  },
  {
    id: 'birth-marriage-certificate-process',
    title: 'Birth and Marriage Certificate Attestation Process',
    category: 'Personal',
    readTime: '4 min read',
    relatedService: 'personal',
    relatedServiceLabel: 'Personal Certificate Attestation',
    excerpt:
      'Essential steps for authenticating Indian civil certificates for dependent visas, spousal relocation, and foreign municipal registration.',
    sections: [
      {
        heading: 'Checking Registrar Format & Name Alignment',
        body: 'Before authentication begins, confirm that names, dates, and places of birth or marriage match your passport exactly. Older handwritten or regional-language certificates may need a fresh municipal extract or certified English translation before state submission.',
      },
      {
        heading: 'Sequencing Home Department, MEA, and Embassy',
        body: 'Personal documents move from Notary verification to the State Home Department or SDM, followed by MEA Apostille (for Hague countries) or MEA plus Embassy Attestation (for GCC and non-Hague destinations).',
      },
    ],
    keyTakeaway:
      'Verify spelling consistency between your passport and civil certificate before initiating attestation to prevent municipal or consular rejection.',
  },
  {
    id: 'commercial-document-requirements',
    title: 'Commercial Document Attestation Requirements',
    category: 'Commercial',
    readTime: '4 min read',
    relatedService: 'commercial',
    relatedServiceLabel: 'Commercial Document Attestation',
    excerpt:
      'How Indian exporters and companies legalize commercial invoices, certificates of origin, board resolutions, and powers of attorney.',
    sections: [
      {
        heading: 'Chamber of Commerce Pre-Authentication',
        body: 'Unlike personal or educational records, commercial documents must first be authenticated by a recognized Chamber of Commerce in India. Each page must bear the company seal and authorized signatory signature.',
      },
      {
        heading: 'MEA and Foreign Embassy Commercial Legalization',
        body: 'Following Chamber endorsement, documents proceed to the MEA and—for non-Hague trading partners in the Middle East—the respective Embassy commercial wing. Embassy legalization charges may depend on invoice value or document count.',
      },
    ],
    keyTakeaway:
      'Commercial papers always route through the Chamber of Commerce prior to MEA and Embassy legalization.',
  },
  {
    id: 'pcc-attestation-overseas',
    title: 'PCC Attestation for Overseas Applications',
    category: 'PCC & Immigration',
    readTime: '3 min read',
    relatedService: 'pcc',
    relatedServiceLabel: 'PCC Attestation Services',
    excerpt:
      'Timing considerations and authentication procedures for Police Clearance Certificates required for foreign employment and residency.',
    sections: [
      {
        heading: 'Validity Windows Matter',
        body: 'Most foreign immigration authorities only accept Police Clearance Certificates issued within the preceding 3 to 6 months. Planning your MEA Apostille or Embassy Attestation immediately upon receiving your Passport Seva Kendra PCC protects your filing schedule.',
      },
      {
        heading: 'Matching the Destination Requirement',
        body: 'For European countries like Spain, Italy, or Germany, an MEA Apostille is typically requested on the original RPO-issued PCC. For Kuwait and other non-Hague destinations, MEA Attestation followed by Embassy Attestation is required.',
      },
    ],
    keyTakeaway:
      'Obtain your PCC from the Regional Passport Office (Passport Seva) and initiate authentication promptly so validity does not lapse before visa submission.',
  },
];

export interface CustomerStory {
  id: string;
  quote: string;
  clientName: string;
  role: string;
  route: string;
  documentScope: string;
  outcome: string;
  image: string;
  imageAlt: string;
}

export const CUSTOMER_STORIES: CustomerStory[] = [
  {
    id: 'healthcare-uk',
    quote:
      'I was relocating from Bengaluru for a clinical nursing role and was unsure which nursing transcripts required MEA Apostille versus simple verification. Their desk walked through every sheet on day one and kept me updated until the courier arrived back at my residence.',
    clientName: 'Ananya Nair',
    role: 'Registered Nurse · Healthcare Relocation',
    route: 'Bengaluru → United Kingdom',
    documentScope: 'B.Sc Nursing Degree, PCC & Birth Certificate',
    outcome: 'Completed MEA Apostille ahead of sponsor onboarding deadline.',
    image: ASSETS.heroConsultant,
    imageAlt: 'Documentation advisor reviewing relocation documents with a client in Bengaluru',
  },
  {
    id: 'engineering-uae',
    quote:
      'My Dubai employment contract required degree attestation plus marriage and birth certificate legalization for my family visa. Having one Bangalore team coordinate State authentication, MEA, and UAE Embassy stamps saved weeks of uncertainty.',
    clientName: 'Karthik Subramanian',
    role: 'Senior Structural Engineer · Infrastructure Sector',
    route: 'Bengaluru → United Arab Emirates',
    documentScope: 'B.E. Degree, Marriage & Birth Certificates',
    outcome: 'All three certificates cleared UAE Embassy & MOFAIC guidance without re-submission.',
    image: ASSETS.educationalDocs,
    imageAlt: 'Authenticated academic degree certificates and linen dossier',
  },
  {
    id: 'tech-germany',
    quote:
      'For my EU Blue Card and municipal registration, the checklist felt overwhelming at first. Meridian Consular explained the exact Hague Apostille sequence for Karnataka-issued civil records and flagged a minor spelling discrepancy before filing.',
    clientName: 'Rohan Deshmukh',
    role: 'Principal Systems Architect · Enterprise Software',
    route: 'Bengaluru → Germany',
    documentScope: 'Marriage Certificate, Birth Certificate & Degree',
    outcome: 'Pre-check prevented rejection; apostilled dossier accepted at first appointment.',
    image: ASSETS.personalPassport,
    imageAlt: 'Prepared civil documentation folios and passport wallet',
  },
  {
    id: 'export-oman',
    quote:
      'When we expanded distribution into the Gulf, our commercial invoices and Power of Attorney needed rapid Chamber of Commerce and MEA authentication. Their commercial desk handled the entire sequence with complete clarity on fees and timelines.',
    clientName: 'Meera Rajagopal',
    role: 'Export Operations Director · Precision Manufacturing',
    route: 'Bengaluru → Oman & Qatar',
    documentScope: 'Commercial Invoices, Certificate of Origin & POA',
    outcome: 'Legalized commercial pack cleared customs and distributor registration on schedule.',
    image: ASSETS.commercialTrade,
    imageAlt: 'International commercial export documentation portfolios in a boardroom',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-embassy-attestation',
    question: 'What is embassy attestation?',
    answer:
      'Embassy attestation is the official diplomatic authentication of an Indian document by the embassy or consulate of the destination country in India. It is required for countries that are not members of the Hague Apostille Convention—such as the UAE, Saudi Arabia, Qatar, and Kuwait—after mandatory state/Chamber verification and Ministry of External Affairs (MEA) attestation.',
  },
  {
    id: 'what-is-apostille',
    question: 'What is an apostille certificate?',
    answer:
      'An apostille is a standardized square authentication sticker issued in India by the Ministry of External Affairs (MEA) under the 1961 Hague Convention. It verifies the authenticity of the issuing officer’s signature and seal so your Indian document is legally recognized across Hague Convention member countries without separate embassy legalization.',
  },
  {
    id: 'difference-apostille-embassy',
    question: 'What is the difference between apostille and embassy attestation?',
    answer:
      'The difference depends on the destination country. MEA Apostille is used for Hague Convention countries (such as Germany, France, Italy, Spain, the Netherlands, the UK, the US, Australia, and Canada) and typically concludes at the MEA stage. Embassy Attestation is used for non-Hague countries (such as the UAE, Saudi Arabia, Qatar, and Kuwait), requiring an additional stamp from that country’s embassy in India and often MOFA attestation abroad.',
  },
  {
    id: 'which-documents-mea',
    question: 'Which documents require MEA authentication?',
    answer:
      'Educational documents (degrees, diplomas, mark sheets), personal civil records (birth, marriage, death certificates, affidavits), commercial documents (invoices, certificates of origin, powers of attorney, company filings), and Police Clearance Certificates (PCC) require MEA attestation or apostille whenever an overseas government, embassy, university, or employer requests formally legalized Indian documentation.',
  },
  {
    id: 'how-attest-degree',
    question: 'How can I attest my degree certificate?',
    answer:
      'Degree certificate authentication begins with pre-authentication—either through the respective State Human Resource Development (HRD) department or via the Sub-Divisional Magistrate (SDM), depending on the destination country’s rules. The certificate then goes to the MEA for Apostille or Attestation, and finally to the destination embassy if required. Share your degree details and destination country with our team for the exact route.',
  },
  {
    id: 'birth-marriage-apostilled',
    question: 'Can birth and marriage certificates be apostilled?',
    answer:
      'Yes. Original Indian birth and marriage certificates issued by recognized municipal corporations or marriage registrars can be apostilled by the MEA after Notary and State Home Department or SDM pre-authentication, provided they are being submitted to a Hague Convention member country.',
  },
  {
    id: 'required-for-pcc',
    question: 'What is required for PCC attestation?',
    answer:
      'You will need the original Police Clearance Certificate (typically issued by the Regional Passport Office / Passport Seva Kendra), clear copies of your valid passport, and confirmation of your destination country and visa type. Because PCCs carry limited validity windows, we advise starting authentication promptly after issuance.',
  },
  {
    id: 'how-long-process',
    question: 'How long does the attestation process take?',
    answer:
      'Processing time varies by document category, the Indian state where the document was issued, whether State HRD verification is mandatory, and the specific embassy’s current queue. SDM + MEA Apostille pathways are generally faster than State HRD + Embassy Attestation pathways. We provide a realistic timeline estimate once we review your document scans and destination.',
  },
  {
    id: 'other-indian-states',
    question: 'Can customers from other Indian states apply?',
    answer:
      'Yes. While our advisory office is based in Bengaluru, we assist applicants holding certificates issued across Karnataka and other Indian states, as well as NRIs currently residing abroad. Documents can be coordinated via secure tracked courier with transparent milestone updates throughout the process.',
  },
];
