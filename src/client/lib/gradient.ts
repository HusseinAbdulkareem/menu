const GRADIENTS = [
  "from-orange-400 to-amber-300",
  "from-emerald-400 to-teal-300",
  "from-violet-400 to-purple-300",
  "from-rose-400 to-pink-300",
  "from-blue-400 to-cyan-300",
  "from-amber-500 to-orange-300",
  "from-lime-400 to-green-300",
  "from-indigo-400 to-blue-300",
];

export function getProductGradient(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = ((hash * 31) + id.charCodeAt(i)) >>> 0;
  }
  return GRADIENTS[hash % GRADIENTS.length];
}
