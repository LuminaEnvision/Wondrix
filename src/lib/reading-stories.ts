import type { AgeMode } from "@/lib/types";

export type ReadingStory = {
  id: string;
  titleKey:
    | "reading.storyPathTitle"
    | "reading.storyBucketTitle"
    | "reading.storyRainTitle"
    | "reading.storyStarsTitle"
    | "reading.storyMarketTitle"
    | "reading.storyPondTitle"
    | "reading.storyNotebookTitle"
    | "reading.storyLampTitle"
    | "reading.storyMoonTitle";
  ages: AgeMode[];
  /** Sentences for karaoke highlight + TTS. */
  sentences: string[];
  /** Optional Arabic sentences; used when the app language is Arabic. */
  sentencesAr?: string[];
};

/** Short School reading samples, grouped by age mode. */
export const READING_STORIES: ReadingStory[] = [
  {
    id: "path",
    titleKey: "reading.storyPathTitle",
    ages: ["little"],
    sentences: [
      "Wondrix walked along a sunny path.",
      "A leaf spun down and landed on a stone.",
      "Why do leaves change colour?",
      "Wondrix smiled and wrote the question in a little notebook.",
    ],
    sentencesAr: [
      "مشى ووندريكس في ممر مشمس.",
      "دارت ورقة وسقطت على حجر.",
      "لماذا يتغيّر لون أوراق الشجر؟",
      "ابتسم ووندريكس وكتب السؤال في دفتر صغير.",
    ],
  },
  {
    id: "bucket",
    titleKey: "reading.storyBucketTitle",
    ages: ["little"],
    sentences: [
      "Mia had a small red bucket.",
      "She filled it with warm sand.",
      "One shell sat on top.",
      "Wondrix counted one, two, three shells.",
    ],
  },
  {
    id: "rain",
    titleKey: "reading.storyRainTitle",
    ages: ["little"],
    sentences: [
      "Rain tapped on the window.",
      "A drop slid down the glass.",
      "It met another drop.",
      "They raced to the bottom.",
    ],
  },
  {
    id: "stars",
    titleKey: "reading.storyStarsTitle",
    ages: ["explorer"],
    sentences: [
      "At night the sky looked like a dark blanket.",
      "Tiny lights blinked one by one.",
      "Those lights are stars, very far away.",
      "Wondrix whispered, I will learn more tomorrow.",
    ],
    sentencesAr: [
      "في الليل بدا السماء مثل بطانية داكنة.",
      "أضواء صغيرة وميضت واحدة بعد أخرى.",
      "تلك الأضواء نجوم، بعيدة جداً.",
      "همس ووندريكس: سأتعلّم المزيد غداً.",
    ],
  },
  {
    id: "market",
    titleKey: "reading.storyMarketTitle",
    ages: ["explorer"],
    sentences: [
      "Two bags of oranges sat on the stall.",
      "One bag felt heavier in Wondrix's hands.",
      "Heavier can mean more fruit, not a brighter colour.",
      "Wondrix checked by counting both bags.",
    ],
  },
  {
    id: "pond",
    titleKey: "reading.storyPondTitle",
    ages: ["explorer"],
    sentences: [
      "A small boat rested on the pond.",
      "The wind pushed it with no hands at all.",
      "A push can be invisible and still move something.",
      "Wondrix drew the wind as a soft arrow.",
    ],
  },
  {
    id: "notebook",
    titleKey: "reading.storyNotebookTitle",
    ages: ["teen"],
    sentences: [
      "Wondrix kept a notebook of questions, not finished answers.",
      "Each page started with what was seen, then what might explain it.",
      "A useful note also says where the idea could be wrong.",
      "The same path tomorrow might show one new detail.",
    ],
  },
  {
    id: "lamp",
    titleKey: "reading.storyLampTitle",
    ages: ["teen"],
    sentences: [
      "The lamp stayed dark until the loop of wire was closed.",
      "A gap in the path stopped the energy from moving.",
      "Closing the loop let the bulb glow.",
      "Wondrix wrote: the path has to be complete.",
    ],
  },
  {
    id: "moon",
    titleKey: "reading.storyMoonTitle",
    ages: ["teen"],
    sentences: [
      "The moon looked huge beside the trees and smaller overhead.",
      "Its size did not change. The eye compared it with roofs and branches.",
      "Wondrix looked through a short tube both times.",
      "The moon filled the same circle in the tube.",
    ],
  },
];

export function storiesForAge(age: AgeMode): ReadingStory[] {
  const list = READING_STORIES.filter((story) => story.ages.includes(age));
  return list.length ? list : READING_STORIES;
}

export function storySentences(story: ReadingStory, lang: "en" | "ar"): string[] {
  if (lang === "ar" && story.sentencesAr?.length) return story.sentencesAr;
  return story.sentences;
}
