import Image from "next/image";

// Items are stored with an emoji; these ones have a drawing in public/icons (source: art/index.html).
const DRAWINGS: Record<string, string> = {
  "🪴": "plant", "🌵": "cactus", "🐶": "dog", "🐱": "cat", "🐟": "fish", "🚗": "car",
  "🚲": "bike", "🏠": "house", "🧹": "broom", "🧺": "laundry", "🪥": "toothbrush", "💊": "pill",
  "🛁": "bath", "🧴": "lotion", "🔥": "fire", "❄": "snowflake", "💧": "water", "🧯": "extinguisher",
  "🔋": "battery", "🧻": "toiletpaper", "🐾": "paw", "📚": "books", "💻": "laptop", "🧦": "socks",
  "🌀": "swirl",
};

// Emoji without a drawing (any can be sent from Telegram) show as themselves.
export function ItemIcon({ icon, size, labelled = false }: { icon: string; size: number; labelled?: boolean }) {
  // Some keyboards add an invisible variation selector, e.g. ❄️ vs ❄
  const drawing = DRAWINGS[icon.replace(/\uFE0F/g, "")];
  if (!drawing) return <span style={{ fontSize: size / 2, lineHeight: 1 }}>{icon}</span>;
  return <Image src={`/icons/${drawing}.webp`} alt={labelled ? drawing : ""} width={size} height={size} unoptimized />;
}
