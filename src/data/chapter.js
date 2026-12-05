// ---------------------------------------------------------------------------
// Editable site content.
// Most text updates (About page, Recruitment page, links) happen HERE,
// not inside the React components. Change the strings, save, and you're done.
// ---------------------------------------------------------------------------

export const chapter = {
  fraternityName: 'Lambda Phi Epsilon',
  chapterName: 'University of Central Florida',
  school: 'University of Central Florida',
  chapterStatus: 'Associate Chapter', // change if the chapter's status changes (e.g. 'Chapter')
  location: 'Orlando, FL',
  motto: 'ΗΓΕΜΟΝΕΣ ΕΝ ΑΝΘΡΩΠΟΙΣ ΕΙΝΑΙ',
  mottoTranslation: 'Leaders Among Men',
  nationalWebsite: 'https://lambdaphiepsilon.org/',
  // Group photo used as the About page header background. To replace it, swap
  // public/group-photo.jpg (resize to ~2000px wide first so the page loads fast).
  // If the new photo crops badly, adjust `background-position` in About.css.
  // The caption is read aloud by screen readers.
  groupPhoto: 'group-photo.jpg',
  groupPhotoCaption: 'The brothers of Lambda Phi Epsilon at UCF',
};

// About page: national organization. Each string is one paragraph.
export const aboutNational = [
  'Lambda Phi Epsilon was founded on February 25, 1981, at the University of California, Los Angeles. Its founders set out to build an organization that would transcend the traditional boundaries of a fraternity and grow into a premier Asian-interest fraternity.',
  'Today it is the largest Asian-interest fraternity in North America, with chapters across the United States and Canada. Brothers are dedicated to leadership, academic excellence, community service, and lifelong brotherhood.',
];

// About page: "Who We Are" section (national mission, vision, values, facts).
export const whoWeAre = {
  mission: 'To guide men on a lifelong discovery of authenticity and personal growth.',
  vision:
    'A world where Lambda men live authentic, fulfilling lives and contribute through the pursuit of their noble purpose.',
  coreValues: ['Authenticity', 'Courageous Leadership', 'Cultural Heritage', 'Love', 'Wisdom'],
  quickFacts: [
    { label: 'Motto', value: 'Leaders Among Men' },
    { label: 'Colors', value: 'Royal Blue and White' },
    { label: 'Mascot', value: 'Dragon' },
    { label: 'Nicknames', value: 'Lambdas, LFE, LPhiE' },
  ],
};

// About page: UCF chapter. Placeholder text — update with official chapter history.
export const aboutChapter = [
  'The Lambda Phi Epsilon chapter at the University of Central Florida brought its first class of brothers through in Fall 2010. Since then, our brotherhood has continued to grow with new classes every semester.',
  'Our brothers are leaders on campus and in the Orlando community. We host philanthropy events, cultural programming, and social events, and we support each other academically and professionally long after graduation.',
];

// About page: Executive Board. Update every term.
// `lineNumber` links an officer to his entry in roster.json, so his name and
// photo (public/photos/<class>/<lineNumber>.jpg) are filled in automatically.
// For someone not in the roster, give `name` (and optionally `photo`) instead.
// `email` is optional and shows as a link on the card.
// `row` sets the pyramid tier: row 1 is the top, centered rows go down from there.
// Leave the list empty ([]) to hide the section.
export const executiveBoard = [
  { position: 'President', lineNumber: 61, row: 1 },
  { position: 'Internal Vice President', lineNumber: 71, row: 2 },
  { position: 'External Vice President', lineNumber: 57, row: 2 },
  { position: 'Treasurer', lineNumber: 67, row: 3 },
  { position: 'Secretary', lineNumber: 63, row: 3 },
];

// Recruitment page. Update every semester.
export const recruitment = {
  intro:
    'Interested in joining Lambda Phi Epsilon at UCF? We are looking for driven, genuine people who want to grow as leaders and build lifelong brotherhood. Come meet us at our recruitment events.',
  // Add events like: { name: 'Info Night', date: 'Aug 25, 2027', time: '7:00 PM', location: 'Student Union 218' }
  events: [],
  contactNote: 'Questions? Message us on Instagram. We would love to meet you.',
};

// Social links shown in the footer and on the Recruitment page.
// Leave a url as '' to hide that link.
export const socials = [
  { label: 'Instagram', url: 'https://www.instagram.com/ucf.lphie/' },
  { label: 'Email', url: '' },
];
