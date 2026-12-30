// Content for the Free Game starter guide (Module 1 plus ten prompts).
export type Lesson = { title: string; body: string[]; list?: string[]; prompt?: string; today: string };

export const LESSONS: Lesson[] = [
  {
    title: "1. The five-part prompt",
    body: [
      "If AI gives you garbage, it's usually because it had to guess. Think of a new hire on day one. \"Handle that customer\" gets you a mess. Clear instructions get you help.",
      "Tell it five things:",
    ],
    list: ["Who it should be", "What's going on", "What you need", "How you want it back", "What not to do"],
    prompt:
      "You are the office manager for a small roofing company.\nA customer's job moved from Thursday to Monday because of rain.\nWrite the text I should send her.\nKeep it under 50 words, friendly, with one clear next step.\nDon't over-apologize and don't promise a finish date.",
    today: "Take the next text you're avoiding and give AI all five parts.",
  },
  {
    title: "2. Make it ask you questions first",
    body: [
      "This is the easiest upgrade there is. Add one line to the end of any prompt, and it stops guessing about your business.",
      "It'll ask things you forgot to mention. Answer them like you'd answer a person, even if it's messy.",
    ],
    prompt: "Before you start, ask me the questions you need answered to do this well. Wait for my answers.",
    today: "Add that line to something you've already asked AI and compare the two answers.",
  },
  {
    title: "3. Give it the real paperwork",
    body: [
      "You don't need clever wording. You need to show it the real thing: your last quote, the supplier's list, the email you're stuck on.",
      "Upload the file or take a photo. Then ask about what's in front of it, instead of asking for general advice.",
    ],
    prompt:
      "Here's a quote I sent a customer.\nRead it like you're the homeowner and you've never hired anyone for this before.\nTell me the three things you'd still be confused about.\nDon't rewrite it yet.",
    today: "Upload your last quote with the customer's name and address removed.",
  },
  {
    title: "4. Lock the rule before the math",
    body: [
      "I once asked AI a payroll question and got three different answers in four messages. The problem was me. One person's number had taxes on top, and the other's already had them inside. I never said so.",
      "Now I make it repeat my rules before it touches a calculator. If the rules are wrong, the number will be too.",
    ],
    prompt: "Before you calculate anything, repeat my rules back to me in plain words.\nIf something could be read two ways, ask me which one I mean.\nWait for my OK, then show each step.",
    today: "Use it on a price, a payroll question or a material count you already know the answer to.",
  },
  {
    title: "5. Catch it being confidently wrong",
    body: [
      "AI sounds just as sure when it's wrong. I had an ad come back looking great, with \"Detach\" spelled \"Ditatch\" right inside the video.",
      "Before anything goes to a customer, check three things:",
    ],
    list: ["Names, dates and spelling", "Every number, against your own paperwork", "Any promise you didn't mean to make"],
    prompt: "Check your last answer like someone who wants to prove it wrong.\nList anything you guessed, anything you couldn't verify, and anything I should check myself.",
    today: "Run that on the last thing AI wrote for you.",
  },
];

export const PROMPTS: { title: string; text: string }[] = [
  { title: "Start my day", text: "Here's my calendar and my to-do list for today: [paste both]\nGive me one page:\n1. The three things that matter most, and why\n2. Anyone waiting on an answer from me\n3. One thing I can push to tomorrow\nIf something is unclear, ask me. Don't guess." },
  { title: "Write the hard text", text: "I need to tell [who] that [the bad news].\nWhat matters to me: [keep the customer / get paid / hold the schedule].\nWrite a text under 60 words. Be honest and calm, with one clear next step.\nDon't blame anyone and don't offer a discount." },
  { title: "Follow up without being annoying", text: "I sent [name] a quote for [job] on [date] and haven't heard back.\nWrite three short follow-ups: one for today, one for next week, and a last one that makes it easy to say no.\nNo pressure and no fake deadlines." },
  { title: "\"Get back to me later\"", text: "A lead said \"get back to me later\" about [job].\nWrite a two-sentence reply that gets a real day and time to call them.\nThen write the reminder I should put in my calendar." },
  { title: "Make my quote clearer", text: "Here's my quote: [paste or upload]\nCheck that it clearly shows the total, what's included, what's not included, and the next step.\nTell me what's missing. Don't change any prices." },
  { title: "Turn my notes into a checklist", text: "Here's a photo of my notes: [upload]\nTurn it into a checklist grouped by [person / job / store].\nIf you can't read a word, mark it with a question mark. Don't guess." },
  { title: "Explain this document", text: "Explain this document in plain English: [upload]\nTell me what it says I have to do, any dates or dollar amounts, and what I should ask before I sign.\nI'll take the important parts to a professional." },
  { title: "Reply to a bad review", text: "A customer left this review: [paste]\nMy side of it: [what happened]\nWrite a public reply under 70 words. Stay calm, don't share private details, and invite them to call me." },
  { title: "Turn a job into a how-to", text: "I'm going to explain how I do [task], step by step, the messy way.\nTurn it into instructions a new helper could follow.\nAsk me about anything that sounds dangerous or that I skipped." },
  { title: "Find tools I'm not using", text: "Here's what I pay for, what it costs, and when I last used it: [list, no account numbers]\nShow me which ones do the same job and which ones I could cancel.\nAsk me before you assume I don't need something." },
];
