/**
 * Wonder topic seeds by age band + language. Same topic card, different first
 * question as the child grows; re-taps rotate so the seed does not feel stuck.
 */
import type { Lang } from "./i18n";
import type { AgeBand } from "./types";

export type TopicId =
  | "physics"
  | "robots"
  | "sky"
  | "life"
  | "chemistry"
  | "earth"
  | "body"
  | "ocean"
  | "dinosaurs"
  | "inventions"
  | "code";

type SeedList = Record<Lang, string[]>;

const SEEDS: Record<TopicId, Record<AgeBand, SeedList>> = {
  physics: {
    young: {
      en: [
        "Why is the Earth moving?",
        "Why does a ball fall down and not up?",
        "Why do magnets stick to the fridge?",
        "What makes a swing go higher?",
      ],
      ar: [
        "لماذا تتحرك الأرض؟",
        "لماذا تسقط الكرة إلى الأسفل وليس إلى الأعلى؟",
        "لماذا يلتصق المغناطيس بالثلاجة؟",
        "ما الذي يجعل الأرجوحة أعلى؟",
      ],
    },
    middle: {
      en: [
        "Why does a ball fall down and not up?",
        "How does friction slow things down?",
        "Why do we feel heavier in some rides?",
        "How does a lever make lifting easier?",
      ],
      ar: [
        "لماذا تسقط الكرة إلى الأسفل وليس إلى الأعلى؟",
        "كيف يبطّئ الاحتكاك الأشياء؟",
        "لماذا نشعر بأننا أثقل في بعض الألعاب؟",
        "كيف تجعل الرافعة الرفع أسهل؟",
      ],
    },
    teen: {
      en: [
        "Why can't anything go faster than light?",
        "How do magnets and electricity make motors spin?",
        "What is the difference between mass and weight?",
        "How does energy change forms without disappearing?",
      ],
      ar: [
        "لماذا لا يمكن لشيء أن يسير أسرع من الضوء؟",
        "كيف يجعل المغناطيس والكهرباء المحرّك يدور؟",
        "ما الفرق بين الكتلة والوزن؟",
        "كيف تتغيّر أشكال الطاقة دون أن تختفي؟",
      ],
    },
  },
  robots: {
    young: {
      en: [
        "How does a robot know where to go?",
        "Can a robot see like we do?",
        "Why do some toys move by themselves?",
        "How does a remote control work?",
      ],
      ar: [
        "كيف يعرف الروبوت إلى أين يذهب؟",
        "هل يستطيع الروبوت أن يرى مثلنا؟",
        "لماذا تتحرّك بعض الألعاب وحدها؟",
        "كيف يعمل جهاز التحكم؟",
      ],
    },
    middle: {
      en: [
        "How does a robot decide what to do next?",
        "How does a phone screen know where I touch?",
        "What sensors help a robot not bump into walls?",
        "How do robots follow a line on the floor?",
      ],
      ar: [
        "كيف يقرّر الروبوت ماذا يفعل بعد ذلك؟",
        "كيف تعرف شاشة الهاتف أين ألمسها؟",
        "ما المستشعرات التي تساعد الروبوت على عدم الاصطدام؟",
        "كيف يتبع الروبوت خطًا على الأرض؟",
      ],
    },
    teen: {
      en: [
        "How does a neural network learn?",
        "How do robots use sensors and code together?",
        "What is the difference between a rule and machine learning?",
        "How does GPS help a robot or phone know where it is?",
      ],
      ar: [
        "كيف تتعلّم الشبكة العصبية؟",
        "كيف يستخدم الروبوت المستشعرات والبرمجة معًا؟",
        "ما الفرق بين القاعدة والتعلّم الآلي؟",
        "كيف يساعد نظام GPS الروبوت أو الهاتف على معرفة المكان؟",
      ],
    },
  },
  sky: {
    young: {
      en: [
        "Why does the Moon change shape?",
        "Why is the sky blue in the day?",
        "Where do stars go in the daytime?",
        "Why do we have day and night?",
      ],
      ar: [
        "لماذا يتغيّر شكل القمر؟",
        "لماذا تكون السماء زرقاء في النهار؟",
        "إلى أين تذهب النجوم في النهار؟",
        "لماذا يوجد ليل ونهار؟",
      ],
    },
    middle: {
      en: [
        "Why are sunsets orange and red?",
        "Why does the Moon look different every night?",
        "How do planets stay in orbit?",
        "Why do we see lightning before we hear thunder?",
      ],
      ar: [
        "لماذا يكون الغروب برتقاليًا وأحمر؟",
        "لماذا يبدو القمر مختلفًا كل ليلة؟",
        "كيف تبقى الكواكب في مدارها؟",
        "لماذا نرى البرق قبل أن نسمع الرعد؟",
      ],
    },
    teen: {
      en: [
        "Why is the sky blue but space is black?",
        "What really causes the phases of the Moon?",
        "How does light travel from the Sun to Earth?",
        "Why do seasons change as Earth orbits?",
      ],
      ar: [
        "لماذا السماء زرقاء بينما الفضاء أسود؟",
        "ما السبب الحقيقي لأطوار القمر؟",
        "كيف ينتقل الضوء من الشمس إلى الأرض؟",
        "لماذا تتغيّر الفصول أثناء دوران الأرض؟",
      ],
    },
  },
  life: {
    young: {
      en: [
        "How do plants drink water?",
        "Why do cats purr?",
        "How do fish breathe under water?",
        "Why do camels have humps?",
      ],
      ar: [
        "كيف تشرب النباتات الماء؟",
        "لماذا تخرخر القطط؟",
        "كيف تتنفّس الأسماك تحت الماء؟",
        "لماذا للجمل سنام؟",
      ],
    },
    middle: {
      en: [
        "How do plants make their own food?",
        "Why do desert animals stay cool in the heat?",
        "How do our muscles make us move?",
        "Why do leaves change colour?",
      ],
      ar: [
        "كيف تصنع النباتات غذاءها بنفسها؟",
        "كيف تبقى حيوانات الصحراء باردة في الحر؟",
        "كيف تجعلنا عضلاتنا نتحرّك؟",
        "لماذا يتغيّر لون الأوراق؟",
      ],
    },
    teen: {
      en: [
        "How does photosynthesis turn light into food?",
        "How do vaccines teach the body to fight germs?",
        "What makes a habitat work for living things?",
        "How do cells work together in a body?",
      ],
      ar: [
        "كيف يحوّل البناء الضوئي الضوء إلى غذاء؟",
        "كيف تعلّم اللقاحات الجسم محاربة الجراثيم؟",
        "ما الذي يجعل الموطن مناسبًا للكائنات الحية؟",
        "كيف تعمل الخلايا معًا في الجسم؟",
      ],
    },
  },
  chemistry: {
    young: {
      en: [
        "What is a molecule?",
        "Why does ice melt in my hand?",
        "Why does water turn into steam?",
        "What makes bubbles pop?",
      ],
      ar: [
        "ما هو الجزيء؟",
        "لماذا يذوب الثلج في يدي؟",
        "لماذا يتحوّل الماء إلى بخار؟",
        "ما الذي يجعل الفقاعات تنفجر؟",
      ],
    },
    middle: {
      en: [
        "Why does water turn into steam when it boils?",
        "Why does salt dissolve in water?",
        "What happens when vinegar meets baking soda?",
        "Why do some metals rust?",
      ],
      ar: [
        "لماذا يتحوّل الماء إلى بخار عندما يغلي؟",
        "لماذا يذوب الملح في الماء؟",
        "ماذا يحدث عندما يلتقي الخل بصودا الخبز؟",
        "لماذا يصدأ بعض المعادن؟",
      ],
    },
    teen: {
      en: [
        "Why does salt water boil at a higher temperature?",
        "Why do some materials conduct electricity and others don't?",
        "What is a chemical reaction vs a physical change?",
        "How do atoms rearrange when something burns?",
      ],
      ar: [
        "لماذا يغلي الماء المالح عند درجة حرارة أعلى؟",
        "لماذا توصل بعض المواد الكهرباء وبعضها لا؟",
        "ما الفرق بين التفاعل الكيميائي والتغيّر الفيزيائي؟",
        "كيف تُعاد ترتيب الذرات عندما يحترق شيء؟",
      ],
    },
  },
  earth: {
    young: {
      en: [
        "Why do we have day and night?",
        "What is under the ground?",
        "Why does the wind blow?",
        "Where does a river go?",
      ],
      ar: [
        "لماذا يوجد نهار وليل؟",
        "ماذا يوجد تحت الأرض؟",
        "لماذا تهب الرياح؟",
        "إلى أين يذهب النهر؟",
      ],
    },
    middle: {
      en: [
        "Why do seasons change?",
        "How are mountains made?",
        "What makes a volcano erupt?",
        "Why is the Earth round?",
      ],
      ar: [
        "لماذا تتغيّر الفصول؟",
        "كيف تتكوّن الجبال؟",
        "ما الذي يجعل البركان يثور؟",
        "لماذا الأرض كروية؟",
      ],
    },
    teen: {
      en: [
        "How do plate tectonics shape continents?",
        "What causes climate zones around Earth?",
        "How does the carbon cycle work?",
        "Why do earthquakes happen along fault lines?",
      ],
      ar: [
        "كيف تشكّل صفائح الأرض القارات؟",
        "ما الذي يسبّب المناطق المناخية حول الأرض؟",
        "كيف تعمل دورة الكربون؟",
        "لماذا تحدث الزلازل على خطوط الصدع؟",
      ],
    },
  },
  body: {
    young: {
      en: [
        "Why does my heart beat?",
        "How do my bones grow?",
        "Why do I need to sleep?",
        "What does blood do?",
      ],
      ar: [
        "لماذا ينبض قلبي؟",
        "كيف تنمو عظامي؟",
        "لماذا أحتاج إلى النوم؟",
        "ماذا يفعل الدم؟",
      ],
    },
    middle: {
      en: [
        "How do lungs get oxygen into blood?",
        "Why do muscles get tired?",
        "How does my brain send messages?",
        "Why do we get goosebumps?",
      ],
      ar: [
        "كيف تدخل الرئتان الأكسجين إلى الدم؟",
        "لماذا تتعب العضلات؟",
        "كيف يرسل دماغي الرسائل؟",
        "لماذا يظهر قشعريرة على الجلد؟",
      ],
    },
    teen: {
      en: [
        "How does the immune system recognize germs?",
        "What is the difference between genes and DNA?",
        "How do hormones change the body in puberty?",
        "How does the nervous system react so fast?",
      ],
      ar: [
        "كيف يتعرّف جهاز المناعة على الجراثيم؟",
        "ما الفرق بين الجينات والحمض النووي؟",
        "كيف تغيّر الهرمونات الجسم في البلوغ؟",
        "كيف يتفاعل الجهاز العصبي بهذه السرعة؟",
      ],
    },
  },
  ocean: {
    young: {
      en: [
        "Why is the sea salty?",
        "How do fish breathe underwater?",
        "What makes waves?",
        "Why is the ocean blue?",
      ],
      ar: [
        "لماذا البحر مالح؟",
        "كيف تتنفّس الأسماك تحت الماء؟",
        "ما الذي يصنع الأمواج؟",
        "لماذا المحيط أزرق؟",
      ],
    },
    middle: {
      en: [
        "How do tides rise and fall?",
        "Why do coral reefs matter?",
        "How deep is the ocean?",
        "How do whales know where to swim?",
      ],
      ar: [
        "كيف ترتفع وتنخفض المد والجزر؟",
        "لماذا تهمّ الشعاب المرجانية؟",
        "ما مدى عمق المحيط؟",
        "كيف تعرف الحيتان إلى أين تسبح؟",
      ],
    },
    teen: {
      en: [
        "How do ocean currents move heat around the planet?",
        "What causes ocean acidification?",
        "How do deep-sea creatures live without sunlight?",
        "How does plastic pollution travel across oceans?",
      ],
      ar: [
        "كيف تنقل تيارات المحيط الحرارة حول الكوكب؟",
        "ما الذي يسبّب تحمّض المحيطات؟",
        "كيف تعيش كائنات الأعماق بلا ضوء شمس؟",
        "كيف ينتقل تلوّث البلاستيك عبر المحيطات؟",
      ],
    },
  },
  dinosaurs: {
    young: {
      en: [
        "Were dinosaurs real?",
        "Why did dinosaurs get so big?",
        "What did T. rex eat?",
        "How do we know about dinosaurs?",
      ],
      ar: [
        "هل كانت الديناصورات حقيقية؟",
        "لماذا كبرت الديناصورات كثيرًا؟",
        "ماذا كان يأكل تي ركس؟",
        "كيف نعرف عن الديناصورات؟",
      ],
    },
    middle: {
      en: [
        "How do fossils form?",
        "Why did the dinosaurs go extinct?",
        "Could birds be related to dinosaurs?",
        "How long ago did dinosaurs live?",
      ],
      ar: [
        "كيف تتكوّن الأحافير؟",
        "لماذا انقرضت الديناصورات؟",
        "هل يمكن أن تكون الطيور من أقارب الديناصورات؟",
        "منذ متى عاشت الديناصورات؟",
      ],
    },
    teen: {
      en: [
        "What does the asteroid extinction evidence show?",
        "How do paleontologists date fossils?",
        "How did feathers evolve in dinosaurs?",
        "What can dinosaur teeth tell us about diet?",
      ],
      ar: [
        "ماذا يُظهر دليل انقراض الكويكب؟",
        "كيف يؤرّخ علماء الحفريات الأحافير؟",
        "كيف تطوّرت الريش لدى الديناصورات؟",
        "ماذا تخبرنا أسنان الديناصورات عن الغذاء؟",
      ],
    },
  },
  inventions: {
    young: {
      en: [
        "How was the wheel invented?",
        "Who made the first airplane?",
        "How does a light bulb work?",
        "What invention helps us talk far away?",
      ],
      ar: [
        "كيف اختُرعت العجلة؟",
        "من صنع أول طائرة؟",
        "كيف تعمل المصباح؟",
        "أي اختراع يساعدنا على الكلام عن بُعد؟",
      ],
    },
    middle: {
      en: [
        "How did people invent writing?",
        "How does a fridge keep food cold?",
        "What problem did the compass solve?",
        "How do inventors test new ideas?",
      ],
      ar: [
        "كيف اخترع الناس الكتابة؟",
        "كيف يحفظ الثلاجة الطعام باردًا؟",
        "أي مشكلة حلّها البوصلة؟",
        "كيف يختبر المخترعون الأفكار الجديدة؟",
      ],
    },
    teen: {
      en: [
        "How does design thinking turn a problem into a product?",
        "Why do patents matter for inventors?",
        "How did the internet grow from a research network?",
        "What makes a prototype useful before building the real thing?",
      ],
      ar: [
        "كيف يحوّل التفكير التصميمي المشكلة إلى منتج؟",
        "لماذا تهمّ براءات الاختراع للمخترعين؟",
        "كيف نما الإنترنت من شبكة بحث؟",
        "ما الذي يجعل النموذج الأولي مفيدًا قبل البناء الحقيقي؟",
      ],
    },
  },
  code: {
    young: {
      en: [
        "How does a computer follow steps?",
        "What is a bug in a game?",
        "How does an app know where I tap?",
        "Can code be like a recipe?",
      ],
      ar: [
        "كيف يتبع الحاسوب الخطوات؟",
        "ما هو الخطأ في لعبة؟",
        "كيف يعرف التطبيق أين ألمس؟",
        "هل يمكن أن يكون الكود مثل وصفة؟",
      ],
    },
    middle: {
      en: [
        "What is an algorithm in everyday life?",
        "How do games decide who wins?",
        "Why do programmers write comments?",
        "How does Wi‑Fi send invisible messages?",
      ],
      ar: [
        "ما هي الخوارزمية في الحياة اليومية؟",
        "كيف تقرّر الألعاب من يفوز؟",
        "لماذا يكتب المبرمجون تعليقات؟",
        "كيف يرسل الواي فاي رسائل غير مرئية؟",
      ],
    },
    teen: {
      en: [
        "How does encryption keep messages private?",
        "What is the difference between AI and regular code?",
        "How do recommendation algorithms choose what you see?",
        "Why does open-source software matter?",
      ],
      ar: [
        "كيف يحافظ التشفير على خصوصية الرسائل؟",
        "ما الفرق بين الذكاء الاصطناعي والكود العادي؟",
        "كيف تختار خوارزميات التوصية ما تراه؟",
        "لماذا يهمّ البرمجيات مفتوحة المصدر؟",
      ],
    },
  },
};

/** One seed for this topic tap; rotates with visit so re-taps feel fresh. */
export function topicSeedFor(
  topicId: TopicId,
  band: AgeBand,
  lang: Lang,
  visit: number,
): string {
  const list = SEEDS[topicId][band][lang];
  return list[visit % list.length] ?? list[0];
}
