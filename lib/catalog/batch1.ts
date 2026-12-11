import type { CatalogBookEntry } from "./builder";

export const BATCH_1_ENTRIES: CatalogBookEntry[] = [
  {
    id: "7-habits",
    title: "The 7 Habits of Highly Effective People",
    author: "Stephen R. Covey",
    category: "Productivity",
    palette: "indigo",
    overview:
      "Covey organizes personal and interpersonal effectiveness around principles such as taking responsibility, setting a clear direction and protecting important priorities. Later habits focus on mutual benefit, listening before responding and cooperating across differences.",
    mechanism:
      "The first three habits ask you to act on what you can influence, clarify the outcome you want, and protect work that matters. Covey distinguishes important work from urgent work because a pressing request can displace preparation or relationship-building.",
    example:
      "Imagine two colleagues arguing over deadlines. Each can explain the other person's constraint before proposing a schedule. They might discover that an early partial delivery satisfies one team and keeps the other team's workload manageable.",
    takeaway:
      "Define what matters before scheduling it, and listen carefully before proposing a solution.",
    quizzes: [
      {
        prompt: "What is the main purpose of Covey's first three habits as described in the summary?",
        options: [
          "To resolve disagreements by compromise only",
          "To prioritize urgent requests above all else",
          "To act on what one can influence, define a direction and protect important work",
          "To avoid responsibility for outcomes",
        ],
        correctIndex: 2,
        explanation: "The first three habits focus on responsibility, desired outcomes and protecting meaningful priorities.",
      },
      {
        prompt: "Why does Covey distinguish important work from urgent work?",
        options: [
          "Pressing demands can displace preparation and relationship-building",
          "Important work should be postponed until emergencies end",
          "Important work is usually easier",
          "Urgent work is always unimportant",
        ],
        correctIndex: 0,
        explanation: "Urgent requests can crowd out important activities such as preparation and building relationships.",
      },
      {
        prompt: "Before suggesting a deadline solution in a disagreement, what should colleagues do under Covey's interpersonal approach?",
        options: [
          "Split the difference without discussion",
          "Listen to and understand each other's constraints",
          "Explain why the other team is wrong",
          "Ask a manager to choose immediately",
        ],
        correctIndex: 1,
        explanation: "The interpersonal habits emphasize understanding others before responding and seeking mutual benefit.",
      },
      {
        prompt: "What does a win-win approach seek in the example about competing deadlines?",
        options: [
          "A faster decision regardless of workload",
          "A schedule that avoids all trade-offs",
          "A solution that meets one team's needs at the other's expense",
          "An agreement drawing on both sides' constraints and strengths",
        ],
        correctIndex: 3,
        explanation: "The example finds an early partial delivery that helps both teams, reflecting mutual benefit.",
      },
      {
        prompt: "What does the final habit concern, according to the summary?",
        options: [
          "Renewing the capacities that support the other practices",
          "Doing more urgent work",
          "Replacing long-term goals with short-term targets",
          "Avoiding new relationships",
        ],
        correctIndex: 0,
        explanation: "The last habit is renewing resources or capacities needed for effectiveness.",
      },
      {
        prompt: "Which sequence best reflects the book's practical guidance?",
        options: [
          "Define what matters, protect it, and listen before proposing solutions",
          "Respond to each urgent request before planning",
          "Choose a solution before understanding the other person",
          "Schedule first, then decide what matters",
        ],
        correctIndex: 0,
        explanation: "The key takeaway joins defining priorities with careful listening before proposing a solution.",
      },
    ],
  },
  {
    id: "power-of-habit",
    title: "The Power of Habit",
    author: "Charles Duhigg",
    category: "Productivity",
    palette: "amber",
    overview:
      "Duhigg explains habitual behavior through a loop of cues, routines and rewards. Examples from daily life and organizations illustrate how identifying the reward can help someone test a replacement routine.",
    mechanism:
      "A cue can be a time, a place, a feeling or something that just happened. To discover which cue matters, note what is present on several occasions before the urge appears, then test different rewards.",
    example:
      "An afternoon snack may satisfy hunger, provide a break or create a chance to talk. Each possibility implies a different replacement routine. In organizations, a regular safety review can act as a keystone habit influencing reporting and cross-team communication.",
    takeaway:
      "Identify what an existing routine gives you before trying to replace it.",
    quizzes: [
      {
        prompt: "What are the three parts of the habit loop in The Power of Habit?",
        options: [
          "Prompt, ability, celebration",
          "Goal, plan, deadline",
          "Thought, feeling, action",
          "Cue, routine, reward",
        ],
        correctIndex: 3,
        explanation: "Duhigg's loop is described as a cue that precedes a routine followed by a reward.",
      },
      {
        prompt: "Why does the summary recommend identifying what reward a routine provides?",
        options: [
          "It proves the habit cannot be changed",
          "It can help select a replacement routine that meets the same need",
          "It eliminates the cue automatically",
          "It makes every routine beneficial",
        ],
        correctIndex: 1,
        explanation: "Different rewards imply different replacements, so understanding the reward helps choose a useful substitute.",
      },
      {
        prompt: "An afternoon snack may provide a break rather than satisfy hunger. What should the person do to investigate the habit?",
        options: [
          "Remove every afternoon activity",
          "Replace the snack with a larger meal without checking",
          "Test possible rewards and observe which need is being met",
          "Assume hunger is the only cause",
        ],
        correctIndex: 2,
        explanation: "Testing different rewards reveals which need the same routine is serving.",
      },
      {
        prompt: "Which item could serve as a cue according to the book summary?",
        options: [
          "A time, place, feeling or preceding event",
          "A long-term goal by itself",
          "Only another person's instruction",
          "Only a written reminder",
        ],
        correctIndex: 0,
        explanation: "The summary lists time, place, feeling and something that just happened as possible cues.",
      },
      {
        prompt: "What makes a keystone habit notable?",
        options: [
          "It must be practiced only by individuals",
          "It is always the hardest habit to start",
          "It has no effect beyond its immediate task",
          "It can influence several other behaviors around it",
        ],
        correctIndex: 3,
        explanation: "A keystone habit can affect behaviors beyond the routine itself.",
      },
      {
        prompt: "A company holds regular safety reviews that improve reporting and cross-team discussion. How does the summary characterize this practice?",
        options: [
          "As a reward with no impact on routines",
          "As an example of a routine that cannot be studied",
          "As a cue to avoid all communication",
          "As a keystone habit with wider organizational effects",
        ],
        correctIndex: 3,
        explanation: "The safety review is used as an example of a keystone habit influencing other organizational behaviors.",
      },
    ],
  },
  {
    id: "5-am-club",
    title: "The 5 AM Club",
    author: "Robin Sharma",
    category: "Productivity",
    palette: "terracotta",
    overview:
      "In a fictional story, a mentor introduces a structured early-morning routine for personal development. The book divides the first hour into movement, reflection and growth.",
    mechanism:
      "The mentor's morning hour pairs each block with a different purpose. Movement gets the body active, reflection creates space for journaling or planning, and growth sets aside time for learning.",
    example:
      "A reader could prepare clothes and a book the night before to reduce morning decisions. If the reflection block tends to disappear, keep the journal beside the other materials.",
    takeaway:
      "Use a protected block of time to move, reflect and learn.",
    quizzes: [
      {
        prompt: "How is the first hour structured in The 5 AM Club summary?",
        options: [
          "Planning, meetings and email",
          "Exercise, work and entertainment",
          "Study, meals and errands",
          "Movement, reflection and growth",
        ],
        correctIndex: 3,
        explanation: "The morning hour is divided into movement, reflection and growth.",
      },
      {
        prompt: "What is the purpose of the reflection block?",
        options: [
          "To complete routine messages",
          "To create time for activities such as journaling or planning",
          "To replace physical movement",
          "To increase the number of notifications",
        ],
        correctIndex: 1,
        explanation: "Reflection creates space for journaling or planning.",
      },
      {
        prompt: "What does the growth block set aside time for?",
        options: [
          "Household chores",
          "Responding to urgent messages",
          "Learning",
          "Competitive exercise",
        ],
        correctIndex: 2,
        explanation: "The summary defines growth as a period for learning.",
      },
      {
        prompt: "Why does the mentor's routine protect the morning hour from messages and interruptions?",
        options: [
          "To preserve attention for the planned sequence",
          "To make every morning identical",
          "To ensure no one can make plans later",
          "To prevent reflection from occurring",
        ],
        correctIndex: 0,
        explanation: "The protected block keeps movement, reflection and growth from being displaced.",
      },
      {
        prompt: "Someone's reflection period often disappears. Which adjustment follows the example in the summary?",
        options: [
          "Wait for a reminder from someone else",
          "Replace reflection with messages",
          "Add more activities to the morning",
          "Put the journal beside the materials used in the routine",
        ],
        correctIndex: 3,
        explanation: "Keeping the journal nearby reduces friction and provides a concrete start.",
      },
      {
        prompt: "What does preparing clothes and a book the night before accomplish?",
        options: [
          "Makes the routine longer",
          "Reduces morning decisions and makes the sequence easier to carry out",
          "Eliminates the need for learning",
          "Guarantees a specific result",
        ],
        correctIndex: 1,
        explanation: "Preparing materials ahead of time removes decisions that make starting harder.",
      },
    ],
  },
  {
    id: "eat-that-frog",
    title: "Eat That Frog!",
    author: "Brian Tracy",
    category: "Productivity",
    palette: "emerald",
    overview:
      "Tracy presents methods for addressing high-priority tasks before easier distractions consume the day. The frog is an important, often uncomfortable task that is easy to postpone.",
    mechanism:
      "Tracy recommends writing down work and ranking it by the consequences of doing or delaying it. Many small tasks can create the feeling of progress while leaving the main decision or deliverable untouched.",
    example:
      "If a proposal determines whether a client moves forward, draft the section that answers the client's main objection before reformatting the document.",
    takeaway:
      "Choose the highest-impact task and give it early attention.",
    quizzes: [
      {
        prompt: "What does the frog represent in Tracy's method?",
        options: [
          "An easy task used to warm up",
          "A list of minor distractions",
          "An important, often uncomfortable task that is easy to postpone",
          "A task that should be delegated immediately",
        ],
        correctIndex: 2,
        explanation: "The frog is the high-impact task that people tend to delay.",
      },
      {
        prompt: "How should tasks be ranked in the summary's approach?",
        options: [
          "By how quickly they can be checked off",
          "By who requested them most recently",
          "By the consequences of doing or delaying them",
          "By how pleasant they feel",
        ],
        correctIndex: 2,
        explanation: "Tracy recommends evaluating work by the consequences of completing or postponing it.",
      },
      {
        prompt: "Why can completing many small tasks create a false sense of progress?",
        options: [
          "They make priorities unnecessary",
          "They always take longer than expected",
          "They can leave the main decision or deliverable untouched",
          "They prevent planning",
        ],
        correctIndex: 2,
        explanation: "Minor work can feel productive while the highest-impact task remains undone.",
      },
      {
        prompt: "A proposal's main client objection could determine whether the deal proceeds. What should the writer do first?",
        options: [
          "Clear low-impact emails",
          "Wait until the proposal is due",
          "Draft the section addressing the objection",
          "Reformat the entire document",
        ],
        correctIndex: 2,
        explanation: "Address the client's main objection before polishing low-impact details.",
      },
      {
        prompt: "If two tasks are important, what question helps decide which comes first?",
        options: [
          "Which one will cause a greater problem if postponed?",
          "Which one arrived first?",
          "Which one requires the fewest tools?",
          "Which one is more enjoyable?",
        ],
        correctIndex: 0,
        explanation: "Compare the consequences of delaying competing important tasks.",
      },
      {
        prompt: "What is the central practical instruction of Eat That Frog!?",
        options: [
          "Do the smallest task first",
          "Keep all tasks equally prioritized",
          "Avoid planning uncomfortable work",
          "Choose the highest-impact task and give it early attention",
        ],
        correctIndex: 3,
        explanation: "Select the task with the greatest impact and address it early.",
      },
    ],
  },
  {
    id: "getting-things-done",
    title: "Getting Things Done",
    author: "David Allen",
    category: "Productivity",
    palette: "slate",
    overview:
      "Allen recommends capturing commitments in a trusted system so they do not have to be remembered continuously. Each item is clarified into a project, a concrete next action, or reference.",
    mechanism:
      "Allen's process moves from capture to clarify, organize, reflect and engage. Something that takes multiple steps becomes a project with a defined outcome and a next action.",
    example:
      "Suppose three messages about a report arrive on the same day. Capture the commitments in one place, turn a vague reminder into requesting figures from a colleague, then track the reply under waiting for.",
    takeaway:
      "Convert vague obligations into visible next actions and review them regularly.",
    quizzes: [
      {
        prompt: "Why does Allen recommend capturing commitments in a trusted system?",
        options: [
          "So every task can be delegated",
          "So projects can be left undefined",
          "So priorities never change",
          "So they do not need to be remembered continuously",
        ],
        correctIndex: 3,
        explanation: "External capture reduces the need to keep obligations in working memory.",
      },
      {
        prompt: "What is the purpose of clarifying an item in Getting Things Done?",
        options: [
          "To turn all information into a project",
          "To complete every step immediately",
          "To assign it a permanent priority",
          "To decide what it is and what action, if any, it requires",
        ],
        correctIndex: 3,
        explanation: "Clarification determines whether an item is actionable and how it should be categorized.",
      },
      {
        prompt: "A task needs several steps. How should it be represented?",
        options: [
          "As a waiting item even if no one else is involved",
          "As an undefined reminder",
          "As a reference item only",
          "As a project with a defined outcome and a next action",
        ],
        correctIndex: 3,
        explanation: "Allen's approach treats multi-step outcomes as projects and identifies a concrete next action.",
      },
      {
        prompt: "A colleague owes figures for a report. Where should the follow-up be tracked?",
        options: [
          "In a completed list",
          "As an unrelated reference item",
          "On a waiting-for list",
          "In a list of someday rewards",
        ],
        correctIndex: 2,
        explanation: "A delegated commitment is categorized under waiting for.",
      },
      {
        prompt: "What should a weekly review do?",
        options: [
          "Replace the need to capture commitments",
          "Update lists and identify open projects that still need a next action",
          "Focus only on completed work",
          "Delete all unfinished tasks",
        ],
        correctIndex: 1,
        explanation: "Regular review keeps the system current and exposes projects without a next action.",
      },
      {
        prompt: "Which is the best conversion of a vague reminder such as 'report' into an actionable item?",
        options: [
          "Add 'report' to every daily list",
          "Wait for motivation to appear",
          "Request the missing figures from a named colleague",
          "Think about the report later",
        ],
        correctIndex: 2,
        explanation: "A next action is a specific physical step.",
      },
    ],
  },
];
