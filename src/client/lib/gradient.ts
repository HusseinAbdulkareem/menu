// MenuFlow-brand tones (dark green + gold) so the "no image" placeholder
// always reads as premium/on-brand instead of an arbitrary rainbow color.
const GRADIENTS = [
  "from-[#0A4F39] to-[#116349]",
  "from-[#083D2E] to-[#0F5C42]",
  "from-[#7A5A00] to-[#B88700]",
  "from-[#0F5C42] to-[#1B7A57]",
  "from-[#8A6B1F] to-[#D7B65A]",
  "from-[#0A4F39] to-[#7A5A00]",
];

export function getProductGradient(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = ((hash * 31) + id.charCodeAt(i)) >>> 0;
  }
  return GRADIENTS[hash % GRADIENTS.length];
}
