// Everything the homepage crowd can say. Edit freely!
//
// When a visitor posts, the first topic below with a matching word answers.
// Keep replies under about 22 characters so two fit side by side on a phone.

export interface Topic {
  name: string;
  /** Words or phrases that trigger this topic, in lowercase without accents. */
  words: string[];
  replies: string[];
  /** Said by the moderator, the one with the star badge. */
  moderator: string[];
  reactions: string[];
  /**
   * If set, the four characters perform one of these instead, one line each
   * from left to right (the moderator is last). Used in this order.
   */
  skits?: [string, string, string, string][];
  /** Sends cats across the screen. */
  cats?: boolean;
}

/** Order matters: topics higher up win. */
export const topics: Topic[] = [
  {
    // Someone might mean it, so nobody jokes here.
    name: "serious",
    words: [
      "suicide", "suicidal", "kill myself", "killing myself", "want to die", "end my life",
      "self harm", "hurt myself", "suicidio", "voglio morire", "자살", "죽고 싶",
    ],
    replies: ["I'm glad you're here", "please talk to someone", "you matter"],
    moderator: ["you're not alone"],
    reactions: ["💛"],
  },
  {
    // A surprise for Bami. The phrases mention Martina, "her" or "you" so that
    // other visitors talking about their own friends don't set it off.
    name: "bami",
    words: [
      "bami", "ma ti na", "mati na", "ma tina", "matina",
      "martina love me", "martina loves me", "martina like me", "martina likes me",
      "martina miss me", "martina misses me", "martina hate me", "martina hates me",
      "she love me", "she loves me", "she like me", "she miss me", "she misses me",
      "do you love me", "do you miss me", "love me martina",
      "her best friend", "your best friend", "martinas best friend", "martina best friend",
      "best friend of martina", "best friends with martina", "martinas favorite", "her favorite",
      "her bestie", "your bestie", "martinas bestie",
    ],
    replies: [],
    moderator: [],
    reactions: ["🙀", "🐾", "😻", "🐈"],
    cats: true,
    skits: [
      ["oh no. it's Bami", "quick, hide the cats!", "too late, they smell her", "Bami, control your army"],
      ["does Martina love Bami?", "the cats took a vote", "4 meows, 1 hiss", "the hiss wants a recount"],
      ["Bami, this is a lab!", "the cats peer-reviewed you", "verdict: more treats", "major revisions, Bami"],
      ["she's here for Martina", "no, she's here for the cats", "one's already in her bag", "Bami. Return the cat."],
      ["best friend test, Bami!", "Martina or a kitten?", "she hesitated!!", "we all saw that, Bami"],
      ["Bami, it's bedtime", "the cats were asleep", "WERE", "look what you did, Bami"],
    ],
  },
  {
    name: "rude",
    words: [
      "stupid", "idiot", "dumb", "ugly", "shut up", "hate you", "hate this", "loser", "trash",
      "fuck", "fucking", "shit", "bitch", "asshole", "stupido", "stronzo", "cazzo", "merda",
      "바보", "시발",
    ],
    replies: ["ouch", "who hurt you?", "yikes", "I'm telling the mod", "we have feelings too", "wow, okay"],
    moderator: ["let's keep it kind", "that's a warning", "deep breath, try again", "rule 1: be nice"],
    reactions: ["😬", "🫣", "😶", "👀"],
  },
  {
    name: "pizza",
    words: ["pineapple", "pizza", "ananas", "hawaiian", "피자"],
    replies: ["as an Italian: no", "it's fine, actually", "my nonna is crying", "I'd eat it", "crimes were committed", "only on Fridays"],
    moderator: ["be nice, everyone", "locking this thread", "not this again"],
    reactions: ["🍕", "🍍", "😱", "😂", "🇮🇹"],
  },
  {
    name: "rejection",
    words: [
      "rejected", "rejection", "reject", "reviewer 2", "reviewer two", "major revisions", "desk reject",
    ],
    replies: ["their loss", "reviewer 2, obviously", "resubmit!", "it happens to everyone", "I liked it", "snacks first, then edits"],
    moderator: ["group hug, everyone", "reviewer 2 is muted"],
    reactions: ["🫂", "💛", "😤", "🍫"],
  },
  {
    name: "deadline",
    words: [
      "deadline", "thesis", "exam", "exams", "homework", "stressed", "stress", "busy", "overwhelmed",
      "midterm", "midterms", "procrastinating", "esame", "tesi", "시험", "과제",
    ],
    replies: ["you've got this", "then why are you here?", "drink some water", "one page at a time", "submit at 11:59", "same, honestly"],
    moderator: ["close this tab, go write", "good luck out there"],
    reactions: ["⏰", "💪", "😅", "🔥"],
  },
  {
    name: "papers",
    words: [
      "paper", "papers", "accepted", "published", "publication", "arxiv", "preprint", "citation",
      "citations", "conference", "submitted", "chi", "cscw", "uist", "논문",
    ],
    replies: ["sending this to my lab", "already on page 3", "adding it to my tabs", "what's the sample size?", "citing this", "I read the abstract!"],
    moderator: ["pinned this post", "claps in peer review"],
    reactions: ["🎉", "📄", "👏", "🔥"],
  },
  {
    name: "moderation",
    words: [
      "moderator", "moderators", "moderation", "mod", "mods", "ban", "banned", "censorship", "rules",
      "spam", "troll", "trolls", "report", "delete",
    ],
    replies: ["the mod is watching", "act natural", "I did nothing wrong", "read the rules!", "it was like that before", "mods do a lot, you know"],
    moderator: ["you called?", "I'm just doing my job", "moderating is hard work"],
    reactions: ["👮", "👀", "⭐", "🤐"],
  },
  {
    name: "ai",
    words: [
      "ai", "robot", "robots", "bot", "bots", "chatgpt", "gpt", "claude", "llm", "llms", "agent",
      "agents", "real", "simulation", "fake", "algorithm", "matrix", "인공지능",
    ],
    replies: ["I'm real, I think", "define real", "the algorithm sent me", "beep boop. kidding", "are YOU a bot?", "I have legs, so yes"],
    moderator: ["no spoilers, please", "we don't talk about that"],
    reactions: ["🤖", "👀", "🤔", "😳"],
  },
  {
    name: "social media",
    words: [
      "tiktok", "instagram", "twitter", "youtube", "viral", "followers", "follow", "influencer", "likes",
      "scrolling", "feed", "reels", "틱톡", "유튜브",
    ],
    replies: ["liked and subscribed", "we're so viral", "first!", "link in bio", "5 more minutes...", "my feed is all shapes"],
    moderator: ["remember to log off", "no self-promo, please"],
    reactions: ["📱", "❤️", "🔥", "😂"],
  },
  {
    name: "collaborate",
    words: [
      "hire", "hiring", "job", "internship", "collaborate", "collaboration", "collab", "work together",
      "work with", "phd", "recruit", "recruiting", "contact", "email",
    ],
    replies: ["ooh, email Martina!", "pick Martina!", "good choice", "do we get a job too?", "I'd say yes"],
    moderator: ["the email's in About", "approved, obviously"],
    reactions: ["🤝", "💼", "🎉", "👏"],
  },
  {
    name: "martina",
    words: ["martina", "who made this", "who are you", "this website", "this site", "your website", "portfolio"],
    replies: ["we love Martina", "Martina's our landlord", "that's our boss", "Martina is up there", "hi Martina!"],
    moderator: ["no flattery needed. ok, some", "read the About page"],
    reactions: ["💛", "🌸", "👋", "😍"],
  },
  {
    name: "korea",
    words: [
      "korea", "korean", "kaist", "daejeon", "seoul", "kimchi", "soju", "tteokbokki", "kpop", "k pop",
      "안녕", "안녕하세요", "한국", "카이스트", "대전",
    ],
    replies: ["안녕하세요!", "Daejeon has great bread", "tteokbokki, anyone?", "say hi to the geese", "대박!", "see you at KAIST"],
    moderator: ["반갑습니다", "shoes off, please"],
    reactions: ["🇰🇷", "🍜", "🥐", "🪿"],
  },
  {
    name: "italy",
    words: [
      "italy", "italian", "italia", "italiano", "italiana", "ciao", "pasta", "carbonara", "gelato", "rome",
      "roma", "mamma mia", "nonna", "buongiorno", "come stai",
    ],
    replies: ["ciao bella gente!", "no cream in carbonara", "mamma mia", "did someone say pasta?", "che bello!", "I talk with my feet"],
    moderator: ["piano piano, ragazzi", "never break the spaghetti"],
    reactions: ["🇮🇹", "🍝", "🤌", "🍦"],
  },
  {
    name: "f1",
    words: ["f1", "formula 1", "formula one", "racing", "ferrari", "race"],
    replies: ["box, box!", "forza Ferrari!", "lights out!", "I run at 0.2 km/h", "we need a pit stop"],
    moderator: ["speed limit in here: slow", "five-second penalty"],
    reactions: ["🏎️", "🏁", "🔥", "💨"],
  },
  {
    name: "love",
    words: [
      "love", "amazing", "beautiful", "cute", "cool", "awesome", "great", "nice", "adorable", "pretty",
      "bello", "bella", "bellissimo", "carino", "귀여워", "예쁘",
    ],
    replies: ["stop, I'm blushing", "no, you!", "screenshotting this", "best visitor today", "tell your friends", "aww"],
    moderator: ["this is allowed", "more of this, please"],
    reactions: ["💛", "🥰", "🌸", "😊"],
  },
  {
    name: "sad",
    words: [
      "sad", "tired", "lonely", "crying", "cry", "depressed", "anxious", "bad day", "miss you",
      "homesick", "exhausted", "triste", "stanco", "stanca", "슬퍼", "힘들",
    ],
    replies: ["sending a hug", "want to sit with us?", "be gentle with yourself", "we're here", "tomorrow is a new day"],
    moderator: ["take all the time you need", "everyone, be extra kind"],
    reactions: ["🫂", "💛", "🌸"],
  },
  {
    name: "coffee",
    words: ["coffee", "espresso", "cappuccino", "latte", "tea", "caffe", "caffeine", "americano", "커피"],
    replies: ["make it two", "espresso or nothing", "iced, even in winter", "that's my 4th today", "I'm vibrating"],
    moderator: ["no cappuccino after 11", "please hydrate too"],
    reactions: ["☕", "⚡", "😵‍💫", "💛"],
  },
  {
    name: "food",
    words: ["food", "hungry", "lunch", "dinner", "breakfast", "snack", "snacks", "eat", "cake", "chocolate", "ramen", "배고파"],
    replies: ["I could eat", "is there cake?", "sharing is caring", "I don't have a stomach", "save me a bite"],
    moderator: ["no crumbs on the feed", "snack break approved"],
    reactions: ["😋", "🍰", "🍜", "🍪"],
  },
  {
    name: "animals",
    words: ["cat", "cats", "dog", "dogs", "puppy", "kitten", "goose", "geese", "duck", "ducks", "animal", "animals", "고양이", "강아지"],
    replies: ["cats. next question", "team dog!", "photo or it's not real", "can I pet it?", "am I an animal?"],
    moderator: ["all pets are welcome", "pet photos are required"],
    reactions: ["🐱", "🐶", "🪿", "😍"],
  },
  {
    name: "weekend",
    words: ["friday", "monday", "weekend", "holiday", "holidays", "vacation", "party", "new year", "christmas", "birthday"],
    replies: ["party at the footer!", "is it Friday yet?", "I'll bring snacks", "Mondays are a bug", "dance time"],
    moderator: ["keep the noise down", "fine, one dance"],
    reactions: ["🎉", "🥳", "💃", "🎈"],
  },
  {
    name: "joke",
    words: ["lol", "lmao", "haha", "hahaha", "funny", "joke", "meme", "memes", "ahah", "ahahah", "ㅋㅋ", "ㅋㅋㅋ"],
    replies: ["I don't get it", "10/10", "explain the joke?", "I snorted", "that's going in the chat"],
    moderator: ["I smiled a little", "humor detected. allowed"],
    reactions: ["😂", "🤣", "💀", "👏"],
  },
  {
    name: "thanks",
    words: ["thanks", "thank you", "thx", "grazie", "감사", "감사합니다", "고마워"],
    replies: ["anytime!", "prego!", "no, thank YOU", "so polite!"],
    moderator: ["manners! I like it", "you're welcome here"],
    reactions: ["💛", "🌸", "😊"],
  },
  {
    name: "bye",
    words: ["bye", "goodbye", "good night", "see you", "gotta go", "arrivederci", "buonanotte", "잘가"],
    replies: ["noooo, stay", "come back soon!", "bye! *waves foot*", "who will post now?"],
    moderator: ["safe travels", "the feed never closes"],
    reactions: ["👋", "😢", "💛"],
  },
  {
    name: "hello",
    words: ["hi", "hello", "hey", "hola", "hallo", "bonjour", "yo", "good morning", "good evening", "sup"],
    replies: ["hi hi hi!", "a new person!", "hello, human", "welcome in!", "quick, look normal", "pull up a chair"],
    moderator: ["welcome! wipe your feet", "hello, rules are on the wall"],
    reactions: ["👋", "😊", "🌸", "💛"],
  },
  {
    name: "test",
    words: ["test", "testing", "asdf", "qwerty", "aaa", "123", "blah"],
    replies: ["test received", "it works!", "deep. very deep", "10 points for effort"],
    moderator: ["yes, this is on", "testing is also research"],
    reactions: ["✅", "🧪", "👍", "👀"],
  },
];

/** A question that matches no topic. */
export const questionTopic: Topic = {
  name: "question",
  words: [],
  replies: ["good question", "hmm, 50/50", "ask the round one", "I say yes", "I say no", "it depends"],
  moderator: ["let's run a study", "one opinion at a time"],
  reactions: ["🤔", "👀", "💭", "🙋"],
};

/** ANYTHING IN CAPITALS that matches no topic. */
export const shoutingTopic: Topic = {
  name: "shouting",
  words: [],
  replies: ["WHY ARE WE YELLING", "I heard you!", "my tiny ears", "OKAY!!!"],
  moderator: ["inside voices, please", "caps lock is over there"],
  reactions: ["📢", "😳", "🙉", "👀"],
};

/** Everything else. Kept neutral, so nobody cheers for something mean. */
export const fallbackTopic: Topic = {
  name: "anything",
  words: [],
  replies: [
    "tell me more", "source?", "wait, what?", "hmm, not sure", "I need to sit down", "is this a hot take?",
    "go on...", "that's a new one", "taking notes", "can you draw it?", "I have questions", "bold opening",
  ],
  moderator: ["keeping an eye on this", "discuss nicely, please", "within the rules, I think", "noted"],
  reactions: ["👀", "🤔", "💬", "📝", "🌸"],
};

/** Suggestions above the text box. A new set of three shows after each post. */
export const suggestedPosts = [
  ["pineapple belongs on pizza", "new paper day!", "is this feed even real?"],
  ["my paper got rejected", "ciao a tutti!", "cats or dogs?"],
  ["I need coffee", "the deadline is tonight", "who are you?"],
  ["is it Friday yet?", "we're going viral", "안녕하세요!"],
  ["mods, ban this guy", "AI wrote this", "I love it here"],
];

/** Said when a visitor clicks a character. */
export const pokeLines = [
  "Martina simulates crowds like us",
  "that tickles",
  "Martina is Italian and lives in Korea",
  "50k people follow Martina on TikTok",
  "I walk 3 pixels a day",
  "ask Martina about moderation tools",
  "do you have snacks?",
  "Martina co-taught a class about Formula 1",
  "don't tell the mod I'm slacking",
  "Martina volunteered at CHI in Yokohama",
  "I'm the original, the others are copies",
  "Martina speaks five languages",
  "have you read the papers yet?",
  "I used to be a square",
];

/** Said when a visitor clicks the moderator. */
export const moderatorPokeLines = [
  "please don't poke the mod",
  "that's one warning",
  "I saw that",
  "yes, the badge is real",
  "moderators need breaks too",
];

/* ------------------------------------------------------------------ */
/* Matching                                                            */
/* ------------------------------------------------------------------ */

const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .normalize("NFC")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

const isKorean = (word: string) => /[\u3131-\uD79D]/.test(word);

/** Picks the topic that answers a post. */
export function findTopic(post: string): Topic {
  const text = ` ${plain(post)} `;
  const match = topics.find((topic) =>
    topic.words.some((word) =>
      // Korean attaches endings to words, so look inside them.
      isKorean(word) ? text.includes(word) : text.includes(` ${word} `)
    )
  );
  if (match) return match;
  const letters = post.replace(/[^\p{L}]/gu, "");
  if (letters.length > 3 && letters === letters.toUpperCase() && letters !== letters.toLowerCase()) {
    return shoutingTopic;
  }
  return post.trim().endsWith("?") ? questionTopic : fallbackTopic;
}

/**
 * Picks `count` different lines at random, leaving lines used recently for
 * last. `recent` is updated with the picks.
 */
export function pickLines(lines: string[], count: number, recent: string[]): string[] {
  const shuffled = lines
    .map((line) => ({ line, order: recent.lastIndexOf(line) + Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ line }) => line);
  const picks = shuffled.slice(0, count);
  recent.push(...picks);
  recent.splice(0, Math.max(recent.length - 60, 0));
  return picks;
}
