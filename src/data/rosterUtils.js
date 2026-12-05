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

// Finds a brother by line number (unique across all classes).
// Returns { brother, className }, or undefined if no one has that number.
export function findBrotherByLineNumber(lineNumber) {
  for (const c of roster) {
    const brother = c.brothers.find((b) => b.lineNumber === lineNumber);
    if (brother) return { brother, className: c.className };
  }
  return undefined;
}

// Photos live in one folder per class, named by the class's URL slug:
//   public/photos/kappa/class.jpg  ->  group photo behind the class page header
//   public/photos/kappa/nme.jpg    ->  the class's New Member Educator
//   public/photos/kappa/60.jpg     ->  brother #60
// Any photo that doesn't exist yet is simply skipped (or shows initials).
export function classPhotoFolder(className) {
  return `photos/${classSlug(className)}`;
}

export function classPhotoPath(className) {
  return `${classPhotoFolder(className)}/class.jpg`;
}

export function nmePhotoPath(className) {
  return `${classPhotoFolder(className)}/nme.jpg`;
}

// A brother can override the default with a "photo" field in roster.json,
// e.g. "photo": "photos/kappa/donny-nguyen.png".
export function photoPath(brother, className) {
  return brother.photo || `${classPhotoFolder(className)}/${brother.lineNumber}.jpg`;
}

// Splits "Felipe Min aka Guerrilla Grip" into { name: 'Felipe Min', aka: 'Guerrilla Grip' }.
export function splitNme(nme) {
  const [name, ...rest] = nme.split(/\s+aka\s+/i);
  return { name: name.trim(), aka: rest.join(' aka ').trim() };
}
