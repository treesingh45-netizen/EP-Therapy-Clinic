import type { PageId } from '../utils/clinicLogic';

export const CLINIC_INFO = {
  name: 'EP Therapy Clinic',
  fullName: 'EP Therapy Clinic – Elite Performance Therapy',
  specialist: 'Mohsin',
  specialistPhoto: '/images/mohsin-profile.jpg',
  tagline: 'Move Better. Perform Better. Live Better.',
  address: '14 Heatherfield Place, Ashton-on-Ribble, Preston PR2 2DP, United Kingdom',
  shortAddress: '14 Heatherfield Place, Ashton-on-Ribble, Preston PR2 2DP',
  phone: '07496237089',
  phoneHref: 'tel:07496237089',
  email: 'contact@eptherapy.co.uk',
  emailHref: 'mailto:contact@eptherapy.co.uk',
  socialHandle: '@eptherapyclinic',
  facebookUrl: 'https://www.facebook.com/eptherapyclinic',
  instagramUrl: 'https://www.instagram.com/eptherapyclinic',
  twitterUrl: 'https://twitter.com/eptherapyclinic',
  domain: 'eptherapyclinic.co.uk',
  logoSrc: '/assets/aistudio/image_8fb9e992.png',
};

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TreatmentSummary {
  id: Exclude<PageId, 'home' | 'about' | 'contact'>;
  number: string;
  title: string;
  subtitle: string;
  path: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
}

export const TREATMENTS_OVERVIEW: TreatmentSummary[] = [
  {
    id: 'cupping-therapy',
    number: '01',
    title: 'Cupping Therapy',
    subtitle: 'Wet (Hijama), Dry, Glass & Bamboo',
    path: '/cupping-therapy',
    image: '/images/cupping-back-modern.jpg',
    imageAlt: 'Practitioner placing a suction cup carefully on the upper back during a clinical cupping session',
    summary:
      'Targeted decompression therapy designed to encourage local blood flow, ease myofascial restriction, and support recovery across overworked muscle groups.',
    highlights: ['Wet Cupping (Hijama)', 'Dry Cupping', 'Glass Cupping', 'Bamboo Cupping'],
  },
  {
    id: 'graston-therapy',
    number: '02',
    title: 'Graston Therapy',
    subtitle: 'Instrument-Assisted Soft Tissue Mobilisation',
    path: '/graston-therapy',
    image: '/images/graston-clinical-achilles.jpg',
    imageAlt: 'Specialist performing clinical lower-limb soft tissue therapy on an athlete in a modern treatment room',
    summary:
      'Precision stainless-steel instruments used alongside clinical assessment to detect and treat soft tissue adhesions, fascial tightness, and scar tissue restriction.',
    highlights: ['Tendon & Ligament Care', 'Fascial Release', 'Movement Restoration'],
  },
  {
    id: 'injury-manipulation',
    number: '03',
    title: 'Injury Manipulation',
    subtitle: 'Targeted Manual & Joint Mobilisation',
    path: '/injury-manipulation',
    image: '/images/manipulation-knee.jpg',
    imageAlt: 'Therapist performing hands-on knee joint assessment and manual manipulation',
    summary:
      'Structured hands-on manual therapy aimed at easing joint stiffness, addressing mechanical discomfort, and supporting functional movement patterns.',
    highlights: ['Back & Neck Care', 'Joint Mobilisation', 'Sports Injury Support'],
  },
  {
    id: 'sports-massage',
    number: '04',
    title: 'Sports Massage',
    subtitle: 'Pre-Activity, Post-Activity & Maintenance',
    path: '/sports-massage',
    image: '/images/deep-tissue-back.jpg',
    imageAlt: 'Close-up of deep tissue sports massage applied along the muscular structures of the back',
    summary:
      'Purpose-built soft tissue bodywork tailored to runners, gym members, competitive athletes, and active individuals looking to recover well and stay resilient.',
    highlights: ['Pre-Event Preparation', 'Post-Event Recovery', 'Ongoing Maintenance'],
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Thorough One-to-One Assessment',
    description:
      'Every appointment begins with a structured discussion of your history, movement demands, and areas of discomfort so your session is tailored rather than routine.',
  },
  {
    number: '02',
    title: 'Focused Multi-Modality Approach',
    description:
      'Where clinically appropriate, cupping, Graston soft tissue work, manual manipulation, and sports massage can be coordinated into a coherent recovery plan.',
  },
  {
    number: '03',
    title: 'Grounded, Transparent Care',
    description:
      'We set realistic expectations, explain every procedure beforehand, check comfort levels continuously, and never make unsupported claims or rushed promises.',
  },
  {
    number: '04',
    title: 'Convenient Ashton-on-Ribble Location',
    description:
      'Based at 14 Heatherfield Place in Preston (PR2 2DP), offering calm, private clinical appointments for local residents, commuters, and sports clubs.',
  },
];

export const TREATMENT_BENEFITS = [
  {
    title: 'Supports Joint & Muscle Mobility',
    description:
      'Targeted manual release and decompression may help reduce local stiffness and support smoother day-to-day and athletic movement.',
  },
  {
    title: 'Encourages Local Circulation',
    description:
      'Cupping and soft tissue techniques aim to stimulate regional blood flow and tissue oxygenation around fatigued or overloaded structures.',
  },
  {
    title: 'Addresses Soft Tissue Tension',
    description:
      'Structured deep tissue work and instrument-assisted mobilisation can help ease myofascial tightness linked to training load or desk posture.',
  },
  {
    title: 'Assists Training Continuity',
    description:
      'Regular maintenance sessions alongside sensible load management can help active individuals stay consistent in the gym, on the pitch, or on the road.',
  },
  {
    title: 'Individualised Aftercare Guidance',
    description:
      'Each visit concludes with practical hydration, mobility, and pacing advice suited to your specific treatment and lifestyle.',
  },
  {
    title: 'Clear Clinical Boundaries',
    description:
      'Where symptoms fall outside manual therapy scope, we advise promptly on seeking GP or medical specialist evaluation.',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What happens during my first appointment at EP Therapy Clinic?',
    answer:
      'Your initial visit begins with a calm, one-to-one consultation with Mohsin to review your symptoms, medical history, training or work habits, and goals. Following an assessment, we discuss the most suitable treatment approach and confirm your consent before beginning.',
  },
  {
    question: 'How do I know which treatment to book?',
    answer:
      'If you are unsure whether Cupping Therapy, Graston Therapy, Injury Manipulation, or Sports Massage is best suited to your needs, you can select Initial Consultation & Assessment when submitting your enquiry and describe your symptoms in the message box.',
  },
  {
    question: 'Are treatment outcomes guaranteed?',
    answer:
      'No ethical healthcare or manual therapy clinic can guarantee specific results, as individual recovery depends on many factors including tissue health, lifestyle, and activity load. Our focus is on thorough assessment, responsible hands-on care, and clear communication.',
  },
  {
    question: 'How are appointments confirmed after I submit the booking form?',
    answer:
      'Submitting the online form sends an appointment request directly to our clinic team. Availability is confirmed directly by the clinic via telephone or email before your slot is finalised.',
  },
  {
    question: 'Where in Preston is the clinic located?',
    answer:
      'EP Therapy Clinic is situated at 14 Heatherfield Place, Ashton-on-Ribble, Preston PR2 2DP, United Kingdom, easily accessible from central Preston and surrounding Lancashire areas.',
  },
];

export interface CuppingTypeDetail {
  id: string;
  number: string;
  name: string;
  tagline: string;
  overview: string;
  howItWorks: string;
  potentialBenefits: string[];
  procedureSteps: string[];
  suitability: string;
  precautions: string;
}

export const CUPPING_TYPES: CuppingTypeDetail[] = [
  {
    id: 'wet-cupping',
    number: '01',
    name: 'Wet Cupping (Hijama)',
    tagline: 'Traditional two-stage decompression and controlled superficial release',
    overview:
      'Wet Cupping, widely known as Hijama, is a traditional therapeutic practice performed in a clean, strictly hygienic clinical environment using single-use sterile equipment.',
    howItWorks:
      'First, gentle suction is applied to specific anatomical zones for several minutes to draw local blood flow toward the surface. The cups are then removed, tiny superficial micro-incisions are made using a sterile single-use blade, and cups are reapplied briefly under controlled vacuum before the area is cleansed and dressed.',
    potentialBenefits: [
      'May assist with feelings of deep muscular heaviness and localised congestion',
      'Supports relaxation and perceived relief in chronically tense back and shoulder regions',
      'Encourages local micro-circulation as part of a holistic wellness routine',
    ],
    procedureSteps: [
      'Pre-treatment health screening and blood pressure/medication check',
      'Skin preparation and antiseptic cleansing of targeted treatment zones',
      'Initial dry suction phase followed by sterile superficial micro-incisions',
      'Controlled secondary suction, sterile dressing, and thorough post-care briefing',
    ],
    suitability:
      'Suitable for medically screened adults seeking traditional Hijama therapy who are not on blood-thinning medication and have no contraindicated skin or haematological conditions.',
    precautions:
      'Strict hygiene is mandatory. Not suitable for clients with bleeding disorders, severe anaemia, active skin infections, pregnancy (on abdominal/lumbar zones), or those taking anticoagulants without medical clearance.',
  },
  {
    id: 'dry-cupping',
    number: '02',
    name: 'Dry Cupping',
    tagline: 'Non-invasive myofascial decompression without skin incision',
    overview:
      'Dry Cupping uses negative-pressure suction cups placed directly onto intact skin to gently lift underlying fascia and muscle tissue away from deeper structures.',
    howItWorks:
      'Unlike traditional deep-tissue compression which presses inward, dry cupping creates an upward decompressive lift. Cups may remain stationary over trigger points or be glided smoothly along oiled muscle groups (dynamic cupping) to address fascial restriction.',
    potentialBenefits: [
      'May help ease myofascial stiffness in the back, shoulders, calves, and thighs',
      'Aims to promote local blood flow and fluid exchange in fatigued tissue',
      'Supports mobility and comfort between heavy training sessions',
    ],
    procedureSteps: [
      'Visual and palpatory assessment of tight muscle groups',
      'Application of light clinic oil where gliding decompression is used',
      'Controlled suction calibrated to client comfort for 5 to 15 minutes',
      'Gentle cup release and brief soothing manual sweep',
    ],
    suitability:
      'Ideal for athletes, gym users, and office workers experiencing muscular tightness who prefer a non-invasive approach with zero skin incisions.',
    precautions:
      'Temporary circular skin marks (ecchymosis) commonly appear and usually fade within 3 to 10 days. Cups are never placed over broken skin, varicose veins, or acute fractures.',
  },
  {
    id: 'glass-cupping',
    number: '03',
    name: 'Glass Cupping',
    tagline: 'Traditional thick-walled glass cups with smooth rounded rims',
    overview:
      'Glass Cupping uses precision-moulded, non-porous glass cups prized for their smooth rounded edges and ability to glide evenly over skin during dynamic decompression.',
    howItWorks:
      'Suction is generated safely inside the glass vessel before placement on the skin. The rigid, smooth rim allows the practitioner to observe skin colour and tissue response continuously through the transparent glass and adjust placement or duration immediately.',
    potentialBenefits: [
      'Offers clear visual monitoring of tissue response throughout the session',
      'Smooth rim contour is well suited to gliding myofascial techniques',
      'Non-porous glass ensures thorough medical-grade sanitisation between clients',
    ],
    procedureSteps: [
      'Selection of appropriate cup diameters for spinal, scapular, or limb contours',
      'Controlled vacuum creation and careful skin seal verification',
      'Stationary hold or rhythmic gliding along muscle fibres',
      'Controlled seal release and skin inspection',
    ],
    suitability:
      'Well suited for clients seeking traditional stationary or gliding cupping across broad muscular areas such as the upper trapezius, latissimus dorsi, and hamstrings.',
    precautions:
      'Practitioner monitors skin temperature and colour continuously; sessions are adjusted or halted immediately if excessive sensitivity occurs.',
  },
  {
    id: 'bamboo-cupping',
    number: '04',
    name: 'Bamboo Cupping',
    tagline: 'Lightweight natural bamboo vessels for gentle, warm suction',
    overview:
      'Bamboo Cupping draws on traditional Eastern practice, using smooth, seasoned bamboo cylinders shaped to rest comfortably along natural muscular contours.',
    howItWorks:
      'Warmth and mild negative pressure create a comforting suction seal across targeted regions. Because bamboo is lightweight and retains gentle natural warmth, many clients find it soothing for superficial muscular tension and relaxation.',
    potentialBenefits: [
      'Gentle, even decompression suited to sensitive muscle groups',
      'Natural warmth may help calm guarding in tense paraspinal muscles',
      'Lightweight profile reduces downward drag on smaller body regions',
    ],
    procedureSteps: [
      'Inspection and preparation of clean, smooth-rimmed bamboo vessels',
      'Assessment of client comfort and warmth sensitivity',
      'Controlled application along selected muscular pathways',
      'Gradual release followed by restful hydration guidance',
    ],
    suitability:
      'Appropriate for adults seeking a gentle, warming decompression session focused on muscular relaxation and mild stiffness.',
    precautions:
      'Because bamboo vessels are opaque, the practitioner checks timing conservatively and confirms comfort verbally throughout the session.',
  },
];

export const CUPPING_AFTERCARE = [
  'Keep the treated area covered, warm, and protected from cold drafts for the rest of the day.',
  'Drink plenty of water over the following 24 hours to support normal hydration.',
  'Avoid vigorous exercise, saunas, steam rooms, or hot baths for at least 24 hours (and 48 hours following Wet Cupping).',
  'After Wet Cupping (Hijama), keep the sterile dressing clean and dry as advised and avoid swimming until skin has fully closed.',
  'Expect temporary circular marks lasting several days; these are a normal response to suction and not a deep bruise from blunt trauma.',
];

export const CUPPING_FAQS: FaqItem[] = [
  {
    question: 'Does Cupping Therapy hurt?',
    answer:
      'Most clients describe cupping as a firm pulling or tight stretching sensation rather than pain. Suction intensity is always tailored to your comfort, and you can ask Mohsin to reduce pressure at any point.',
  },
  {
    question: 'How long do the circular marks last?',
    answer:
      'Circular discolouration caused by local suction typically fades naturally within 3 to 10 days depending on suction strength, tissue stagnation, and your individual healing rate.',
  },
  {
    question: 'What is the difference between Dry Cupping and Wet Cupping (Hijama)?',
    answer:
      'Dry Cupping lifts soft tissue using suction on intact skin without any incision. Wet Cupping (Hijama) adds a controlled, sterile superficial micro-incision stage between suction phases under strict clinical hygiene protocols.',
  },
  {
    question: 'Can I combine Cupping Therapy with Sports Massage?',
    answer:
      'Yes, Dry or Glass Cupping is frequently integrated alongside Sports Massage or soft tissue mobilisation where clinically appropriate, following assessment.',
  },
];

export const GRASTON_CONCERNS = [
  {
    title: 'Achilles & Calf Tendinopathy',
    description:
      'Targeted instrument gliding along the Achilles tendon sheath and calf musculature to address stiffness and load-related tightness.',
  },
  {
    title: 'Plantar Heel & Foot Tightness',
    description:
      'Controlled mobilisation along the plantar fascia and gastrocnemius-soleus complex to support comfortable foot mechanics.',
  },
  {
    title: 'Lateral & Medial Elbow Strain',
    description:
      'Precise soft tissue treatment across forearm extensors and flexors associated with gripping, racquet sports, or manual trades.',
  },
  {
    title: 'Rotator Cuff & Shoulder Restriction',
    description:
      'Decongesting adhered scapular and posterior shoulder fascia that may limit overhead reach or pressing movements.',
  },
  {
    title: 'IT Band & Outer Thigh Tension',
    description:
      'Easing fascial gliding restrictions between the vastus lateralis and iliotibial tract common in distance runners and cyclists.',
  },
  {
    title: 'Post-Injury Scar Tissue Adhesions',
    description:
      'Careful mechanical stimulation aimed at encouraging pliable collagen alignment around healed muscular strains.',
  },
];

export const GRASTON_FAQS: FaqItem[] = [
  {
    question: 'What are Graston Therapy instruments made from?',
    answer:
      'Graston-style Instrument-Assisted Soft Tissue Mobilisation (IASTM) uses specially bevelled medical-grade stainless steel instruments contoured to fit different curves of the body.',
  },
  {
    question: 'Why use stainless steel instruments instead of hands alone?',
    answer:
      'The rigid steel edge acts like a tactile stethoscope, amplifying subtle fibrotic texture or fascial adhesions beneath the skin and allowing focused mechanical force without fatiguing the practitioner’s hands.',
  },
  {
    question: 'Will my skin turn red after Graston Therapy?',
    answer:
      'Mild local redness (hyperaemia) or small pinpoint petechiae can occasionally occur as local blood flow increases. This is temporary and settles over the following few days.',
  },
  {
    question: 'Is Graston Therapy paired with exercise or stretching?',
    answer:
      'Yes. Instrument mobilisation is most effective when combined with gentle active range-of-motion drills and progressive loading advice rather than passive treatment alone.',
  },
];

export interface ManipulationCondition {
  id: string;
  title: string;
  area: string;
  description: string;
  approach: string;
}

export const MANIPULATION_CONDITIONS: ManipulationCondition[] = [
  {
    id: 'back-discomfort',
    title: 'Back Discomfort',
    area: 'Thoracic & Lumbar Spine',
    description:
      'Mechanical stiffness, muscular guarding, and postural fatigue in the mid or lower back resulting from prolonged sitting, lifting, or training loads.',
    approach:
      'Targeted joint mobilisation, paraspinal soft tissue release, and gentle movement re-education.',
  },
  {
    id: 'neck-pain',
    title: 'Neck Pain & Cervical Stiffness',
    area: 'Cervical Spine & Upper Trapezius',
    description:
      'Restricted head rotation, tension across the upper shoulders, and stiffness associated with desk work, driving, or sleeping posture.',
    approach:
      'Careful cervical mobilisation within comfortable physiological limits alongside suboccipital and levator scapulae release.',
  },
  {
    id: 'sciatica-symptoms',
    title: 'Sciatica Symptoms',
    area: 'Lumbar-Pelvic & Piriformis Region',
    description:
      'Radiating discomfort, tingling, or deep gluteal tightness tracking down the leg. Note: we always screen carefully for neurological red flags first.',
    approach:
      'Where non-urgent mechanical patterns are confirmed, gentle hip, gluteal, and lumbar soft tissue decompression aims to reduce nerve-adjacent tension.',
  },
  {
    id: 'frozen-shoulder',
    title: 'Frozen Shoulder Support',
    area: 'Glenohumeral Joint & Capsule',
    description:
      'Progressive stiffness and restricted elevation or external rotation of the shoulder joint that interferes with dressing, sleep, or daily reach.',
    approach:
      'Respectful, graded glenohumeral and scapulothoracic mobilisation paced strictly to the current stage of irritability.',
  },
  {
    id: 'plantar-fasciitis',
    title: 'Plantar Fasciitis',
    area: 'Plantar Fascia & Ankle Complex',
    description:
      'Sharp heel or arch discomfort—often most noticeable during the first steps in the morning or after prolonged standing.',
    approach:
      'Ankle dorsiflexion mobilisation, calf and plantar soft tissue work, and practical footwear/load guidance.',
  },
  {
    id: 'tennis-elbow',
    title: 'Tennis Elbow',
    area: 'Lateral Epicondyle & Forearm',
    description:
      'Localised outer-elbow tenderness aggravated by gripping, lifting a kettle, typing, or racquet sports.',
    approach:
      'Combined radial-humeral joint glide techniques, forearm extensor release, and graded tendon loading pointers.',
  },
  {
    id: 'sports-injuries',
    title: 'Sports-Related Injuries',
    area: 'Shoulders, Knees, Ankles & Hips',
    description:
      'Sprains, mild strains, and post-impact joint restrictions from football, running, combat sports, and strength training.',
    approach:
      'Structured biomechanical screening followed by targeted joint and soft tissue techniques to support a steady return to sport.',
  },
];

export const MANIPULATION_FAQS: FaqItem[] = [
  {
    question: 'What is the difference between joint mobilisation and manipulation?',
    answer:
      'Mobilisation uses smooth, rhythmic, graded passive movements within your comfortable joint range, while manipulation involves a small, controlled, targeted thrust only when assessed as appropriate and explicitly consented to.',
  },
  {
    question: 'Do I need a GP referral before booking Injury Manipulation?',
    answer:
      'No GP referral is required to request an appointment. However, if during your assessment we notice symptoms requiring diagnostic imaging or medical review—such as progressive numbness or systemic red flags—we will advise you to see your GP or NHS urgent care promptly.',
  },
  {
    question: 'How many sessions will I need?',
    answer:
      'Recovery timeframes vary considerably depending on whether an issue is recent or long-standing. After your initial assessment, Mohsin will outline a sensible, transparent review plan without locking you into unnecessary block contracts.',
  },
  {
    question: 'Is manipulation safe if I am nervous about "cracking" sounds?',
    answer:
      'Yes—high-velocity techniques are never mandatory. Gentle, non-thrust mobilisation and soft tissue release can be used exclusively if you prefer.',
  },
];

export const SPORTS_MASSAGE_APPROACHES = [
  {
    number: '01',
    title: 'Pre-Activity Sports Massage',
    timing: '24 to 48 hours prior to competition or key sessions',
    summary:
      'Brisk, invigorating soft tissue strokes and dynamic flushing designed to wake up neuromuscular readiness and range of motion without leaving muscles feeling overly sedated.',
    focusPoints: [
      'Light-to-moderate rhythmic effleurage and brisk petrissage',
      'Dynamic mobility checks around hips, shoulders, and calves',
      'Avoids overly deep trigger point work immediately before peak output',
    ],
  },
  {
    number: '02',
    title: 'Post-Activity Recovery Massage',
    timing: 'Soon after events, races, or heavy training blocks',
    summary:
      'Slower, restorative manual work aiming to soothe muscular soreness, support venous and lymphatic return, and calm nervous system tension after exertion.',
    focusPoints: [
      'Long flushing strokes moving distally to proximally',
      'Gentle myofascial lengthening of heavily loaded muscle groups',
      'Careful moderation of pressure around acutely micro-fatigued tissue',
    ],
  },
  {
    number: '03',
    title: 'Maintenance Sports Massage',
    timing: 'Every 2 to 6 weeks as part of ongoing training',
    summary:
      'Structured deep tissue release targeting recurring hotspots—such as tight hip flexors, calves, or thoracic muscles—before minor restrictions disrupt form.',
    focusPoints: [
      'Focused trigger-point release and muscle energy techniques (METs)',
      'Tracks changes in symmetry and flexibility over training cycles',
      'Supports consistent gym, running, and workplace comfort',
    ],
  },
];

export const SPORTS_MASSAGE_PROFILES = [
  {
    title: 'Competitive & Club Athletes',
    image: '/images/stocksnap-massage-1.jpg',
    imageAlt: 'Therapist performing targeted upper shoulder and trapezius sports massage',
    description:
      'Structured recovery and tissue preparation supporting field sports, combat athletes, and club-level competitors managing fixture congestion.',
  },
  {
    title: 'Gym Members & Lifters',
    image: '/images/gym-recovery.jpg',
    imageAlt: 'Strength training athlete in a gym environment focused on physical conditioning',
    description:
      'Addressing shoulder tightness, lower-back fatigue, and quad/hamstring density built up through resistance training and functional fitness.',
  },
  {
    title: 'Runners & Endurance Athletes',
    image: '/images/stocksnap-athlete-track.jpg',
    imageAlt: 'Runner training on outdoor steps building lower limb endurance',
    description:
      'Targeted calf, Achilles, hamstring, and gluteal work helping marathoners, parkrunners, and cyclists manage high mileage.',
  },
  {
    title: 'Active Individuals & Workers',
    image: '/images/runner-track.jpg',
    imageAlt: 'Runners and cyclists training outdoors along a tree-lined road',
    description:
      'Practical soft tissue relief for active adults balancing physical trades, desk posture, weekend sport, and everyday family life.',
  },
];

export const SPORTS_MASSAGE_AREAS = [
  'Neck, Suboccipitals & Upper Trapezius',
  'Thoracic Spine & Rhomboids',
  'Rotator Cuff & Pectoral Girdle',
  'Lumbar Spine, Gluteals & Piriformis',
  'Quadriceps, Hamstrings & Adductors',
  'Calves, Soleus & Achilles Complex',
];

export const SPORTS_MASSAGE_FAQS: FaqItem[] = [
  {
    question: 'Do I have to play competitive sport to book a Sports Massage?',
    answer:
      'Not at all. Despite the name, Sports Massage is suitable for anyone dealing with muscular tightness from gym training, manual work, running, or prolonged desk sitting.',
  },
  {
    question: 'How deep does the pressure need to be?',
    answer:
      'Effective soft tissue therapy does not have to be painful. Mohsin works at a constructive "good-ache" threshold tailored to your tolerance and tissue condition.',
  },
  {
    question: 'What should I wear to a Sports Massage appointment?',
    answer:
      'Loose athletic shorts and a comfortable top are ideal. Professional towelling and draping are used throughout every session to maintain warmth, privacy, and dignity.',
  },
  {
    question: 'Can I train immediately after a deep Sports Massage?',
    answer:
      'Following a deep maintenance session, we usually suggest light movement or rest for 24 hours so tissues can adapt comfortably. Pre-activity massage, by contrast, is specifically paced to keep you ready to perform.',
  },
];

export interface ClinicPolicyItem {
  id: string;
  title: string;
  category: 'Appointments' | 'Legal & Clinical';
  summary: string;
  clauses: string[];
}

export const CLINIC_POLICIES: ClinicPolicyItem[] = [
  {
    id: 'booking-confirmation',
    title: 'Booking & Appointment Confirmation Policy',
    category: 'Appointments',
    summary:
      'How appointment requests submitted online or by telephone are reviewed and confirmed by EP Therapy Clinic.',
    clauses: [
      'Submitting an online enquiry form constitutes an appointment request rather than an automatically confirmed booking.',
      'All requests are reviewed by EP Therapy Clinic against practitioner availability at 14 Heatherfield Place, Ashton-on-Ribble, Preston PR2 2DP.',
      'Your appointment is only confirmed once you receive a direct confirmation message or telephone call from our clinic with your agreed date and time.',
      'New clients may be asked brief screening questions prior to confirmation to ensure the selected treatment is safe and appropriate.',
    ],
  },
  {
    id: 'cancellation-notice',
    title: '24-Hour Cancellation Notice Policy',
    category: 'Appointments',
    summary:
      'Notice requirements to help us offer timely slots to clients needing therapy appointments.',
    clauses: [
      'We kindly request a minimum of 24 hours’ notice if you need to cancel a confirmed appointment.',
      'Cancellations should be communicated directly by calling or texting 07496237089 or emailing contact@eptherapy.co.uk as early as possible.',
      'Late cancellations made with less than 24 hours’ notice, or missed appointments without prior contact ("did not attend"), may incur a cancellation fee or require prepayment for future bookings.',
      'Exceptional emergencies or sudden acute illness will always be considered fairly at the clinic’s discretion.',
    ],
  },
  {
    id: 'rescheduling',
    title: 'Rescheduling Policy',
    category: 'Appointments',
    summary:
      'Arrangements for moving a confirmed appointment to another date or time.',
    clauses: [
      'Confirmed appointments may be rescheduled free of charge provided at least 24 hours’ notice is given before the original appointment time.',
      'Requests to reschedule within 24 hours of the scheduled start time are subject to practitioner availability and may be treated as a late cancellation if the slot cannot be refilled.',
      'Please contact the clinic on 07496237089 or contact@eptherapy.co.uk to arrange an alternative time.',
    ],
  },
  {
    id: 'payment-arrangements',
    title: 'Payment Arrangements Policy',
    category: 'Appointments',
    summary:
      'Clear guidance on fee communication, accepted payment methods, and settlement timing.',
    clauses: [
      'Applicable treatment fees are confirmed clearly with you at the time your appointment is approved by the clinic.',
      'Payment is due in full upon completion of the appointment unless an alternative deposit or package arrangement has been agreed in writing beforehand.',
      'No hidden surcharges are added for standard consultation or aftercare advice provided within your scheduled session.',
      'Where private health cash plans or third-party receipts are requested, standard clinic attendance receipts can be issued upon settlement.',
    ],
  },
  {
    id: 'privacy-policy',
    title: 'Privacy Policy (UK GDPR)',
    category: 'Legal & Clinical',
    summary:
      'How EP Therapy Clinic collects, stores, and protects your personal and enquiry information under UK data protection principles.',
    clauses: [
      'EP Therapy Clinic processes personal contact details (name, email address, telephone number, and enquiry notes) solely for responding to your booking request, managing clinical appointments, and providing requested therapy services.',
      'We adhere to UK General Data Protection Regulation (UK GDPR) and Data Protection Act 2018 principles. Information is kept confidential, stored securely, and never sold or shared with third-party marketing organisations.',
      'Clinical consultation and health notes are retained securely for the legally required retention period for healthcare and therapy records.',
      'You have the right to request access to, correction of, or deletion of your personal data (subject to statutory clinical record-keeping obligations) by emailing contact@eptherapy.co.uk.',
    ],
  },
  {
    id: 'cookie-policy',
    title: 'Cookie Policy',
    category: 'Legal & Clinical',
    summary:
      'Information regarding strictly necessary browser storage and map services used on this website.',
    clauses: [
      'This website is designed to operate cleanly without intrusive advertising trackers or third-party behavioural profiling cookies.',
      'Essential technical storage may be used strictly to preserve page navigation state and ensure reliable form submission.',
      'Where embedded Google Maps functionality is loaded on the Contact & Booking page, Google may set technical cookies in accordance with Google’s own privacy and cookie notices.',
      'You can manage or clear cookies at any time through your web browser settings.',
    ],
  },
  {
    id: 'terms-and-conditions',
    title: 'Website & Service Terms & Conditions',
    category: 'Legal & Clinical',
    summary:
      'General terms governing use of the EP Therapy Clinic website and clinic attendance.',
    clauses: [
      'Content published on eptherapyclinic.co.uk is provided for general informational purposes regarding the services offered at EP Therapy Clinic in Preston.',
      'We reserve the right to update service descriptions, opening hours, and draft policies prior to final publication and ongoing clinical operation.',
      'Clients are expected to arrive on time, provide accurate health history information, and treat clinic staff and premises with respect.',
      'EP Therapy Clinic reserves the right to decline or pause treatment if a contraindication is identified or if clinical safety cannot be assured.',
    ],
  },
  {
    id: 'health-disclaimer',
    title: 'Health & Medical Disclaimer',
    category: 'Legal & Clinical',
    summary:
      'Important scope-of-practice notice explaining the distinction between manual therapy and medical diagnosis.',
    clauses: [
      'Information on this website—including treatment explanations, FAQs, and aftercare guidance—does not constitute medical advice, medical diagnosis, or a substitute for examination by a qualified medical doctor (GP or specialist).',
      'Cupping Therapy, Graston Therapy, Injury Manipulation, and Sports Massage are supportive manual and physical therapy modalities. Individual responses vary and no treatment outcome or cure is guaranteed.',
      'If you experience severe or worsening pain, unexplained weight loss, fever, loss of bladder or bowel control, chest pain, or progressive limb weakness or numbness, please seek urgent NHS or medical evaluation immediately.',
    ],
  },
  {
    id: 'treatment-consent',
    title: 'Treatment Consent & Pre-Session Screening',
    category: 'Legal & Clinical',
    summary:
      'Informed consent standards upheld prior to every hands-on therapy procedure.',
    clauses: [
      'Before any treatment begins, Mohsin will explain the proposed modality, expected sensations (such as suction pressure, instrument contact, or temporary skin marks), potential risks, and reasonable alternatives.',
      'Written or documented verbal informed consent is obtained prior to treatment, and particularly prior to Wet Cupping (Hijama) or joint manipulation procedures.',
      'Clients must disclose all relevant medical conditions, allergies, skin sensitivities, surgeries, pregnancy, and medications (especially blood thinners or steroids).',
      'You retain the right to pause, modify, or withdraw consent at any point during any session without obligation.',
    ],
  },
];
