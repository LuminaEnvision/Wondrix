/**
 * Picture cues for Little / non-readers: map answer labels → SVG icon ids
 * (see ChoiceIcon), not system emoji.
 */

export type ChoiceIconId =
  | "camel"
  | "palm"
  | "stone"
  | "clock"
  | "ruler"
  | "thermometer"
  | "square"
  | "triangle"
  | "circle"
  | "rectangle"
  | "half"
  | "quarter"
  | "whole"
  | "sun"
  | "moon"
  | "star"
  | "water"
  | "fish"
  | "bird"
  | "dog"
  | "cat"
  | "leaf"
  | "plant"
  | "flower"
  | "cake"
  | "apple"
  | "book"
  | "car"
  | "bike"
  | "house"
  | "hand"
  | "foot"
  | "eye"
  | "ear"
  | "bee"
  | "birdRaptor"
  | "gazelle"
  | "lizard"
  | "penguin"
  | "bear"
  | "microbe"
  | "spoon"
  | "nail"
  | "glass"
  | "metal"
  | "grass"
  | "flour"
  | "dna"
  | "magnet"
  | "battery"
  | "planet"
  | "gravity"
  | "friction"
  | "loop"
  | "east"
  | "west"
  | "north"
  | "scale"
  | "idk"
  | "tileA"
  | "tileB"
  | "tileC"
  | "tileD"
  | "tileE"
  | "text";

export type ChoiceArt = { icon: ChoiceIconId; caption?: string };

const CUES: { re: RegExp; icon: ChoiceIconId }[] = [
  { re: /\bcamel\b|جمل/i, icon: "camel" },
  { re: /\bpalm|tree\b|شجر/i, icon: "palm" },
  { re: /\bstone|rock\b|حجر/i, icon: "stone" },
  { re: /\bclock|time|ساعة/i, icon: "clock" },
  { re: /\bruler|wooden ruler|مسطر/i, icon: "ruler" },
  { re: /\bcm\b|centimetre|centimeter/i, icon: "ruler" },
  { re: /\bthermomet|°c\b|حرار/i, icon: "thermometer" },
  { re: /\bsquare|مربع/i, icon: "square" },
  { re: /\btriangle|مثلث/i, icon: "triangle" },
  { re: /\bcircle|round\b|دائر/i, icon: "circle" },
  { re: /\brectangle|مستطيل/i, icon: "rectangle" },
  { re: /\bhalf|½|نصف/i, icon: "half" },
  { re: /\bquarter|¼|ربع/i, icon: "quarter" },
  { re: /\bwhole\b|كامل/i, icon: "whole" },
  { re: /\bsun\b|شمس/i, icon: "sun" },
  { re: /\bmoon\b|قمر/i, icon: "moon" },
  { re: /\bstar\b|نجم|leo\b/i, icon: "star" },
  { re: /\bwater|rain|steam|liquid|بخار|ماء/i, icon: "water" },
  { re: /\bfish\b|سمك/i, icon: "fish" },
  { re: /\bfalcon|eagle|صقر/i, icon: "birdRaptor" },
  { re: /\bpenguin|بطريق/i, icon: "penguin" },
  { re: /\bbird\b|طائر/i, icon: "bird" },
  { re: /\bdog\b|كلب/i, icon: "dog" },
  { re: /\bcat\b|قط/i, icon: "cat" },
  { re: /\bgazelle|غزال/i, icon: "gazelle" },
  { re: /\blizard|سحل/i, icon: "lizard" },
  { re: /\bpolar bear|bear\b|دب/i, icon: "bear" },
  { re: /\bbee\b|نحل/i, icon: "bee" },
  { re: /\bbacterium|microbe|بكتير/i, icon: "microbe" },
  { re: /\bleaf|leaves|ورق/i, icon: "leaf" },
  { re: /\bplant|grass|chloroplast|نبات|عشب/i, icon: "plant" },
  { re: /\bflower|زهر/i, icon: "flower" },
  { re: /\bcake|كيك/i, icon: "cake" },
  { re: /\bapple|تفاح/i, icon: "apple" },
  { re: /\bbook|كتاب/i, icon: "book" },
  { re: /\bcar\b|سيار/i, icon: "car" },
  { re: /\bbike|دراجة/i, icon: "bike" },
  { re: /\bhouse|hinge|منزل|باب/i, icon: "house" },
  { re: /\bhand\b|يد/i, icon: "hand" },
  { re: /\bfoot|قدم/i, icon: "foot" },
  { re: /\beye\b|عين/i, icon: "eye" },
  { re: /\bear\b|أذن/i, icon: "ear" },
  { re: /\bspoon|ملعق/i, icon: "spoon" },
  { re: /\bnail\b|مسمار/i, icon: "nail" },
  { re: /\bglass\b|زجاج/i, icon: "glass" },
  { re: /\bmetal|iron\b|معدن/i, icon: "metal" },
  { re: /\bflour|طحين/i, icon: "flour" },
  { re: /\bdna\b|gene|nucleus|حمض|جين/i, icon: "dna" },
  { re: /\bmagnet|مغناط/i, icon: "magnet" },
  { re: /\bbatter|بطار/i, icon: "battery" },
  { re: /\bjupiter|mars\b|mercury|planet|كوكب/i, icon: "planet" },
  { re: /\bgravity|وزن|جاذبي/i, icon: "gravity" },
  { re: /\bfriction|air resistance|احتكاك/i, icon: "friction" },
  { re: /\bloop|circuit|complete loop|دائر/i, icon: "loop" },
  { re: /\beast\b|شرق/i, icon: "east" },
  { re: /\bwest\b|غرب/i, icon: "west" },
  { re: /\bnorth\b|شمال/i, icon: "north" },
  { re: /\bkg\b|kilogram|scale|ميزان/i, icon: "scale" },
  { re: /\bkm\b|kilometre|kilometer/i, icon: "car" },
  { re: /\bidk|don.?t know|not sure|لا أعرف/i, icon: "idk" },
];

const TILES = ["tileA", "tileB", "tileC", "tileD", "tileE"] as const;

function shortCaption(label: string): string {
  return label.length > 8 ? `${label.slice(0, 7)}…` : label;
}

/** True when the answer is mainly a number / measure (must stay distinct, not share a unit icon). */
function isNumericAnswer(label: string): boolean {
  const t = label.trim();
  if (/^-?\d/.test(t)) return true;
  if (/^[½¼¾]/.test(t)) return true;
  if (/^\d+\s*[:/×x+]/.test(t)) return true;
  if (/°/.test(t) || /%/.test(t) || /^\d+\s*\/\s*\d+/.test(t)) return true;
  // "7 cm", "1,020 cm", "1.5 L" — number first after optional sign/comma
  if (/^-?[\d,]+\.?\d*\s*(cm|mm|m|km|kg|g|l|ml|°c)?\b/i.test(t)) return true;
  return false;
}

/** Resolve a choice label to a proper icon (+ optional caption for numbers). */
export function choiceArt(label: string, index = 0): ChoiceArt {
  const trimmed = label.trim();
  // Numbers first so "7 cm" / "9 cm" / "120 cm" never all become the same ruler icon.
  if (isNumericAnswer(trimmed)) {
    return { icon: "text", caption: shortCaption(trimmed) };
  }
  for (const cue of CUES) {
    if (cue.re.test(trimmed)) return { icon: cue.icon };
  }
  return { icon: TILES[index % TILES.length]! };
}
