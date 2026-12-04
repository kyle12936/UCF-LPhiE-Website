import roster from './roster.json';

// Turns a class name into a URL-friendly id: "Charter Beta" -> "charter-beta".
// Class pages live at /#/roster/<slug>.
export function classSlug(className) {
  return className.toLowerCase().trim().replace(/\s+/g, '-');
}

const GREEK = {
  alpha: 'Α', beta: 'Β', gamma: 'Γ', delta: 'Δ', epsilon: 'Ε', zeta: 'Ζ',
  eta: 'Η', theta: 'Θ', iota: 'Ι', kappa: 'Κ', lambda: 'Λ', mu: 'Μ',
  nu: 'Ν', xi: 'Ξ', omicron: 'Ο', pi: 'Π', rho: 'Ρ', sigma: 'Σ',
  tau: 'Τ', upsilon: 'Υ', phi: 'Φ', chi: 'Χ', psi: 'Ψ', omega: 'Ω',
};

// Greek letters for a class name, computed automatically:
//   "Xi" -> "Ξ", "Alpha Beta" -> "ΑΒ", "Charter Beta" -> "Β", "Charter" -> ""
// Words that aren't Greek letters (like "Charter") are skipped.
export function greekLetters(className) {
  return className
    .toLowerCase()
    .split(/\s+/)
    .map((word) => GREEK[word] ?? '')
    .join('');
}

// Finds the class whose slug matches the URL, or undefined if none does.
export function getClassBySlug(slug) {
  return roster.find((c) => classSlug(c.className) === slug);
}

// Photo path for a brother. By default photos are found by line number:
//   public/photos/77.jpg  ->  brother #77
// A brother can override this with a "photo" field in roster.json,
// e.g. "photo": "photos/donny-nguyen.png".
export function photoPath(brother) {
  return brother.photo || `photos/${brother.lineNumber}.jpg`;
}
