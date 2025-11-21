export const messageCategories = [
  {
    id: "fitness",
    title: "Fitness Motivation",
    tagline: "Muscle, grit, aur unstoppable energy.",
    accent: "from-amber-500 via-orange-500 to-rose-500",
    messages: [
      "Morning sweat steady breath aaj muscles ko yaad dilao ki tum unstoppable ho.",
      "Pushups count se zyada dil ki himmat gino roz thoda zyada jiyo strong.",
      "Rise stretch sprint today ka focus simple hai discipline on excuses off forever.",
      "Muscles grow jab mind bolta hai ruk par tum kehte ho chalo ek rep aur.",
      "Every squat grounded har heartbeat warrior beat aaj ka kaam sirf presence rakho.",
      "Core tight gaze forward kal ka confidence aaj wale sweat aur shraddha se banta.",
    ],
  },
  {
    id: "yogic",
    title: "Yogic Wisdom",
    tagline: "Breath, spine, aur sthir urja.",
    accent: "from-teal-500 via-emerald-500 to-emerald-700",
    messages: [
      "Sthira sukham asanam aaj mat par shakti aur shanti ko saath mein jagao.",
      "Prana ko sambhalo har exhale mein purana bojh chodkar nayi urja ko amantrit karo.",
      "Jaisa saans vaisa vichaar lambha inhale lo man ko guru jaisa sthir rakho.",
      "Spine ko meru samjho har breath se kundalini ko halka sa salut karo.",
      "Mantra simple hai jago baitho jhuko nahi apni drishti se sabhya urja jagao.",
      "Hriday se suno yog sirf body nahi anubhav hai jo tumhe jagrit karta.",
    ],
  },
  {
    id: "affirmations",
    title: "Affirmations",
    tagline: "English meets Hindi for daily sankalp.",
    accent: "from-fuchsia-500 via-purple-500 to-indigo-500",
    messages: [
      "I arise steady mujhme divya strength hai har din self belief ko amplify karta.",
      "My breath guides me aaj bhi main aligned hoon light aur determination mere saath.",
      "Body suno dil pe bharosa rakho main disciplined hoon aur har pal grow karunga.",
      "Steady soul grounded actions mujhe pata hai progress mera haq aur responsibility hai.",
      "I honor rest bhi lekin momentum mera dharma hai main roz uthkar jeet chunta.",
      "Heart focused body luminous universe meri tapasya ko dekhkar doors kholta hai.",
    ],
  },
  {
    id: "mindset",
    title: "Mindset One-liners",
    tagline: "Drishti ko warrior frequency par lao.",
    accent: "from-sky-500 via-cyan-500 to-blue-600",
    messages: [
      "Progress sirf intensity nahi roz ka mindful attendance hi asli flex hai.",
      "Discomfort ko dost banao woh hi tumhe agle roop tak pahunchata hai.",
      "Sharir shor kare toh dil ko yaad dilao purpose hi tumhara real soundtrack.",
      "Consistency ko boring samjho aur jeet tumhari side automatically align ho jaayegi.",
      "Self talk ko warrior tone do phir duniya ka noise automatic mute ho jaata.",
      "Mind pe discipline lagao baaki sabh systems khud right rhythm mein aa jaate.",
    ],
  },
  {
    id: "discipline",
    title: "Discipline & Habits",
    tagline: "Rituals that anchor progress.",
    accent: "from-lime-500 via-yellow-500 to-amber-500",
    messages: [
      "Alarm bajte hi uthkar jal mudra lo routine fir travel ke time bhi tick karega.",
      "Sankalp likho phir har din usko teen baar padho habits fir nayi pehchan banayengi.",
      "Micro wins ko celebrate karo yahi ritual long haul mein tumhe unstoppable banata.",
      "Night sacred banao phone dur rakho kal subah ka dhyan phir crystal clear hoga.",
      "Journal chhote par roz karo pattern khud reveal honge aur focus line par aaye.",
      "Meal prep sunday ko karo phir weekdays mein decision fatigue ko door rakho.",
    ],
  },
  {
    id: "integration",
    title: "Body-Mind-Breath Tips",
    tagline: "Saans se synergy build karo.",
    accent: "from-rose-500 via-red-500 to-orange-500",
    messages: [
      "Before training teen deep inhales spine lengthen karo nervous system ko signal do ready.",
      "Set ke beech pal bhar ankhen band heartbeat suno aur alignment ko reset karo.",
      "Cooldown ke waqt alternate nostril breaths lo muscles aur man dono ko thank you bolo.",
      "Meditation se pehle light mobility joints open karo aur mind ko arrival ka sanket do.",
      "Hydration sip by sip saans rhythmic rakho is synergy se burnout door rahega.",
      "Din bhar laptop pe ho toh har hour five breaths neck rolls spine ko gratitude do.",
    ],
  },
];

export function buildMessageBatch({
  categories,
  selectedCategoryIds,
  count,
  timeSeed = Date.now(),
}) {
  const activeCategories =
    selectedCategoryIds.length > 0
      ? categories.filter((category) => selectedCategoryIds.includes(category.id))
      : categories;

  const allMessages = activeCategories.flatMap((category) =>
    category.messages.map((text, index) => ({
      id: `${category.id}-${index}`,
      categoryId: category.id,
      text,
    }))
  );

  // Shuffle with deterministic seed for predictable UX if needed.
  const seededRandom = mulberry32(timeSeed);
  const shuffled = allMessages
    .map((item) => ({ sortKey: seededRandom(), item }))
    .sort((a, b) => a.sortKey - b.sortKey)
    .map(({ item }) => item);

  const unique = [];
  const usedTexts = new Set();
  for (const entry of shuffled) {
    if (!usedTexts.has(entry.text)) {
      usedTexts.add(entry.text);
      unique.push(entry);
    }
    if (unique.length === count) break;
  }

  // If we did not reach the count, loop through again allowing repeats.
  if (unique.length < count) {
    let i = 0;
    while (unique.length < count && i < shuffled.length) {
      unique.push(shuffled[i]);
      i += 1;
    }
  }

  return unique.map((entry, index) => ({
    ...entry,
    uid: `${entry.id}-${timeSeed}-${index}`,
  }));
}

function mulberry32(seed) {
  let t = seed + 0x6d2b79f5;
  return function () {
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
