import type { CatalogBookEntry } from "./builder";

// All 100 books from the StashMind 100-book summaries and 600-question quiz.
export const CATALOG_ENTRIES: CatalogBookEntry[] = [
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    category: "Productivity",
    palette: "amber",
    overview:
      "Clear argues that small actions can add up when they are built into a reliable system. His framework changes the cue, appeal, effort and immediate reward of a behavior. He also suggests reinforcing habits by connecting them to the kind of person you want to become.",
    mechanism:
      "Use the four laws to diagnose where a habit breaks down. A visible cue makes the first step obvious, an appealing activity makes it attractive, setting out the tools makes it easy, and a small immediate reward makes it satisfying. Clear suggests reversing those levers for habits you want to interrupt. In habit stacking, the end of a routine you already perform becomes a cue for the new one.",
    example:
      "For example, someone who wants to write regularly can open a draft after morning coffee and write one sentence. Tying the action to coffee supplies a dependable starting point. Repetition supports the identity of someone who writes, even while the daily output is still small.",
    takeaway:
      "Make a useful habit easy to start and attach it to a cue you already encounter.",
    quizzes: [
      {
        prompt: "In Atomic Habits, what makes a small behavior more likely to become a reliable habit?",
        options: [
          "Waiting until the goal feels urgent",
          "Relying on motivation alone",
          "Building it into a repeatable system",
          "Making each repetition difficult",
        ],
        correctIndex: 2,
        explanation: "Clear emphasizes systems that make repeated action dependable, even when each action is small.",
      },
      {
        prompt: "Which change makes a desired habit easier to notice at the right moment?",
        options: [
          "Hide the tools for doing it",
          "Remove all reminders",
          "Delay it until the day ends",
          "Make its cue visible",
        ],
        correctIndex: 3,
        explanation: "A visible cue makes the first step obvious, which is the first of the four habit levers described in the summary.",
      },
      {
        prompt: "Someone wants to write daily and opens a draft after morning coffee. What is the coffee routine serving as?",
        options: [
          "A measure of writing quality",
          "A reward that replaces writing",
          "A cue linked to the new behavior",
          "A way to increase the task's difficulty",
        ],
        correctIndex: 2,
        explanation: "The existing coffee routine supplies a dependable cue for starting the new writing habit.",
      },
      {
        prompt: "According to the four laws in the summary, what is the purpose of setting out the writing tools in advance?",
        options: [
          "To replace the goal with a routine",
          "To make it less visible",
          "To make the behavior easy",
          "To delay its reward",
        ],
        correctIndex: 2,
        explanation: "Preparing tools reduces effort and makes the behavior easier to begin.",
      },
      {
        prompt: "How can repetition support a person's identity in the book's framework?",
        options: [
          "By showing repeated evidence of the kind of person they want to become",
          "By removing the need for a cue",
          "By proving immediate expertise",
          "By making each action larger",
        ],
        correctIndex: 0,
        explanation: "The summary says repetition can reinforce an identity, such as seeing oneself as someone who writes.",
      },
      {
        prompt: "Which strategy best matches the book's key takeaway for starting a useful habit?",
        options: [
          "Attach a manageable action to a cue already encountered",
          "Change several routines at once",
          "Wait for a free day with no obligations",
          "Set a large target and judge success monthly",
        ],
        correctIndex: 0,
        explanation: "The summary's takeaway is to make a useful habit easy to start and attach it to an existing cue.",
      },
    ],
  },
  {
    id: "7-habits",
    title: "The 7 Habits of Highly Effective People",
    author: "Stephen R. Covey",
    category: "Productivity",
    palette: "indigo",
    overview:
      "Covey organizes personal and interpersonal effectiveness around principles such as taking responsibility, setting a clear direction and protecting important priorities. Later habits focus on mutual benefit, listening before responding and cooperating across differences. The final habit concerns renewing the capacities these practices depend on.",
    mechanism:
      "The first three habits ask you to act on what you can influence, clarify the outcome you want, and protect work that matters. Covey distinguishes important work from urgent work because a pressing request can displace preparation or relationship-building. The interpersonal habits add mutual benefit, understanding others first, and finding a solution that draws on different strengths. Renewal makes time for the resources that support those habits.",
    example:
      "Imagine two colleagues arguing over deadlines. Each can explain the other person's constraint before proposing a schedule. They might discover that an early partial delivery satisfies one team and keeps the other team's workload manageable. The habits connect listening to the design of a workable agreement.",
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
        explanation: "The summary notes that urgent requests can crowd out important activities such as preparation and building relationships.",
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
        explanation: "The summary describes the last habit as renewing resources or capacities needed for effectiveness.",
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
      "Duhigg explains habitual behavior through a loop of cues, routines and rewards. Examples from daily life and organizations illustrate how identifying the reward can help someone test a replacement routine. He also describes keystone habits, which can influence several behaviors around them.",
    mechanism:
      "A cue can be a time, a place, a feeling or something that just happened. To discover which cue matters, note what is present on several occasions before the urge appears. You can then test different rewards. An afternoon snack may satisfy hunger, provide a break or create a chance to talk. Each possibility implies a different replacement routine.",
    example:
      "Duhigg also uses organizational examples to explain why a keystone habit attracts attention. A regular safety review, for instance, can change reporting and create a reason for teams to talk across departments. The initial habit matters partly because of the other behaviors it influences. The practical lesson is to observe the whole loop and look for routines with effects beyond the immediate task.",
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
        explanation: "The summary suggests testing different rewards because the same routine may serve different needs.",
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
        explanation: "A keystone habit can affect behaviors beyond the routine itself, such as reporting and team communication.",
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
    id: "deep-work",
    title: "Deep Work",
    author: "Cal Newport",
    category: "Productivity",
    palette: "emerald",
    overview:
      "Newport calls sustained concentration on demanding work deep work. He contrasts it with tasks such as routine coordination that can fragment attention. The book recommends scheduling focus, setting boundaries around distractions and deciding which communication tools earn a place in the day.",
    mechanism:
      "Newport distinguishes work that creates new value or develops skill from coordination that keeps operations moving. He suggests matching periods of concentration to your circumstances. A regular block can work for a predictable day, while a longer retreat may fit an occasional difficult assignment. Either approach benefits from deciding what you will work on and what distractions you will tolerate before starting.",
    example:
      "For a researcher, a focus block could have a concrete outcome such as checking a set of model assumptions. Close messaging, put any unrelated new task into a capture list and handle coordination afterward. Newport also suggests practicing tolerance for boredom so the impulse to seek stimulation does not automatically end a demanding session.",
    takeaway:
      "Protect time for cognitively demanding work and decide in advance when to check messages.",
    quizzes: [
      {
        prompt: "What does Newport mean by deep work in the summary?",
        options: [
          "Any work completed outside an office",
          "Routine coordination done quickly",
          "Sustained concentration on demanding work",
          "Switching between tasks efficiently",
        ],
        correctIndex: 2,
        explanation: "Deep work is defined as sustained concentration on cognitively demanding tasks.",
      },
      {
        prompt: "Which activity is contrasted with deep work?",
        options: [
          "Creating new value",
          "Planning a focused work block",
          "Routine coordination that fragments attention",
          "Developing a difficult skill",
        ],
        correctIndex: 2,
        explanation: "The book contrasts deep work with routine coordination that can fragment attention.",
      },
      {
        prompt: "What should a worker decide before beginning a focus block?",
        options: [
          "Whether the task can be left undefined",
          "What task to work on and which distractions to allow",
          "How often to change tasks",
          "Which messages to answer during the block",
        ],
        correctIndex: 1,
        explanation: "The summary advises defining the work and boundaries around distraction before starting.",
      },
      {
        prompt: "A researcher needs to check model assumptions. Which plan best fits the book's guidance?",
        options: [
          "Schedule no goal and rely on inspiration",
          "Keep messaging open and respond as it arrives",
          "Alternate every few minutes between email and the model",
          "Set a focus period with a concrete outcome and handle unrelated coordination later",
        ],
        correctIndex: 3,
        explanation: "A focused block should have a concrete outcome, with unrelated tasks captured for later.",
      },
      {
        prompt: "Why might a longer retreat suit some difficult assignments?",
        options: [
          "It removes the need to define a task",
          "It is the only acceptable form of deep work",
          "It offers a longer period of concentration when appropriate to the circumstances",
          "It guarantees routine messages will stop",
        ],
        correctIndex: 2,
        explanation: "Newport's approach allows different focus schedules; a longer retreat may fit an occasional demanding task.",
      },
      {
        prompt: "What does practicing tolerance for boredom help prevent?",
        options: [
          "The need to schedule work",
          "The use of any communication tool",
          "The automatic impulse to seek stimulation from ending focused work",
          "The development of skill",
        ],
        correctIndex: 2,
        explanation: "The summary says boredom tolerance helps keep the urge for stimulation from ending a demanding session.",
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
      "In a fictional story, a mentor introduces a structured early-morning routine for personal development. The book divides the first hour into movement, reflection and growth. Its characters provide a narrative for exploring consistency, attention and how to use time before outside demands accumulate.",
    mechanism:
      "The mentor's morning hour pairs each block with a different purpose. Movement gets the body active, reflection creates space for activities such as journaling or planning, and growth sets aside time for learning. The early start is part of the routine Sharma proposes. Protecting that time from messages and interruptions helps explain the place of the routine in the story.",
    example:
      "A reader could prepare clothes and a book the night before to reduce morning decisions. If the reflection block tends to disappear, keep the journal beside the other materials. This makes the sequence easier to execute and gives a concrete starting point for each phase of the practice.",
    takeaway:
      "Use a protected block of time to move, reflect and learn. Book reference",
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
        explanation: "Reflection creates space for journaling or planning, as stated in the summary.",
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
        explanation: "The protected block is intended to keep the movement, reflection and growth routine from being displaced.",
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
        explanation: "Keeping the journal nearby reduces friction and provides a concrete start for that phase.",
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
        explanation: "Preparing materials ahead of time removes decisions that could make it harder to begin.",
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
      "Tracy presents a set of methods for addressing high-priority tasks before easier distractions consume the day. The frog is an important, often uncomfortable task that is easy to postpone. He recommends clarifying goals, planning concrete actions and starting with work that has meaningful consequences.",
    mechanism:
      "Tracy recommends writing down work and ranking it by the consequences of doing or delaying it. Many small tasks can create the feeling of progress while leaving the main decision or deliverable untouched. He suggests breaking large tasks into steps and deciding where to begin before the next work period arrives.",
    example:
      "For example, if a proposal determines whether a client moves forward, draft the section that answers the client's main objection before reformatting the document. Then reserve time to review and polish it. If two tasks are both important, ask which one will cause the greater problem if postponed. That question helps turn a crowded list into a starting order.",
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
        explanation: "The summary warns that minor work can feel productive while the highest-impact task remains undone.",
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
        explanation: "The example says to address the client's main objection before polishing low-impact details.",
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
        explanation: "The summary recommends comparing the consequences of delaying competing important tasks.",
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
        explanation: "The key takeaway is to select the task with the greatest impact and address it early.",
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
      "Allen recommends capturing commitments in a trusted system so they do not have to be remembered continuously. Each item is clarified into a project, a concrete next action, a reference item or another appropriate category. Regular review keeps the lists useful when priorities and circumstances change.",
    mechanism:
      "Allen's process moves from capture to clarify, organize, reflect and engage. During clarification, ask whether the item is actionable. Something that takes multiple steps becomes a project with a defined outcome and a next action. A task delegated to someone else can go on a waiting list, while information needed later can go into reference.",
    example:
      "Suppose three messages about a report arrive on the same day. Capture the commitments in one place, turn a vague reminder into a specific action such as requesting figures from a colleague, then track the reply under waiting for. A weekly review lets you update these lists and see which open projects still need a next action.",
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
        explanation: "Allen's approach treats multistep outcomes as projects and identifies a concrete next action.",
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
        explanation: "The example categorizes a delegated commitment under waiting for.",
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
        prompt: "Which is the best conversion of a vague reminder such as \u201creport\u201d into an actionable item?",
        options: [
          "Add \u201creport\u201d to every daily list",
          "Wait for motivation to appear",
          "Request the missing figures from a named colleague",
          "Think about the report later",
        ],
        correctIndex: 2,
        explanation: "A next action is a specific physical step, such as asking a colleague for the figures.",
      },
    ],
  },
  {
    id: "essentialism",
    title: "Essentialism",
    author: "Greg McKeown",
    category: "Productivity",
    palette: "slate",
    overview:
      "McKeown describes a way to identify the commitments that contribute most to a goal and make room for them. The book treats trade-offs as unavoidable and recommends deliberate decisions about what to decline. It also discusses setting boundaries and simplifying how high-value work gets done.",
    mechanism:
      "McKeown asks readers to explore options, use a demanding selection standard and eliminate commitments that do little for their priorities. When an opportunity looks appealing, identify what accepting it would displace. Saying no or renegotiating a commitment in time can protect the work you decide deserves your attention.",
    example:
      "Execution matters after the selection. Buffers, clear agreements and routines can make important work easier to finish. For example, declining a recurring low-priority meeting frees an hour, but the project gains that hour only if it receives a protected slot. The method begins by choosing carefully and continues by making the choice practical.",
    takeaway:
      "Select the commitments that matter most and protect the time required for them.",
    quizzes: [
      {
        prompt: "What is essentialism mainly about in the summary?",
        options: [
          "Avoiding difficult trade-offs",
          "Working longer hours on all tasks",
          "Identifying high-value commitments and making room for them",
          "Accepting every appealing opportunity",
        ],
        correctIndex: 2,
        explanation: "McKeown's approach selects commitments that contribute most to a goal and protects them.",
      },
      {
        prompt: "When considering an appealing opportunity, what trade-off should a person examine?",
        options: [
          "Whether it can be finished immediately",
          "Whether accepting it would displace something else",
          "Whether another person has accepted it",
          "Whether it is more enjoyable than all other work",
        ],
        correctIndex: 1,
        explanation: "The summary advises asking what an opportunity would displace.",
      },
      {
        prompt: "What is the purpose of setting boundaries around commitments?",
        options: [
          "To protect attention and time for selected priorities",
          "To make every task equally important",
          "To prevent any new opportunity from being considered",
          "To avoid communicating with others",
        ],
        correctIndex: 0,
        explanation: "Boundaries support the commitments deliberately chosen as most valuable.",
      },
      {
        prompt: "A person declines a low-priority weekly meeting but then leaves the freed hour unplanned. What is missing?",
        options: [
          "An extra review of the declined opportunity",
          "A larger list of meetings",
          "A decision to accept the meeting again",
          "A protected slot for the high-value project",
        ],
        correctIndex: 3,
        explanation: "The summary notes the project benefits only if the freed time is deliberately assigned to it.",
      },
      {
        prompt: "Why does execution matter after selecting priorities?",
        options: [
          "Because boundaries should be removed",
          "Because selection is irrelevant",
          "Because the goal should change daily",
          "Because chosen work needs buffers, clear agreements and routines to get finished",
        ],
        correctIndex: 3,
        explanation: "The method continues by making the selected work practical to complete.",
      },
      {
        prompt: "Which action best follows the book's key takeaway?",
        options: [
          "Say yes first and decide later",
          "Use freed time for whatever appears next",
          "Select a few meaningful commitments and protect the time required for them",
          "Keep all options open by avoiding decisions",
        ],
        correctIndex: 2,
        explanation: "Essentialism links deliberate selection with protecting the time needed to carry out the choice.",
      },
    ],
  },
  {
    id: "the-one-thing",
    title: "The One Thing",
    author: "Gary Keller and Jay Papasan",
    category: "Productivity",
    palette: "amber",
    overview:
      "The authors recommend finding the action that will make other work easier or unnecessary. They apply this focusing question at different timescales and suggest blocking time for the answer. The point is to identify leverage within a set of competing priorities.",
    mechanism:
      "Keller and Papasan use the image of a lead domino to show how one choice can create a productive sequence if it removes a bottleneck. You can use the question at a long-term scale and then narrow it to this month, week or day. Their approach connects a broad goal to a concrete next priority and gives that priority time on the calendar.",
    example:
      "A team that wants faster turnaround might find that repeated errors in input data create most of its delays. A standard intake checklist could therefore offer more leverage than trying to work faster on every subsequent step. The useful outcome is a clear priority that changes the rest of the work.",
    takeaway:
      "Ask which action would simplify the largest share of your remaining work.",
    quizzes: [
      {
        prompt: "What is the \u201cone thing\u201d question intended to identify?",
        options: [
          "The action that makes other work easier or unnecessary",
          "The most urgent request",
          "The task with the shortest duration",
          "The activity with the fewest dependencies",
        ],
        correctIndex: 0,
        explanation: "The authors seek a highleverage action that simplifies or removes other work.",
      },
      {
        prompt: "What does the lead domino image represent?",
        options: [
          "A need to finish tasks in alphabetical order",
          "A reason to avoid long-term goals",
          "A small choice that can trigger a productive sequence",
          "A warning that one failure ruins everything",
        ],
        correctIndex: 2,
        explanation: "The lead domino illustrates how one action can set off a sequence of progress.",
      },
      {
        prompt: "How should the focusing question be used across time?",
        options: [
          "At long-term and shorter horizons such as month, week and day",
          "Only after all other work is complete",
          "Only when a deadline is urgent",
          "Only at the yearly planning stage",
        ],
        correctIndex: 0,
        explanation: "The summary says the question can narrow from long-term goals to daily priorities.",
      },
      {
        prompt: "A team finds that incorrect intake data causes repeated delays. What high-leverage action fits the book's approach?",
        options: [
          "Add more downstream review meetings",
          "Create a standard intake checklist",
          "Tell each team member to work faster",
          "Accept errors as unavoidable",
        ],
        correctIndex: 1,
        explanation: "A checklist could remove the bottleneck and simplify later work, illustrating a lead domino.",
      },
      {
        prompt: "Why should the chosen priority receive time on the calendar?",
        options: [
          "To turn the answer into protected, scheduled work",
          "To make the goal less specific",
          "To avoid reviewing whether it helped",
          "To make other priorities disappear automatically",
        ],
        correctIndex: 0,
        explanation: "The approach connects identifying the priority with blocking time for it.",
      },
      {
        prompt: "What is the book's key practical question, stated simply?",
        options: [
          "Which task was assigned most recently?",
          "Which action would simplify the largest share of the work still ahead?",
          "Which activity feels busiest?",
          "Which task can be avoided until tomorrow?",
        ],
        correctIndex: 1,
        explanation: "This captures the summary's focusing question about the action that makes the most other work easier or unnecessary.",
      },
    ],
  },
  {
    id: "make-time",
    title: "Make Time",
    author: "Jake Knapp and John Zeratsky",
    category: "Productivity",
    palette: "indigo",
    overview:
      "The authors suggest choosing a daily Highlight that deserves special attention, limiting distractions, supporting energy and reflecting on what worked. Their approach invites readers to test individual tactics and adjust them to fit their lives. A Highlight can be important, satisfying or simply enjoyable.",
    mechanism:
      "The book uses a daily cycle of Highlight, Laser, Energize and Reflect. Choosing a Highlight identifies what deserves attention. Laser tactics reduce invitations to switch tasks, such as keeping a phone in another room. Energize tactics make attention easier to sustain. Reflection helps you decide which adjustments to keep.",
    example:
      "A Highlight might be finishing a draft or having a relaxed meal with a friend. Give it a time and try one new tactic instead of changing the whole day. Later, note whether you made time for the Highlight and what influenced the result. Small trials make it easier to tell which changes fit your circumstances.",
    takeaway:
      "Pick a Highlight, protect time for it and adjust your tactics after reviewing the day.",
    quizzes: [
      {
        prompt: "What is a daily Highlight in Make Time?",
        options: [
          "A list of every task to complete",
          "The task that deserves special attention that day",
          "A reward chosen only after the day ends",
          "A routine message block",
        ],
        correctIndex: 1,
        explanation: "The Highlight is the day's important, satisfying or enjoyable priority.",
      },
      {
        prompt: "Which four-part cycle structures the approach?",
        options: [
          "Highlight, Laser, Energize, Reflect",
          "Plan, Work, Report, Rest",
          "Capture, Clarify, Organize, Engage",
          "Cue, Routine, Reward, Repeat",
        ],
        correctIndex: 0,
        explanation: "The summary names the daily cycle as Highlight, Laser, Energize and Reflect.",
      },
      {
        prompt: "What is the purpose of Laser tactics?",
        options: [
          "To increase the number of daily priorities",
          "To assess long-term goals only",
          "To postpone energy management",
          "To reduce invitations to switch tasks",
        ],
        correctIndex: 3,
        explanation: "Laser tactics protect attention by limiting distractions and task-switching cues.",
      },
      {
        prompt: "Which is an example of an Energize tactic in the summary?",
        options: [
          "Supporting energy so attention is easier to sustain",
          "Keeping a phone in another room",
          "Choosing a Highlight",
          "Recording what worked at the end of the day",
        ],
        correctIndex: 0,
        explanation: "Energize tactics are described as supporting the energy needed for sustained attention.",
      },
      {
        prompt: "A person wants to finish a draft and tries one new tactic rather than changing the whole day. Why is that useful?",
        options: [
          "It guarantees the draft will be perfect",
          "It prevents the person from choosing a Highlight",
          "It makes the effect of the adjustment easier to evaluate",
          "It removes the need to reflect",
        ],
        correctIndex: 2,
        explanation: "Testing one tactic at a time makes it easier to see which changes fit the person's circumstances.",
      },
      {
        prompt: "What should reflection at the end of the day help someone decide?",
        options: [
          "Whether to abandon all daily planning",
          "Whether every task was equally important",
          "Whether to add more notifications",
          "Whether they made time for the Highlight and which tactics to keep",
        ],
        correctIndex: 3,
        explanation: "Reflection reviews what worked and informs which adjustments to retain.",
      },
    ],
  },
  {
    id: "12-week-year",
    title: "The 12 Week Year",
    author: "Brian P. Moran and Michael Lennington",
    category: "Productivity",
    palette: "emerald",
    overview:
      "Moran and Lennington organize execution around a 12-week cycle to bring deadlines and feedback closer. They recommend defining a small set of goals, translating them into weekly actions and monitoring completion. The weekly score makes it easier to see whether the planned work is actually happening.",
    mechanism:
      "Begin with a result you want by the end of the cycle, then identify weekly tactics likely to move it forward. A result measure tells you what happened, while an action measure tracks what you can do before the result arrives. A weekly scorecard compares scheduled tactics with the actions actually completed.",
    example:
      "A team aiming to gain two clients can schedule specific outreach and follow-up work. A low execution score suggests examining barriers to getting the work done. Strong execution with weak results instead creates a reason to test whether the tactic is effective. The two measures help distinguish a problem with carrying out a plan from a problem with the plan itself.",
    takeaway:
      "Translate a short-term goal into weekly commitments and measure their execution. Book reference",
    quizzes: [
      {
        prompt: "Why does The 12 Week Year use a 12-week cycle?",
        options: [
          "To bring deadlines and feedback closer",
          "To ensure results arrive immediately",
          "To make long-term goals unnecessary",
          "To remove weekly planning",
        ],
        correctIndex: 0,
        explanation: "A shorter cycle makes deadlines and feedback more immediate, according to the summary.",
      },
      {
        prompt: "What is the difference between a result measure and an action measure?",
        options: [
          "A result measure is weekly; an action measure is yearly",
          "A result measure records what happened; an action measure tracks controllable work before the result",
          "They are two names for the same thing",
          "A result measure is optional; an action measure is a reward",
        ],
        correctIndex: 1,
        explanation: "The summary separates outcomes from the actions that can be completed on the way to them.",
      },
      {
        prompt: "What does the weekly scorecard compare?",
        options: [
          "Short goals with long goals",
          "Meetings attended with emails received",
          "Revenue with expenses",
          "Planned tactics with actions actually completed",
        ],
        correctIndex: 3,
        explanation: "The scorecard compares scheduled weekly tactics against what was actually done.",
      },
      {
        prompt: "A team has strong execution but gains few clients. What should it examine next?",
        options: [
          "Whether weekly planning is unnecessary",
          "Whether to increase the cycle to a year",
          "Whether to stop measuring actions",
          "Whether the tactic itself is effective",
        ],
        correctIndex: 3,
        explanation: "Strong execution with weak results suggests the plan or tactic may need testing.",
      },
      {
        prompt: "A team has a low execution score. What question is most useful?",
        options: [
          "Which completed tasks should be repeated regardless of impact?",
          "How can the result target be doubled?",
          "What barriers prevented the planned actions from happening?",
          "Can all tracking be deleted?",
        ],
        correctIndex: 2,
        explanation: "A low execution score points first to barriers in carrying out the plan.",
      },
      {
        prompt: "What is the key practical sequence in the book?",
        options: [
          "Set a long-range goal and wait until the deadline",
          "Track only results after the cycle ends",
          "Choose many goals without weekly commitments",
          "Set a short-term result, translate it into weekly actions and measure execution",
        ],
        correctIndex: 3,
        explanation: "The summary's takeaway links a 12-week outcome to weekly commitments and execution tracking.",
      },
    ],
  },
  {
    id: "tiny-habits",
    title: "Tiny Habits",
    author: "BJ Fogg",
    category: "Productivity",
    palette: "terracotta",
    overview:
      "Fogg presents behavior as the meeting of motivation, ability and a prompt. His method pairs a very small behavior with an existing routine and uses a brief celebration to reinforce it. Once the behavior is easy to repeat, the reader can let it grow gradually.",
    mechanism:
      "The behavior model gives you several ways to adjust a failed habit. If motivation varies from day to day, shrink the action until it remains easy on a difficult day. If you keep forgetting, choose a more reliable anchor. Fogg recommends connecting the action and celebration closely so each repetition feels complete.",
    example:
      "A person who wants to stretch might start by touching their toes once after putting the kettle on, then acknowledge the completed action. If the kettle routine is irregular, a daily activity like brushing teeth may provide a steadier prompt. The lesson is to diagnose the setup and adapt it to what actually happens during the day.",
    takeaway:
      "Anchor a small action to something you already do and acknowledge each repetition.",
    quizzes: [
      {
        prompt: "In Fogg's behavior model, what three elements meet to produce behavior?",
        options: [
          "Effort, identity and reflection",
          "Cue, routine and reward",
          "Goal, reward and deadline",
          "Motivation, ability and a prompt",
        ],
        correctIndex: 3,
        explanation: "The summary describes behavior as the meeting of motivation, ability and a prompt.",
      },
      {
        prompt: "If motivation changes from day to day, what adjustment does Tiny Habits recommend?",
        options: [
          "Choose a less reliable anchor",
          "Make the action smaller and easier",
          "Add more steps to the routine",
          "Wait for motivation to become constant",
        ],
        correctIndex: 1,
        explanation: "Reducing the action can make it achievable even on low-motivation days.",
      },
      {
        prompt: "If someone keeps forgetting a new behavior, what should they change?",
        options: [
          "Remove the existing routine",
          "Increase the behavior's difficulty",
          "Wait for a stronger reward at the end of the week",
          "Choose a more reliable anchor or prompt",
        ],
        correctIndex: 3,
        explanation: "The summary recommends using a dependable anchor when forgetting is the problem.",
      },
      {
        prompt: "Why pair a small action with an existing routine?",
        options: [
          "It makes the action harder to remember",
          "It removes the need to practice",
          "It guarantees a large result immediately",
          "The routine can serve as a prompt for the new action",
        ],
        correctIndex: 3,
        explanation: "An existing routine provides a cue that helps the person remember to do the tiny behavior.",
      },
      {
        prompt: "What is the purpose of a brief celebration after the action?",
        options: [
          "To replace the prompt",
          "To increase the action's size immediately",
          "To compare performance with others",
          "To acknowledge and reinforce the repetition",
        ],
        correctIndex: 3,
        explanation: "Fogg's method pairs the behavior with a brief celebration so the repetition feels complete.",
      },
      {
        prompt: "The kettle is an irregular daily event. What change fits the example in the summary?",
        options: [
          "Make stretching longer so it is memorable",
          "Keep the kettle anchor and add more reminders",
          "Wait until the kettle routine becomes daily",
          "Anchor stretching to a steadier routine such as brushing teeth",
        ],
        correctIndex: 3,
        explanation: "If the chosen anchor is unreliable, the summary suggests switching to a more dependable daily activity.",
      },
    ],
  },
  {
    id: "finish-acuff",
    title: "Finish",
    author: "Jon Acuff",
    category: "Productivity",
    palette: "amber",
    overview:
      "Acuff explores how perfectionism makes people abandon goals once the early excitement wears off or a day goes badly. He suggests shrinking overly ambitious targets, deciding what can receive less attention and introducing enjoyment. The method encourages progress after a setback instead of treating it as the end of the effort.",
    mechanism:
      "Acuff explores how rigid goals create an excuse to stop after the first mistake. A person who misses a daily target may treat the whole plan as spoiled. He recommends reducing goals or extending timelines where needed, deciding which commitments can receive less attention, and noticing what makes the work enjoyable.",
    example:
      "For instance, a runner who repeatedly misses a daily training target can set a number of sessions per week and keep the next session on the calendar after a missed day. Recording actual sessions supplies evidence of progress. The approach changes a plan so it can survive an irregular day and still guide useful effort.",
    takeaway:
      "Set a target that still feels possible after an imperfect day. Book reference",
    quizzes: [
      {
        prompt: "What pattern does Finish describe as a cause of abandoned goals?",
        options: [
          "Too much celebration after each success",
          "Excessive collaboration",
          "Not setting any goals at all",
          "Perfectionism leading people to quit after a bad day or early loss of excitement",
        ],
        correctIndex: 3,
        explanation: "The summary focuses on perfectionism that makes people abandon goals when progress is imperfect.",
      },
      {
        prompt: "How can shrinking a target help someone continue?",
        options: [
          "It guarantees the original plan will be completed sooner",
          "It makes the goal more possible after an imperfect day",
          "It makes a missed day irrelevant to tracking",
          "It removes all standards for progress",
        ],
        correctIndex: 1,
        explanation: "A manageable target can survive ordinary setbacks and keep guiding effort.",
      },
      {
        prompt: "A runner misses a daily training target. Which plan best follows the book's example?",
        options: [
          "Wait until motivation returns",
          "Double the next session to make up for the miss",
          "Cancel the training goal",
          "Set a weekly number of sessions and keep the next session scheduled",
        ],
        correctIndex: 3,
        explanation: "The example makes the target more flexible and keeps the next session on the calendar.",
      },
      {
        prompt: "Why record actual sessions?",
        options: [
          "To avoid revising an unrealistic plan",
          "To replace the need for a target",
          "To identify people who train less",
          "To see evidence of progress",
        ],
        correctIndex: 3,
        explanation: "Tracking completed sessions helps the runner recognize progress over time.",
      },
      {
        prompt: "What does deciding which commitments can receive less attention accomplish?",
        options: [
          "It prevents any enjoyment in the work",
          "It creates room for the goal that matters most",
          "It makes every goal equally important",
          "It guarantees no more setbacks",
        ],
        correctIndex: 1,
        explanation: "Acuff recommends adjusting other commitments so an imperfect plan remains workable.",
      },
      {
        prompt: "Which target best matches the book's key takeaway?",
        options: [
          "A goal so broad that progress cannot be seen",
          "A target that still feels possible after a missed day",
          "A perfect daily target with no flexibility",
          "A target that depends on feeling excited every day",
        ],
        correctIndex: 1,
        explanation: "The summary emphasizes a goal that can continue after an imperfect day.",
      },
    ],
  },
  {
    id: "now-habit",
    title: "The Now Habit",
    author: "Neil Fiore",
    category: "Productivity",
    palette: "indigo",
    overview:
      "Fiore approaches procrastination as a pattern that can be fed by stress, perfectionism and negative self-talk. His Unschedule leaves room for recreation and records focused work in manageable sessions. The aim is to make starting feel less like an open-ended threat.",
    mechanism:
      "Fiore describes how pressure can make starting feel threatening, especially when a task is tied to judgments about personal ability. He encourages language focused on a choice and a manageable period of work. A defined starting session gives the person one action to take when the whole assignment feels overwhelming.",
    example:
      "For a thesis draft, first protect existing commitments and a period of guilt-free recreation, then commit to a short writing session and record it after completing it. If the session exposes a hard decision, write that issue down to handle next. The practice rewards showing up and producing a defined piece of work while keeping rest part of the plan.",
    takeaway:
      "Plan guilt-free breaks and commit to a small, defined period of work. Book reference",
    quizzes: [
      {
        prompt: "According to Fiore, what can feed procrastination?",
        options: [
          "Stress, perfectionism and negative self-talk",
          "Taking breaks and celebrating progress",
          "Clear, limited work periods",
          "Recording completed sessions",
        ],
        correctIndex: 0,
        explanation: "The summary identifies stress, perfectionism and negative self-talk as contributors to procrastination.",
      },
      {
        prompt: "What is the purpose of the Unschedule?",
        options: [
          "To make room for recreation and record focused work sessions",
          "To remove leisure until a project is finished",
          "To list tasks without time limits",
          "To fill every hour with work",
        ],
        correctIndex: 0,
        explanation: "Fiore's Unschedule includes guilt-free recreation and tracks focused work blocks.",
      },
      {
        prompt: "Why can a short, defined work session make starting easier?",
        options: [
          "It removes the need to decide what to do",
          "It makes the task feel less like an open-ended threat",
          "It guarantees the entire assignment will be finished",
          "It postpones all difficult choices indefinitely",
        ],
        correctIndex: 1,
        explanation: "The summary says a manageable session gives one concrete action when the whole assignment feels overwhelming.",
      },
      {
        prompt: "How should a person plan rest in Fiore's approach?",
        options: [
          "Use it only when work is complete",
          "Avoid scheduling it",
          "Include guilt-free recreation among existing commitments",
          "Treat rest as a reward allowed only after perfect work",
        ],
        correctIndex: 2,
        explanation: "Rest is part of the plan, not something to feel guilty about.",
      },
      {
        prompt: "During a short thesis-writing session, a difficult issue arises. What should the writer do?",
        options: [
          "Extend the session until the issue is solved",
          "Write the issue down as a next point to handle",
          "Switch immediately to unrelated work",
          "Abandon the entire draft",
        ],
        correctIndex: 1,
        explanation: "The example suggests capturing a hard decision for later while completing a defined work period.",
      },
      {
        prompt: "What is the key takeaway from The Now Habit?",
        options: [
          "Work without interruption until the project is finished",
          "Replace planning with self-criticism",
          "Plan breaks and commit to a small, defined work period",
          "Wait for stress to disappear before starting",
        ],
        correctIndex: 2,
        explanation: "The summary calls for guilt-free breaks and a manageable session to lower the threat of starting.",
      },
    ],
  },
  {
    id: "indistractable",
    title: "Indistractable",
    author: "Nir Eyal with Julie Li",
    category: "Productivity",
    palette: "emerald",
    overview:
      "Eyal divides behaviors into traction toward chosen intentions and distraction away from them. He recommends identifying uncomfortable internal triggers, making time for chosen activities, reducing unnecessary external prompts and using precommitments. A schedule helps clarify whether a behavior fits what the person meant to do.",
    mechanism:
      "A calendar gives meaning to traction because replying to email can support your intention during a communication block, while the same activity can interrupt a writing block. Eyal asks readers to name feelings that prompt escape, such as boredom or uncertainty. Next come changes to the environment, including reducing notification triggers and negotiating when colleagues can interrupt.",
    example:
      "A precommitment adds a boundary after you identify the behavior you want. Someone who drifts into apps can turn off low-value alerts and use a temporary blocker during a chosen study session. They can still ask what feeling led them to reach for a distraction. Boundaries and self-observation solve different parts of the problem.",
    takeaway:
      "Notice what you feel before reaching for a distraction, then act on a deliberate plan.",
    quizzes: [
      {
        prompt: "In Indistractable, what is traction?",
        options: [
          "Behavior that moves toward chosen intentions",
          "Behavior that interrupts a planned task",
          "Any activity done online",
          "A routine that happens without a cue",
        ],
        correctIndex: 0,
        explanation: "Eyal uses traction for actions that align with what a person intended to do.",
      },
      {
        prompt: "Why can the same behavior be traction at one time and distraction at another?",
        options: [
          "All screen use is always distraction",
          "All email is always traction",
          "The behavior changes its purpose automatically",
          "Its fit depends on the person's intended schedule and activity",
        ],
        correctIndex: 3,
        explanation: "The summary says email can support a communication block but interrupt a writing block.",
      },
      {
        prompt: "What does Eyal recommend noticing before reaching for a distraction?",
        options: [
          "The time since the last meeting only",
          "The number of tasks in the inbox",
          "The other person's opinion",
          "The uncomfortable feeling or internal trigger",
        ],
        correctIndex: 3,
        explanation: "The method includes identifying internal triggers such as boredom or uncertainty.",
      },
      {
        prompt: "What is one example of changing the environment to reduce distraction?",
        options: [
          "Move the phone closer during study",
          "Turn off low-value notifications",
          "Keep all communication channels open",
          "Add more app alerts",
        ],
        correctIndex: 1,
        explanation: "Reducing unnecessary external prompts, such as notifications, can lower distraction.",
      },
      {
        prompt: "What is a precommitment in the example?",
        options: [
          "Using a temporary blocker during a chosen study session",
          "Choosing a Highlight for tomorrow",
          "Taking a break after every notification",
          "Making a list of feelings after a distraction",
        ],
        correctIndex: 0,
        explanation: "A blocker creates a boundary in advance around apps during planned study time.",
      },
      {
        prompt: "Why are self-observation and boundaries both useful?",
        options: [
          "One replaces the need for a schedule",
          "Both guarantee that no interruption occurs",
          "They are two names for turning off a phone",
          "They address different parts of distraction: internal triggers and external prompts",
        ],
        correctIndex: 3,
        explanation: "Noticing feelings addresses internal triggers, while boundaries reduce external prompts.",
      },
    ],
  },
  {
    id: "mindset",
    title: "Mindset",
    author: "Carol S. Dweck",
    category: "Psychology",
    palette: "emerald",
    overview:
      "Dweck distinguishes between seeing abilities as largely fixed and seeing them as capable of development. The book explores how these beliefs influence reactions to challenge, criticism and mistakes. Growth-oriented learning involves improving strategies, seeking useful feedback and developing skills through practice.",
    mechanism:
      "A fixed interpretation treats a poor result as evidence of an unchangeable limit. A growth-oriented interpretation looks for the particular part of a skill that needs work. Dweck discusses how praise can direct attention to personal labels or to strategies and learning. Effort helps when it supports practice that responds to feedback.",
    example:
      "A student who keeps making the same algebra error can examine the step where it occurs, get a teacher to explain the underlying rule and solve a few problems with the corrected method. Repeating the original method for longer would leave the cause untouched. The book highlights how beliefs influence the choice to attempt a different response.",
    takeaway:
      "Use setbacks to identify which strategy, feedback or practice you need next.",
    quizzes: [
      {
        prompt: "What contrast does Dweck draw between fixed and growth mindsets?",
        options: [
          "Fixed beliefs focus on strategy; growth beliefs focus only on talent",
          "They are two labels for the same outlook",
          "Fixed beliefs see ability as unchangeable; growth beliefs see it as developable",
          "Fixed beliefs encourage practice; growth beliefs reject feedback",
        ],
        correctIndex: 2,
        explanation: "The book contrasts largely fixed abilities with abilities that can develop.",
      },
      {
        prompt: "A student repeats the same algebra error. What growth-oriented response fits the summary?",
        options: [
          "Conclude that algebra ability cannot change",
          "Avoid asking for help",
          "Examine the step, seek feedback on the rule and practice a corrected method",
          "Repeat the same method for longer without review",
        ],
        correctIndex: 2,
        explanation: "The example uses feedback to locate and correct a specific learning problem.",
      },
      {
        prompt: "What role does useful feedback play in growth-oriented learning?",
        options: [
          "It replaces the need for strategy",
          "It proves that effort is useless",
          "It helps identify what to improve and how to practice",
          "It confirms that ability cannot change",
        ],
        correctIndex: 2,
        explanation: "The summary links development with improving strategies and responding to feedback.",
      },
      {
        prompt: "Which type of praise does the summary say can influence attention toward learning?",
        options: [
          "Praise that labels someone as permanently talented only",
          "Praise that discourages further attempts",
          "Praise unrelated to the task",
          "Praise that notices strategies and learning",
        ],
        correctIndex: 3,
        explanation: "Dweck's discussion contrasts personal labels with praise focused on strategy and learning.",
      },
      {
        prompt: "What should effort support, according to the summary?",
        options: [
          "Proving one's ability to others",
          "Avoiding challenging tasks",
          "Practice that responds to feedback",
          "Repeating an ineffective strategy indefinitely",
        ],
        correctIndex: 2,
        explanation: "Effort is useful when it helps improve practice in response to information.",
      },
      {
        prompt: "What is the practical lesson of a setback in Mindset?",
        options: [
          "Use it to identify the next strategy, feedback or practice needed",
          "Treat it as proof that improvement is impossible",
          "Wait until the next test to think about it",
          "Ignore the part that went wrong",
        ],
        correctIndex: 0,
        explanation: "The key takeaway frames setbacks as information about what to try next.",
      },
    ],
  },
  {
    id: "think-and-grow-rich",
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    category: "Psychology",
    palette: "slate",
    overview:
      "Hill offers a motivational philosophy centered on clear desire, organized planning, persistence and collaboration through a mastermind group. He illustrates these themes with business and personal stories. The book's approach combines practical goal-setting suggestions with the author's more speculative ideas about the power of thought.",
    mechanism:
      "Hill asks readers to put their aim into specific terms and couple it with a plan, a timeline and sustained action. He emphasizes how a group can pool complementary skills and improve a weak plan. In his treatment, persistence includes dealing with setbacks during execution.",
    example:
      "Imagine someone trying to launch a small service. They can write a concrete customer target, identify the work needed to reach it and ask experienced peers to examine assumptions about demand. The collaborators may find a practical issue the founder overlooked. This illustrates the use of an organized plan and cooperation within Hill's broader motivational philosophy.",
    takeaway:
      "State a specific goal, make a plan and seek collaborators who can challenge it constructively.",
    quizzes: [
      {
        prompt: "What core elements does Hill's motivational philosophy emphasize?",
        options: [
          "Reflection, rest, movement and study",
          "Clear desire, organized planning, persistence and collaboration",
          "Rewards, prompts, cues and routines",
          "Luck, speed, secrecy and competition",
        ],
        correctIndex: 1,
        explanation: "The summary lists desire, planning, persistence and mastermind collaboration as central themes.",
      },
      {
        prompt: "What does Hill recommend pairing with a specific aim?",
        options: [
          "A fixed routine with no collaborators",
          "A plan, timeline and sustained action",
          "A vague hope and a long delay",
          "A list of unrelated possibilities",
        ],
        correctIndex: 1,
        explanation: "The summary says goals should be stated specifically and connected to a plan, timeline and action.",
      },
      {
        prompt: "In this book's approach, what can a mastermind group contribute?",
        options: [
          "A substitute for personal effort",
          "A guarantee that the goal will succeed",
          "Complementary skills and constructive challenge to a weak plan",
          "An excuse to avoid examining assumptions",
        ],
        correctIndex: 2,
        explanation: "The summary says a group can pool skills and improve a plan.",
      },
      {
        prompt: "A founder wants to launch a service. Which action best reflects Hill's planning advice?",
        options: [
          "Choose an unclear goal so it can change later",
          "Ignore feedback from experienced peers",
          "Wait until the service is popular",
          "Set a concrete customer target and identify work to reach it",
        ],
        correctIndex: 3,
        explanation: "The example starts with a defined target and organized actions.",
      },
      {
        prompt: "Why might collaborators examine assumptions about demand?",
        options: [
          "They may uncover a practical issue the founder overlooked",
          "They can eliminate every risk",
          "They guarantee persistence",
          "They remove the need for customer research",
        ],
        correctIndex: 0,
        explanation: "Collaboration is presented as a way to challenge and strengthen a plan.",
      },
      {
        prompt: "Which caveat about the book is included in the summary?",
        options: [
          "It rejects planning and persistence",
          "It presents only controlled scientific experiments",
          "It combines practical goal-setting with more speculative ideas about thought",
          "It focuses exclusively on financial calculations",
        ],
        correctIndex: 2,
        explanation: "The summary explicitly distinguishes practical suggestions from speculative claims about thought.",
      },
    ],
  },
  {
    id: "the-magic-of-thinking-big",
    title: "The Magic of Thinking Big",
    author: "David J. Schwartz",
    category: "Psychology",
    palette: "terracotta",
    overview:
      "Schwartz encourages readers to examine the assumptions that shrink their ambitions. He pairs confident thinking with behaviors such as taking initiative, preparing to act and learning from setbacks. The book uses everyday workplace and personal examples to show how a larger goal can change what someone attempts.",
    mechanism:
      "Schwartz asks readers to notice the excuses they repeatedly make before trying a task. His examples encourage preparing for action, treating setbacks as occasions to review one's approach and paying attention to the people and environments that shape expectations. Bigger thinking can mean choosing a problem with greater value rather than making the same routine more complicated.",
    example:
      "An employee who wants more responsibility could propose a small pilot to solve a documented team problem. They can gather basic facts, offer to run the test and ask for feedback after it ends. The combination of a more ambitious aim and a modest first action makes the proposal easier to evaluate.",
    takeaway:
      "Choose a larger goal and identify a concrete first action you can take now.",
    quizzes: [
      {
        prompt: "What does Schwartz encourage readers to examine?",
        options: [
          "Every goal that seems difficult",
          "Only other people's failures",
          "Assumptions and excuses that shrink their ambitions",
          "The amount of time spent resting",
        ],
        correctIndex: 2,
        explanation: "The summary urges readers to notice beliefs and excuses that limit what they attempt.",
      },
      {
        prompt: "How does the book pair confident thinking with action?",
        options: [
          "By recommending that readers wait for certainty",
          "By separating goals from practical steps",
          "By avoiding feedback from others",
          "By encouraging initiative, preparation and learning from setbacks",
        ],
        correctIndex: 3,
        explanation: "Confident thinking is linked to behaviors such as taking initiative and reviewing setbacks.",
      },
      {
        prompt: "An employee proposes a small pilot to address a documented problem. What does this illustrate?",
        options: [
          "A larger aim translated into a concrete first action",
          "A decision to wait until someone else acts",
          "An attempt to make a routine more complicated",
          "Avoidance of responsibility",
        ],
        correctIndex: 0,
        explanation: "The example combines a larger goal with a modest, testable first step.",
      },
      {
        prompt: "Why does the summary mention gathering basic facts before proposing a pilot?",
        options: [
          "Facts make initiative unnecessary",
          "Preparation makes the proposed action easier to evaluate",
          "It keeps the employee from learning from results",
          "It guarantees approval",
        ],
        correctIndex: 1,
        explanation: "The example pairs initiative with preparation so the idea can be assessed.",
      },
      {
        prompt: "What can a setback be used for in Schwartz's approach?",
        options: [
          "Reviewing one's method and deciding what to adjust",
          "Proof that a larger goal should always be abandoned",
          "A reason to blame the environment without reflection",
          "A signal to avoid taking initiative",
        ],
        correctIndex: 0,
        explanation: "The summary frames setbacks as opportunities to review and learn.",
      },
      {
        prompt: "Which action best represents the key takeaway?",
        options: [
          "Choose a larger goal and take a concrete first step now",
          "Wait for confidence before doing any preparation",
          "Keep the goal small enough to avoid all risk",
          "Repeat familiar work without reconsidering its value",
        ],
        correctIndex: 0,
        explanation: "The takeaway links ambitious thinking to an immediate, practical action.",
      },
    ],
  },
  {
    id: "awaken-the-giant-within",
    title: "Awaken the Giant Within",
    author: "Tony Robbins",
    category: "Psychology",
    palette: "indigo",
    overview:
      "Robbins frames personal change around decisions, emotional patterns, beliefs and values. He asks readers to examine the links they make between particular behaviors and feelings, and to develop alternative responses. Much of the book is organized around exercises for translating a personal standard into repeated action.",
    mechanism:
      "Robbins discusses how people link pleasure and discomfort to behaviors, and how these associations can make a routine feel hard to change. He recommends noticing the link, breaking the usual pattern and creating a replacement that serves the intended purpose. The book also asks readers to examine how their values are ordered when choices conflict.",
    example:
      "Imagine someone who values health and productivity but skips rest whenever deadlines approach. Clarifying both values can help them develop a more specific standard for how they work under pressure. They might plan a stopping point, practice using it through busy weeks, and observe the result. The example shows how a value becomes a repeated decision.",
    takeaway:
      "Link a chosen standard to a behavior you can practice in real situations.",
    quizzes: [
      {
        prompt: "What elements does Robbins connect to personal change?",
        options: [
          "Competition, publicity, status and luck",
          "Decisions, emotional patterns, beliefs and values",
          "Deadlines, calendars, rewards and points",
          "Sleep, nutrition, exercise and routine alone",
        ],
        correctIndex: 1,
        explanation: "The summary frames change around decisions, feelings, beliefs and values.",
      },
      {
        prompt: "What is one reason Robbins asks readers to examine links between behavior and feeling?",
        options: [
          "Values do not affect choices",
          "Feelings never influence behavior",
          "Every routine is caused by external prompts",
          "Those associations can make a routine feel difficult to change",
        ],
        correctIndex: 3,
        explanation: "The summary says associations between behavior and emotion can reinforce patterns.",
      },
      {
        prompt: "When a familiar pattern is not serving the intended purpose, what does the book recommend?",
        options: [
          "Replace the goal with a different feeling",
          "Notice the link, interrupt the pattern and create a replacement response",
          "Avoid examining values",
          "Repeat it until it becomes permanent",
        ],
        correctIndex: 1,
        explanation: "Robbins' method includes recognizing an association, breaking the pattern and choosing a replacement.",
      },
      {
        prompt: "A person values both health and productivity but skips rest under deadline pressure. What should they do first in the example?",
        options: [
          "Clarify how both values should shape a specific work standard",
          "Ignore health until the project is complete",
          "Choose whichever value is easier that day",
          "Treat the conflict as impossible to resolve",
        ],
        correctIndex: 0,
        explanation: "The summary suggests clarifying both values and translating them into a standard for work under pressure.",
      },
      {
        prompt: "Why is practicing a stopping point useful in the example?",
        options: [
          "It guarantees that deadlines disappear",
          "It turns a value into a repeated decision during busy periods",
          "It proves that rest always comes first",
          "It removes the need to plan work",
        ],
        correctIndex: 1,
        explanation: "A planned stopping point makes the chosen standard concrete in real situations.",
      },
      {
        prompt: "What does the key takeaway ask readers to do?",
        options: [
          "Wait until a decision feels effortless",
          "Change values whenever a task becomes difficult",
          "Connect a chosen standard to behavior practiced in real situations",
          "Rely on intention without repeated action",
        ],
        correctIndex: 2,
        explanation: "The summary's takeaway is to link personal standards with repeatable behavior.",
      },
    ],
  },
  {
    id: "the-power-of-positive-thinking",
    title: "The Power of Positive Thinking",
    author: "Norman Vincent Peale",
    category: "Psychology",
    palette: "amber",
    overview:
      "Peale draws on Christian faith, prayer and deliberate changes in self-talk to discuss confidence and worry. Through anecdotes, he encourages readers to rehearse hopeful responses and address problems with a calmer attitude. Spiritual practice is a central part of the author's method.",
    mechanism:
      "Peale treats confidence as something readers can cultivate through prayer, reflection and rehearsing constructive ideas. He addresses worry by asking readers to consider what they say to themselves and whether that language supports useful action. His examples use Christian scripture and personal stories as the basis for the advice.",
    example:
      "Someone worried about an interview could notice the prediction that it will go badly, prepare answers to likely questions and use a brief prayer to settle attention. This illustrates how the book combines spiritual practice with preparation. Its central invitation is to bring a deliberate, hopeful response to a difficulty that otherwise occupies the mind.",
    takeaway:
      "Notice a recurring discouraging thought and practice a more constructive response.",
    quizzes: [
      {
        prompt: "What sources are central to Peale's method as summarized?",
        options: [
          "Behavioral economics and market data",
          "Attachment theory and communication scripts",
          "Stoic exercises and daily journaling only",
          "Christian faith, prayer and deliberate self-talk",
        ],
        correctIndex: 3,
        explanation: "The summary explicitly centers Christian faith, prayer and changes in self-talk.",
      },
      {
        prompt: "How does the book suggest responding to worry?",
        options: [
          "Wait for other people to remove uncertainty",
          "Avoid preparing for the problem",
          "Treat worry as a reliable prediction",
          "Examine self-talk and rehearse more constructive responses",
        ],
        correctIndex: 3,
        explanation: "Peale encourages readers to notice their language and practice hopeful responses that support action.",
      },
      {
        prompt: "Someone worries about an interview. Which action reflects the example?",
        options: [
          "Avoid thinking about the interview",
          "Memorize discouraging predictions",
          "Prepare likely answers and use prayer to settle attention",
          "Cancel every preparation activity",
        ],
        correctIndex: 2,
        explanation: "The example combines practical preparation with prayer as a spiritual practice.",
      },
      {
        prompt: "What role does spiritual practice have in the summary?",
        options: [
          "It replaces all practical preparation",
          "It is a central part of the author's approach",
          "It is mentioned only as an optional footnote",
          "It is rejected as irrelevant",
        ],
        correctIndex: 1,
        explanation: "Prayer and Christian faith are presented as central, not incidental, elements.",
      },
      {
        prompt: "Why does the example include preparing answers as well as prayer?",
        options: [
          "It proves worry always disappears",
          "It shows preparation is unnecessary",
          "It replaces self-talk with a fixed script",
          "It shows the book combines spiritual practice with preparation",
        ],
        correctIndex: 3,
        explanation: "The summary explicitly presents prayer and concrete preparation together.",
      },
      {
        prompt: "What is the practical takeaway from The Power of Positive Thinking?",
        options: [
          "Replace preparation with optimism",
          "Notice discouraging thoughts and practice a constructive response",
          "Avoid problems that create worry",
          "Assume every outcome will be favorable",
        ],
        correctIndex: 1,
        explanation: "The key takeaway is deliberate, hopeful self-talk in response to recurring discouragement.",
      },
    ],
  },
  {
    id: "the-mountain-is-you",
    title: "The Mountain Is You",
    author: "Brianna Wiest",
    category: "Psychology",
    palette: "emerald",
    overview:
      "Wiest interprets self-sabotage as behavior that can provide short-term protection while obstructing a longer-term aim. She discusses identifying emotional triggers and examining what a familiar pattern provides. The book combines reflective essays with suggestions for taking responsibility and building alternatives.",
    mechanism:
      "Wiest asks readers to look for the immediate relief a behavior provides when it conflicts with what they want over time. Avoidance may postpone an uncomfortable conversation, and perfectionism may postpone the moment another person sees the work. Naming the short-term function gives you a way to design a replacement that still addresses the underlying concern.",
    example:
      "For example, someone afraid to share a draft could ask one trusted person for feedback on one section. The action reduces the exposure and provides a way to learn. The book frames emotional awareness and responsibility as useful when carried into small, repeated behavioral changes.",
    takeaway:
      "Ask what a repeated avoidance behavior protects you from before choosing a replacement.",
    quizzes: [
      {
        prompt: "How does Wiest interpret self-sabotage in The Mountain Is You?",
        options: [
          "As a habit with no emotional function",
          "As an unavoidable result of ambition",
          "As proof that a person has no goals",
          "As behavior that may protect in the short term while obstructing a longer-term aim",
        ],
        correctIndex: 3,
        explanation: "The summary says self-sabotaging behavior can offer short-term protection while blocking a longerterm goal.",
      },
      {
        prompt: "Why should a person ask what avoidance provides?",
        options: [
          "To prove that avoidance is always useful",
          "To make the behavior harder to notice",
          "To identify the immediate relief and design a replacement that meets the underlying concern",
          "To avoid taking responsibility",
        ],
        correctIndex: 2,
        explanation: "Understanding the short-term function makes it possible to choose a replacement that still addresses the concern.",
      },
      {
        prompt: "Someone fears sharing a draft. What small action follows the book's example?",
        options: [
          "Stop writing until fear disappears",
          "Publish the entire draft without review",
          "Wait until the draft feels perfect",
          "Ask one trusted person to review one section",
        ],
        correctIndex: 3,
        explanation: "The example reduces exposure while creating an opportunity to learn from feedback.",
      },
      {
        prompt: "What can perfectionism do in the summary's example?",
        options: [
          "Remove emotional triggers",
          "Make every draft easier to share",
          "Ensure that the work is finished on time",
          "Postpone the moment another person sees the work",
        ],
        correctIndex: 3,
        explanation: "Perfectionism can function as avoidance by delaying exposure to judgment.",
      },
      {
        prompt: "What is the role of emotional awareness in the book's approach?",
        options: [
          "It proves that feelings should determine every choice",
          "It helps identify triggers and the function of familiar patterns",
          "It replaces behavioral change",
          "It eliminates the need to take responsibility",
        ],
        correctIndex: 1,
        explanation: "Awareness helps a person understand what a pattern protects them from before changing behavior.",
      },
      {
        prompt: "Which sequence best matches the key takeaway?",
        options: [
          "Suppress emotion and repeat the same behavior",
          "Set a larger goal before examining the pattern",
          "Identify what avoidance protects against, then choose a workable replacement",
          "Wait for the trigger to disappear",
        ],
        correctIndex: 2,
        explanation: "The takeaway starts by understanding the protective function of a repeated behavior.",
      },
    ],
  },
  {
    id: "grit",
    title: "Grit",
    author: "Angela Duckworth",
    category: "Psychology",
    palette: "slate",
    overview:
      "Duckworth describes grit as sustained passion and perseverance for long-term goals. She discusses the roles of interest, practice, purpose and hope in maintaining effort. Her examples distinguish staying with an overarching goal from adjusting the individual tactics used to pursue it.",
    mechanism:
      "Duckworth distinguishes commitment to a high-level interest from locking in every smaller step. She describes interest as something that can grow through exposure, and purpose as a reason for sustained work beyond an immediate reward. Practice has more value when weak points receive attention and feedback.",
    example:
      "A learner committed to becoming a better designer might try different software, change mentors or abandon a weak project without giving up the larger aim. Reviewing progress helps decide whether to persist at the same task or adjust it. This distinction allows effort to remain steady while the details of the path evolve.",
    takeaway:
      "Stay attentive to a meaningful long-term direction while improving the way you practice.",
    quizzes: [
      {
        prompt: "How does Duckworth define grit in the summary?",
        options: [
          "Sustained passion and perseverance for long-term goals",
          "Talent without practice",
          "Short bursts of effort toward immediate rewards",
          "Unchanging dedication to every small tactic",
        ],
        correctIndex: 0,
        explanation: "The book's summary defines grit as sustained passion and perseverance toward long-range aims.",
      },
      {
        prompt: "What does Duckworth distinguish from commitment to a high-level goal?",
        options: [
          "Interest in the goal",
          "Flexibility about the smaller tactics used to pursue it",
          "Purpose beyond immediate rewards",
          "Practice on weak points",
        ],
        correctIndex: 1,
        explanation: "The summary explains that the larger direction can stay constant while individual tactics change.",
      },
      {
        prompt: "How can a learner's interest develop, according to the summary?",
        options: [
          "Only through immediate success",
          "Through exposure and experience",
          "By choosing a goal once and never reviewing it",
          "By avoiding unfamiliar activities",
        ],
        correctIndex: 1,
        explanation: "The summary notes that interest can grow through exposure.",
      },
      {
        prompt: "What makes practice more useful in the book's account?",
        options: [
          "Repeating only the easiest tasks",
          "Avoiding correction",
          "Focusing on weak points and using feedback",
          "Changing the long-term aim after each mistake",
        ],
        correctIndex: 2,
        explanation: "Practice has more value when it targets weaknesses and responds to feedback.",
      },
      {
        prompt: "A learner changes software and mentor but still wants to become a better designer. What does this show?",
        options: [
          "The overarching goal can remain while the tactics evolve",
          "Changing tools means abandoning the goal",
          "Interest must be fixed from the beginning",
          "Grit requires using the original method forever",
        ],
        correctIndex: 0,
        explanation: "The example distinguishes persistence in the goal from flexibility in the route.",
      },
      {
        prompt: "What is the main practical lesson from Grit?",
        options: [
          "Keep a meaningful direction while improving how you practice",
          "Treat every setback as evidence to quit",
          "Pursue only goals with immediate rewards",
          "Never alter a plan once selected",
        ],
        correctIndex: 0,
        explanation: "The key takeaway combines long-term direction with ongoing improvement to practice.",
      },
    ],
  },
  {
    id: "cant-hurt-me",
    title: "Can't Hurt Me",
    author: "David Goggins",
    category: "Psychology",
    palette: "terracotta",
    overview:
      "Goggins recounts his experiences with hardship, military training and endurance events. He describes tools such as recalling previous accomplishments to confront discouragement and using candid self-assessment to address avoidance. The narrative reflects his personal approach to discomfort and extreme goals.",
    mechanism:
      "Goggins describes an 'accountability mirror' as a way to confront the difference between the commitments he made and the actions he took. He also uses the image of a 'cookie jar' of previous accomplishments he can recall during difficult efforts. The assessment identifies what needs work, and the memories remind him of difficulties he has dealt with before.",
    example:
      "A reader could adapt that pairing for an ordinary challenge. Write down a missed commitment, identify one controllable reason it happened and recall a situation where steady practice improved performance. That produces a next action and a reason to believe it is worth attempting.",
    takeaway:
      "When a challenge feels difficult, recall a past experience that shows you can persist. Book reference",
    quizzes: [
      {
        prompt: "What is the accountability mirror used for in Can't Hurt Me?",
        options: [
          "Comparing commitments made with actions actually taken",
          "Planning a schedule for future goals",
          "Measuring physical strength only",
          "Listing other people's shortcomings",
        ],
        correctIndex: 0,
        explanation: "The summary describes the accountability mirror as a candid check on promises versus behavior.",
      },
      {
        prompt: "What does the \u201ccookie jar\u201d represent in Goggins's account?",
        options: [
          "An excuse to avoid uncomfortable work",
          "A collection of past accomplishments recalled during difficult efforts",
          "A list of future goals",
          "A reward given after each small task",
        ],
        correctIndex: 1,
        explanation: "Past achievements can serve as reminders of difficulties already overcome.",
      },
      {
        prompt: "How do the accountability mirror and cookie jar work together?",
        options: [
          "Both are ways to avoid self-assessment",
          "Both focus on external praise",
          "One identifies the gap; the other recalls evidence of past persistence",
          "One replaces action and the other replaces planning",
        ],
        correctIndex: 2,
        explanation: "The first supports candid assessment, while the second supplies a reminder of prior resilience.",
      },
      {
        prompt: "A person missed a commitment. What does the summary suggest they do?",
        options: [
          "Blame circumstances without review",
          "Identify one controllable reason and choose a next action",
          "Wait until confidence returns",
          "Ignore the miss and make a larger promise",
        ],
        correctIndex: 1,
        explanation: "The example turns a missed commitment into a specific point for self-assessment and action.",
      },
      {
        prompt: "Why recall an earlier challenge that improved through steady practice?",
        options: [
          "It proves the next challenge will be easy",
          "It removes the need to make a plan",
          "It can remind the person that persistence has worked before",
          "It guarantees the same strategy will always work",
        ],
        correctIndex: 2,
        explanation: "The memory provides evidence that sustained practice helped in a past situation.",
      },
      {
        prompt: "What is the key takeaway when a challenge feels difficult?",
        options: [
          "Recall a past experience that shows you can persist",
          "Avoid assessing the situation",
          "Make a new commitment without reviewing the old one",
          "Assume effort will not matter",
        ],
        correctIndex: 0,
        explanation: "The summary's takeaway is to use a past example as a reminder of one's capacity to continue.",
      },
    ],
  },
  {
    id: "the-compound-effect",
    title: "The Compound Effect",
    author: "Darren Hardy",
    category: "Psychology",
    palette: "indigo",
    overview:
      "Hardy argues that repeated decisions can accumulate into large consequences over time. He recommends tracking behaviors, recognizing influences and building routines that create momentum. The emphasis is on the direction of ordinary choices, including those whose effects are difficult to see at first.",
    mechanism:
      "Hardy emphasizes tracking because small choices are easy to forget or underestimate. A record of spending, practice or time use shows which actions are recurring. He also asks readers to examine the surroundings, habits and social influences that make those choices easier to repeat.",
    example:
      "For example, a person who wants to save money can track small unplanned purchases for several weeks before changing the routine that prompts the most common one. Reviewing the record later shows whether the new routine has held up. The lesson is to pay attention to the pattern before the cumulative result becomes difficult to reverse.",
    takeaway:
      "Track a recurring choice long enough to see the direction it is taking you.",
    quizzes: [
      {
        prompt: "What does Hardy argue about repeated decisions?",
        options: [
          "They can accumulate into significant consequences over time",
          "They cancel each other out every day",
          "They matter only when they are dramatic",
          "They have no effect until a goal is set",
        ],
        correctIndex: 0,
        explanation: "The Compound Effect focuses on small choices accumulating over time.",
      },
      {
        prompt: "Why does the book recommend tracking everyday behavior?",
        options: [
          "It helps compare oneself with others",
          "Tracking guarantees immediate success",
          "Records remove the need to change routines",
          "Small choices are easy to forget or underestimate",
        ],
        correctIndex: 3,
        explanation: "A record reveals recurring choices that may otherwise seem too minor to matter.",
      },
      {
        prompt: "What should someone examine alongside their own decisions?",
        options: [
          "Surroundings, habits and social influences that make choices repeatable",
          "Other people's goals",
          "Only the final outcome",
          "Long-term plans that cannot be changed",
        ],
        correctIndex: 0,
        explanation: "The summary includes environmental and social influences in shaping repeated choices.",
      },
      {
        prompt: "A person wants to save and records small purchases for several weeks. What is the purpose?",
        options: [
          "To stop reviewing spending",
          "To prove that small purchases are harmless",
          "To spot the recurring prompt or routine behind unplanned spending",
          "To estimate income without expenses",
        ],
        correctIndex: 2,
        explanation: "Tracking first reveals the pattern to target before changing the routine.",
      },
      {
        prompt: "Why review the record after changing a spending routine?",
        options: [
          "To ensure no further adjustments are needed",
          "To avoid noticing small decisions",
          "To see whether the new behavior has held up",
          "To replace the saving goal",
        ],
        correctIndex: 2,
        explanation: "Review helps assess whether the new routine is working over time.",
      },
      {
        prompt: "What is the key takeaway from The Compound Effect?",
        options: [
          "Assume the effect of small actions is immediately visible",
          "Focus only on large one-time decisions",
          "Track a recurring choice long enough to see its direction",
          "Change several habits without observing them",
        ],
        correctIndex: 2,
        explanation: "The summary's takeaway emphasizes tracking a pattern until its direction becomes clear.",
      },
    ],
  },
  {
    id: "the-slight-edge",
    title: "The Slight Edge",
    author: "Jeff Olson with John David Mann",
    category: "Psychology",
    palette: "amber",
    overview:
      "Olson presents everyday choices as points where small benefits or costs can build over time. Useful behaviors may be simple to perform and equally simple to skip because the difference is barely visible on one day. The book treats consistency as the link between knowing what helps and actually getting results.",
    mechanism:
      "Olson emphasizes the gap between knowing a simple practice could help and doing it often enough for the effect to appear. Results may lag behind the choices that produced them. He describes both helpful and harmful directions, since postponing small tasks can also add up while the immediate cost seems negligible.",
    example:
      "Someone studying a new subject can choose to review one difficult idea each day. A single review session may feel unremarkable, but the growing set of remembered ideas eventually changes the problems the learner can approach. Olson's framework asks readers to evaluate the direction and repetition of a choice in addition to its immediate result.",
    takeaway:
      "Choose a useful action that is easy to repeat even when its payoff is distant. Book reference",
    quizzes: [
      {
        prompt: "What does The Slight Edge say about everyday choices?",
        options: [
          "Results always appear immediately",
          "Simple choices are too small to matter",
          "Small benefits and costs can build through repetition",
          "Only major decisions affect outcomes",
        ],
        correctIndex: 2,
        explanation: "Olson's framework centers on small repeated choices accumulating over time.",
      },
      {
        prompt: "Why can useful behaviors be difficult to sustain?",
        options: [
          "They provide immediate visible benefits",
          "They are easy both to perform and to skip, and their payoff may be delayed",
          "They always require expensive resources",
          "They are too complex to repeat",
        ],
        correctIndex: 1,
        explanation: "The summary notes that simple actions may be skipped because their immediate effect is hard to see.",
      },
      {
        prompt: "A student reviews one difficult idea each day. Why might the result be hard to notice at first?",
        options: [
          "The activity has no possible cumulative effect",
          "One session should immediately transform performance",
          "The idea will be forgotten by definition",
          "The benefits of repeated review may lag behind the daily action",
        ],
        correctIndex: 3,
        explanation: "The book emphasizes that results can take time to reflect repeated small choices.",
      },
      {
        prompt: "What does consistency connect in Olson's account?",
        options: [
          "Large rewards with immediate action",
          "Effort with fixed ability",
          "Knowing a helpful practice with doing it often enough to see results",
          "Long-term goals with avoiding practice",
        ],
        correctIndex: 2,
        explanation: "Consistency bridges understanding a beneficial action and repeating it enough to matter.",
      },
      {
        prompt: "What can happen when small tasks are repeatedly postponed?",
        options: [
          "The effect is always positive",
          "The tasks become easier automatically",
          "The long-term outcome becomes irrelevant",
          "The costs can accumulate even if each day's cost seems minor",
        ],
        correctIndex: 3,
        explanation: "The summary recognizes that small harmful choices can accumulate just like helpful ones.",
      },
      {
        prompt: "Which action matches the key takeaway?",
        options: [
          "Choose a useful practice that is easy to repeat even when payoff is distant",
          "Wait until the full benefit is visible before continuing",
          "Make the daily action as difficult as possible",
          "Choose only actions with instant rewards",
        ],
        correctIndex: 0,
        explanation: "The summary recommends repeatable actions despite delayed payoffs.",
      },
    ],
  },
  {
    id: "the-war-of-art",
    title: "The War of Art",
    author: "Steven Pressfield",
    category: "Psychology",
    palette: "emerald",
    overview:
      "Pressfield uses the term Resistance for the internal friction that gets in the way of creative work. He describes common forms such as procrastination, self-doubt and convenient distractions. His response is to adopt professional working habits and appear for the work whether or not inspiration arrives.",
    mechanism:
      "Resistance in Pressfield's account can take respectable forms. Preparing equipment or reading another manual can postpone the moment of drafting. He asks readers to distinguish work that moves a project forward from activity that protects them from seeing a rough result. Professional habits reduce how often the decision to start has to be made anew.",
    example:
      "A writer could commit to opening the draft at a scheduled time and producing a rough scene before browsing reference material. Research can still have a later slot with a specific question to answer. The distinction shows how a useful task can become avoidance when its timing repeatedly keeps the harder work from happening.",
    takeaway:
      "Make showing up for creative work a regular commitment.",
    quizzes: [
      {
        prompt: "What does Pressfield call the internal friction that blocks creative work?",
        options: [
          "The Highlight",
          "The Cue",
          "The Dip",
          "Resistance",
        ],
        correctIndex: 3,
        explanation: "Pressfield uses Resistance for internal friction that gets in the way of creative work.",
      },
      {
        prompt: "Which can be a form of Resistance?",
        options: [
          "A finished draft",
          "A scheduled writing session",
          "A clearly defined research question",
          "Procrastination, self-doubt or convenient distractions",
        ],
        correctIndex: 3,
        explanation: "The summary lists procrastination, self-doubt and convenient distractions as common forms.",
      },
      {
        prompt: "Why might reading another manual become avoidance?",
        options: [
          "It replaces all creative work permanently",
          "It can delay producing a rough result when drafting is the harder task",
          "It is always irrelevant to creative work",
          "It guarantees perfection",
        ],
        correctIndex: 1,
        explanation: "A useful activity becomes avoidance when its timing repeatedly postpones the central work.",
      },
      {
        prompt: "What is one purpose of professional working habits?",
        options: [
          "Increase the number of preparatory tasks",
          "Reduce the need to decide from scratch whether to start each time",
          "Avoid producing imperfect work",
          "Wait until inspiration appears",
        ],
        correctIndex: 1,
        explanation: "Regular habits make showing up less dependent on a new decision or inspiration.",
      },
      {
        prompt: "A writer schedules a rough scene before doing reference research. What does this distinguish?",
        options: [
          "A goal from a reward",
          "A completed project from a failed one",
          "Work that advances the project from preparation that could delay it",
          "A good idea from a bad idea",
        ],
        correctIndex: 2,
        explanation: "The example sets a clear order so research does not repeatedly displace drafting.",
      },
      {
        prompt: "What is the key takeaway from The War of Art?",
        options: [
          "Do research until no uncertainty remains",
          "Make showing up for creative work a regular commitment",
          "Avoid scheduling creative work",
          "Wait for confidence before beginning",
        ],
        correctIndex: 1,
        explanation: "The summary emphasizes a regular commitment to show up, regardless of inspiration.",
      },
    ],
  },
  {
    id: "the-dip",
    title: "The Dip",
    author: "Seth Godin",
    category: "Psychology",
    palette: "slate",
    overview:
      "Godin describes the Dip as a difficult stretch that can separate early excitement from meaningful progress. He argues for assessing whether that stretch leads somewhere valuable or whether the effort is stuck in a dead end. Quitting a low-value commitment can create room for the work worth pursuing through difficulty.",
    mechanism:
      "Godin asks readers to consider what distinguishes a Dip from a dead end, which he calls a cul-de-sac. Early progress can give way to slower improvements because the next level takes more work and skill. A dead end instead offers little prospect of a worthwhile return even if you continue expending effort.",
    example:
      "A designer deciding whether to keep learning a difficult tool could examine whether specific projects require it, whether practice produces visible improvement and what other skills the same time could develop. Establishing criteria before discouragement peaks makes it easier to quit a poor choice deliberately or keep going through a productive stretch.",
    takeaway:
      "Decide whether the difficult stretch has a credible payoff before giving it more resources.",
    quizzes: [
      {
        prompt: "What is the Dip in Godin's framework?",
        options: [
          "A routine that should always be abandoned",
          "A difficult stretch that may separate early excitement from meaningful progress",
          "A short break after finishing a project",
          "A guaranteed sign that an effort is worthless",
        ],
        correctIndex: 1,
        explanation: "The Dip is a challenging period that may lead to a valuable next level.",
      },
      {
        prompt: "How does the summary distinguish a Dip from a dead end?",
        options: [
          "A Dip may lead to worthwhile progress; a dead end has little prospect of return",
          "A Dip requires quitting; a dead end requires persistence",
          "They are identical conditions",
          "A Dip is easy; a dead end is difficult",
        ],
        correctIndex: 0,
        explanation: "The summary contrasts a productive challenge with a cul-de-sac that offers little worthwhile return.",
      },
      {
        prompt: "What should someone assess before persisting through a difficult stretch?",
        options: [
          "Whether someone else is also working on it",
          "Whether the effort leads toward a valuable payoff",
          "Whether the original excitement has lasted",
          "Whether the work feels easy each day",
        ],
        correctIndex: 1,
        explanation: "Godin's advice is to decide whether the difficult period has a credible return.",
      },
      {
        prompt: "A designer evaluates a difficult software tool. Which evidence is relevant in the example?",
        options: [
          "Whether learning it feels difficult",
          "Whether projects need it and practice produces visible improvement",
          "Whether the designer has already spent one hour",
          "Whether the tool is popular online",
        ],
        correctIndex: 1,
        explanation: "The summary suggests examining use in real projects and whether practice yields progress.",
      },
      {
        prompt: "Why set criteria before discouragement peaks?",
        options: [
          "It prevents all disappointment",
          "It removes the need to assess value",
          "It guarantees that a project succeeds",
          "It helps distinguish a deliberate decision to persist from a deliberate decision to quit",
        ],
        correctIndex: 3,
        explanation: "Prior criteria can guide the decision when frustration makes judgment harder.",
      },
      {
        prompt: "What is the key takeaway from The Dip?",
        options: [
          "Keep every commitment regardless of value",
          "Check for a credible payoff before committing more resources",
          "Quit whenever progress slows",
          "Measure commitment by how much effort has already been spent",
        ],
        correctIndex: 1,
        explanation: "The summary's takeaway asks whether the difficult stretch leads somewhere worthwhile.",
      },
    ],
  },
  {
    id: "mastery",
    title: "Mastery",
    author: "Robert Greene",
    category: "Psychology",
    palette: "terracotta",
    overview:
      "Greene traces paths to advanced skill through biographies and examples from several fields. He emphasizes apprenticeship, close observation, deliberate practice and learning how people in a field work together. Later stages involve experimenting with what one has learned to develop a distinctive approach.",
    mechanism:
      "Greene describes apprenticeship as an extended period for observing how a field works, acquiring fundamentals and learning its social dynamics. A mentor can help identify what beginners overlook or which skill will open more opportunities. Over time, the practitioner can combine what they have learned and test ideas of their own.",
    example:
      "A machinist learning a complex operation can watch experienced operators diagnose problems, practice setup and inspection, then document how changes affect the result. Early progress may be visible in consistent execution before it yields original ideas. The book uses this kind of progression to connect years of close attention with more independent judgment.",
    takeaway:
      "Use apprenticeship to build strong fundamentals before trying to work independently. Book reference",
    quizzes: [
      {
        prompt: "What does Greene emphasize before independent work in Mastery?",
        options: [
          "Switching fields whenever practice is difficult",
          "Avoiding mentors",
          "Apprenticeship and strong fundamentals",
          "Immediate originality without observation",
        ],
        correctIndex: 2,
        explanation: "The book's path to advanced skill begins with apprenticeship and learning fundamentals.",
      },
      {
        prompt: "What can an apprenticeship help someone learn beyond basic technique?",
        options: [
          "How people in the field work together and what beginners overlook",
          "How to achieve immediate mastery",
          "How to avoid feedback",
          "How to work without observing others",
        ],
        correctIndex: 0,
        explanation: "The summary includes social dynamics and close observation as part of apprenticeship.",
      },
      {
        prompt: "How can a mentor help a beginner?",
        options: [
          "Replace the need for practice",
          "Identify overlooked skills and skills that open further opportunities",
          "Prevent experimentation later",
          "Guarantee original ideas",
        ],
        correctIndex: 1,
        explanation: "A mentor can point out gaps novices miss and guide learning priorities.",
      },
      {
        prompt: "A machinist watches experienced operators, practices setup and inspection, and records results. What stage does this illustrate?",
        options: [
          "Building fundamentals through close observation and practice",
          "Skipping apprenticeship for originality",
          "Focusing only on finished products",
          "Avoiding feedback about process",
        ],
        correctIndex: 0,
        explanation: "The example shows observation and deliberate practice before independent judgment.",
      },
      {
        prompt: "Why might consistent execution come before original ideas?",
        options: [
          "Originality requires no technical skill",
          "Fundamentals provide a base for later experimentation",
          "The book rejects independent work",
          "Consistency prevents learning",
        ],
        correctIndex: 1,
        explanation: "The summary describes reliable basics first, followed over time by experimentation.",
      },
      {
        prompt: "What is the key takeaway from Mastery?",
        options: [
          "Prioritize originality over observation",
          "Avoid mentors to protect creativity",
          "Use apprenticeship to build fundamentals before working independently",
          "Change skills before practicing them",
        ],
        correctIndex: 2,
        explanation: "The takeaway is to learn the field and its fundamentals through apprenticeship.",
      },
    ],
  },
  {
    id: "the-obstacle-is-the-way",
    title: "The Obstacle Is the Way",
    author: "Ryan Holiday",
    category: "Psychology",
    palette: "indigo",
    overview:
      "Holiday uses Stoic ideas and historical anecdotes to describe three responses to adversity: perception, action and will. He encourages readers to separate events from initial interpretations, act on what can be influenced and endure what remains outside their control. Obstacles may reveal where a different approach is possible.",
    mechanism:
      "Perception concerns how you interpret the obstacle before acting. Action concerns the next thing you can do with the resources available. Will concerns how you carry yourself when patience or acceptance is required. Holiday uses the three together because a useful interpretation can shape behavior, and some difficulties remain even after a practical response.",
    example:
      "If a supplier misses a critical delivery, the first step might be to verify the delay and separate facts from assumptions about motives. A team can then reschedule available work and contact other sources, while acknowledging that some lost time is outside its control. Each part of the framework addresses a different aspect of the problem.",
    takeaway:
      "Choose a useful response to the part of the obstacle you can influence.",
    quizzes: [
      {
        prompt: "What are Holiday's three responses to adversity?",
        options: [
          "Cue, routine and reward",
          "Aspiration, success and failure",
          "Perception, action and will",
          "Interest, practice and purpose",
        ],
        correctIndex: 2,
        explanation: "The summary identifies perception, action and will as the three-part framework.",
      },
      {
        prompt: "What does perception address?",
        options: [
          "How to endure a difficulty after acting",
          "How to create a reward for success",
          "How the obstacle is interpreted before acting",
          "Which task should be delegated",
        ],
        correctIndex: 2,
        explanation: "Perception concerns separating an event from the initial interpretation of it.",
      },
      {
        prompt: "What does action address?",
        options: [
          "Acceptance of what cannot be changed",
          "A person's identity after success",
          "The meaning of every event",
          "The next step possible with the resources available",
        ],
        correctIndex: 3,
        explanation: "Action focuses on what can be done with available resources.",
      },
      {
        prompt: "A supplier delivery is delayed. What is a perception step in the example?",
        options: [
          "Verify the delay and separate facts from assumptions about motive",
          "Reschedule all work without checking facts",
          "Ignore the lost time",
          "Immediately blame the supplier",
        ],
        correctIndex: 0,
        explanation: "The example begins with checking facts rather than assuming why the delay occurred.",
      },
      {
        prompt: "What does will address in the framework?",
        options: [
          "A technique for ignoring facts",
          "A way to avoid planning",
          "A method for changing every external event",
          "Patience and acceptance when some aspects remain outside one's control",
        ],
        correctIndex: 3,
        explanation: "Will concerns how a person carries themselves when endurance or acceptance is needed.",
      },
      {
        prompt: "What is the key practical response to an obstacle?",
        options: [
          "Act on the part you can influence and endure what you cannot control",
          "Wait until the entire obstacle disappears",
          "Assume the worst about other people's motives",
          "Focus only on interpretation and avoid action",
        ],
        correctIndex: 0,
        explanation: "The summary urges a useful response to the part of adversity that is within one's influence.",
      },
    ],
  },
  {
    id: "ego-is-the-enemy",
    title: "Ego Is the Enemy",
    author: "Ryan Holiday",
    category: "Psychology",
    palette: "amber",
    overview:
      "Holiday examines pride and self-importance during aspiration, success and failure. Historical anecdotes show how the desire for credit or status can block learning and distort judgment. He recommends remaining teachable, paying attention to the work and responding to setbacks without turning them into a story about personal worth.",
    mechanism:
      "Holiday organizes the book around aspiration, success and failure. While aspiring, the appetite for recognition can crowd out learning. After success, it can make feedback feel unnecessary. After failure, defending one's image can distract from understanding what went wrong. These pressures take different forms across the stages, yet each can move attention away from the work.",
    example:
      "A new team lead can keep a record of decisions, recognize the people who contributed and ask for specific disagreement before approving a plan. If a decision goes badly, reviewing it helps recover information the group can use. The practical question is whether a response serves the work or protects a preferred story about oneself.",
    takeaway:
      "Keep seeking candid feedback, especially after a visible success.",
    quizzes: [
      {
        prompt: "How can ego interfere during aspiration, success and failure?",
        options: [
          "It has no relationship to status or credit",
          "It can crowd out learning, distort judgment and make feedback hard to hear",
          "It affects only people who fail",
          "It always improves decision-making",
        ],
        correctIndex: 1,
        explanation: "The summary connects pride and self-importance with blocked learning and distorted judgment.",
      },
      {
        prompt: "What risk does the desire for recognition create while aspiring?",
        options: [
          "It removes the need for feedback",
          "It makes work more focused",
          "It guarantees success",
          "It can crowd out learning",
        ],
        correctIndex: 3,
        explanation: "Holiday's account says seeking recognition can pull attention away from learning and the work.",
      },
      {
        prompt: "What can ego do after success?",
        options: [
          "Prevent people from seeking credit",
          "Make feedback seem unnecessary",
          "Improve judgment without reflection",
          "Make a person more teachable automatically",
        ],
        correctIndex: 1,
        explanation: "The summary says success can make a person believe they no longer need feedback.",
      },
      {
        prompt: "What is a useful response after a decision goes badly?",
        options: [
          "Review what happened to recover information for future work",
          "Defend one's image before examining the decision",
          "Avoid discussing the outcome",
          "Turn the setback into a story about personal worth",
        ],
        correctIndex: 0,
        explanation: "A review helps the group learn from the decision rather than protect a preferred self-image.",
      },
      {
        prompt: "Why ask for specific disagreement before approving a plan?",
        options: [
          "It makes recognition more likely",
          "It ensures no one will question the decision later",
          "It helps keep the decision open to candid feedback",
          "It avoids sharing responsibility",
        ],
        correctIndex: 2,
        explanation: "Inviting disagreement supports learning and guards against ego-driven blind spots.",
      },
      {
        prompt: "What is the key takeaway of Ego Is the Enemy?",
        options: [
          "Keep seeking candid feedback, especially after visible success",
          "Avoid reviewing failures",
          "Focus on credit before the work",
          "Treat success as proof that no change is needed",
        ],
        correctIndex: 0,
        explanation: "The summary highlights continued teachability and feedback, especially after success.",
      },
    ],
  },
  {
    id: "how-to-win-friends-and-influence-people",
    title: "How to Win Friends and Influence People",
    author: "Dale Carnegie",
    category: "Psychology",
    palette: "emerald",
    overview:
      "Carnegie offers interpersonal principles built around genuine interest, appreciation and attention to another person's point of view. He illustrates how criticism and argument can make people defensive. Much of the advice concerns improving cooperation by making others feel heard and recognizing what matters to them.",
    mechanism:
      "Carnegie recommends sincere appreciation, remembering people's interests and encouraging them to talk about their experience. In disagreement, he suggests acknowledging one's own mistakes and making room for the other person's perspective. These habits work best when attention and appreciation have a genuine basis.",
    example:
      "For example, a supervisor who needs a colleague to meet an earlier deadline can recognize the work already done, ask which constraint is hardest and explain what an earlier delivery would allow. They may discover that a partial handoff would meet the need. The conversation starts from what both people know and opens room for cooperation.",
    takeaway:
      "Seek to understand the other person's interests before asking for cooperation.",
    quizzes: [
      {
        prompt: "What interpersonal approach does Carnegie emphasize?",
        options: [
          "Giving advice before listening",
          "Winning arguments by force",
          "Avoiding discussion of others' concerns",
          "Genuine interest, appreciation and attention to another person's perspective",
        ],
        correctIndex: 3,
        explanation: "The summary centers on sincere interest and making room for another person's point of view.",
      },
      {
        prompt: "Why can criticism and argument hinder cooperation?",
        options: [
          "They always improve understanding",
          "They clarify priorities without discussion",
          "They guarantee agreement",
          "They can make people defensive",
        ],
        correctIndex: 3,
        explanation: "The summary says criticism and argument can make others defensive.",
      },
      {
        prompt: "What should a supervisor do before asking for an earlier deadline?",
        options: [
          "Recognize existing work and ask about the other person's constraint",
          "Explain why the colleague is inefficient",
          "Demand compliance immediately",
          "Avoid discussing the deadline",
        ],
        correctIndex: 0,
        explanation: "The example begins with appreciation and curiosity about the colleague's constraints.",
      },
      {
        prompt: "Why might a partial handoff help in the example?",
        options: [
          "It lets one person avoid all work",
          "It may meet the supervisor's need while respecting the colleague's constraint",
          "It replaces the need for communication",
          "It guarantees the entire project is complete",
        ],
        correctIndex: 1,
        explanation: "The conversation can uncover a solution that supports both parties.",
      },
      {
        prompt: "What does the summary mean by genuine appreciation?",
        options: [
          "Avoiding difficult requests",
          "Attention and recognition based on a sincere understanding of what matters to the person",
          "Praise regardless of the person's work",
          "A compliment used only to obtain compliance",
        ],
        correctIndex: 1,
        explanation: "Carnegie's advice is described as most effective when appreciation is genuine.",
      },
      {
        prompt: "What is the book's key practical takeaway?",
        options: [
          "Make the request before listening",
          "Use argument to overcome resistance",
          "Avoid acknowledging your own mistakes",
          "Understand the other person's interests before asking for cooperation",
        ],
        correctIndex: 3,
        explanation: "The summary advises understanding the other person's perspective before seeking cooperation.",
      },
    ],
  },
  {
    id: "emotional-intelligence",
    title: "Emotional Intelligence",
    author: "Daniel Goleman",
    category: "Psychology",
    palette: "slate",
    overview:
      "Goleman reviews ideas about recognizing emotions, managing impulses, motivating oneself, empathizing and handling social relationships. He uses examples from work, education and family life to explore skills beyond those measured by conventional intelligence tests. The book popularizes an influential account of emotional intelligence.",
    mechanism:
      "The book discusses personal and social skills together. Recognizing frustration can help someone pause before acting. Empathy shifts attention to the other person's experience. Managing a relationship can involve applying both skills while making a request, offering feedback or addressing a misunderstanding.",
    example:
      "Consider a supervisor who interprets a quiet teammate as disengaged. They could first recognize their own frustration, then ask the teammate how the work is going and allow time for a reply. The silence might reflect uncertainty, concentration or something else. The example illustrates why understanding one's own reaction and checking the other person's experience are separate steps.",
    takeaway:
      "Name the emotion you are experiencing before deciding how to respond.",
    quizzes: [
      {
        prompt: "Which skills does Goleman include in emotional intelligence?",
        options: [
          "Public speaking, sales, negotiation and budgeting",
          "Recognizing emotions, managing impulses, self-motivation, empathy and social skills",
          "Planning, prioritizing, delegating and scheduling",
          "Memory, calculation, reading speed and vocabulary",
        ],
        correctIndex: 1,
        explanation: "The summary lists emotional awareness, impulse management, self-motivation, empathy and relationship skills.",
      },
      {
        prompt: "What can recognizing frustration help someone do?",
        options: [
          "Avoid understanding others",
          "Make an immediate accusation",
          "Ignore their own response",
          "Pause before acting",
        ],
        correctIndex: 3,
        explanation: "Recognizing an emotion can create a pause before a reaction.",
      },
      {
        prompt: "Why does empathy matter when addressing a misunderstanding?",
        options: [
          "It removes the need to communicate",
          "It replaces awareness of one's own feelings",
          "It shifts attention to the other person's experience",
          "It proves the other person is correct",
        ],
        correctIndex: 2,
        explanation: "Empathy helps someone consider another person's perspective.",
      },
      {
        prompt: "A supervisor feels frustrated by a quiet teammate. What is the first step in the example?",
        options: [
          "Recognize their own frustration before asking about the work",
          "Send a warning without discussion",
          "Ask another person to speak for the teammate",
          "Assume the teammate is disengaged",
        ],
        correctIndex: 0,
        explanation: "The example separates recognizing one's own reaction from checking the teammate's situation.",
      },
      {
        prompt: "Why should the supervisor allow time for a reply?",
        options: [
          "The teammate's feelings are not relevant",
          "The supervisor should avoid listening",
          "Silence could reflect several things, so the teammate's experience needs to be checked",
          "A quick answer is always inaccurate",
        ],
        correctIndex: 2,
        explanation: "The summary notes silence could mean uncertainty, concentration or something else.",
      },
      {
        prompt: "What is the key practical takeaway from Emotional Intelligence?",
        options: [
          "Avoid difficult conversations",
          "Assume others feel as you do",
          "Act on the first impulse",
          "Name your emotion before deciding how to respond",
        ],
        correctIndex: 3,
        explanation: "The summary recommends identifying one's own emotional state before choosing a response.",
      },
    ],
  },
  {
    id: "thinking-fast-and-slow",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    category: "Psychology",
    palette: "terracotta",
    overview:
      "Kahneman uses System 1 and System 2 as labels for fast, intuitive thought and slower, more deliberate judgment. He discusses shortcuts and errors such as anchoring, overconfidence and neglect of base rates. The book shows how the framing and order of information can shape choices.",
    mechanism:
      "The two systems are organizing labels for different styles of processing. Fast judgment can be useful in familiar settings, while a numerical estimate or surprising result may call for more deliberate checks. Base-rate neglect occurs when a vivid description draws attention away from how common an outcome is in the relevant group.",
    example:
      "Suppose a striking story describes a business that grew quickly after adopting a tool. A careful forecast would ask what happened across comparable businesses, including those with unremarkable results. The story may still provide clues about how growth occurred. Using both the case details and the wider pattern gives the estimate a stronger basis.",
    takeaway:
      "Check intuitive estimates against independent evidence before acting on them.",
    quizzes: [
      {
        prompt: "What do System 1 and System 2 label in Thinking, Fast and Slow?",
        options: [
          "Short-term and long-term goals",
          "Memory and imagination",
          "Positive and negative emotions",
          "Fast intuitive thought and slower deliberate judgment",
        ],
        correctIndex: 3,
        explanation: "Kahneman's two labels distinguish fast intuitive processing from slower, more deliberate reasoning.",
      },
      {
        prompt: "What is anchoring in the summary?",
        options: [
          "A planned break in work",
          "A way to improve base-rate calculations",
          "A method of emotional regulation",
          "A shortcut or bias that can influence judgment",
        ],
        correctIndex: 3,
        explanation: "Anchoring is listed as one of the judgment errors discussed in the book.",
      },
      {
        prompt: "What is base-rate neglect?",
        options: [
          "Relying on a numerical estimate",
          "Changing an estimate after reviewing evidence",
          "Letting a vivid description distract from how common an outcome is in the relevant group",
          "Using group data instead of any individual evidence",
        ],
        correctIndex: 2,
        explanation: "The summary defines it as overlooking how common an outcome is because a vivid case draws attention.",
      },
      {
        prompt: "A dramatic business success story appears in a pitch. What should a careful forecast also consider?",
        options: [
          "The founder's confidence",
          "The order in which products were presented",
          "What happened across comparable businesses, including ordinary outcomes",
          "Only the vivid example",
        ],
        correctIndex: 2,
        explanation: "The example recommends checking the wider pattern rather than relying on one memorable case.",
      },
      {
        prompt: "Why might slower, deliberate judgment be useful after a surprising estimate?",
        options: [
          "It can prompt independent checks of an intuitive reaction",
          "It always produces a correct answer",
          "It prevents people from using experience",
          "It removes the need for evidence",
        ],
        correctIndex: 0,
        explanation: "The summary recommends checking intuitive estimates against independent evidence.",
      },
      {
        prompt: "What does the key takeaway advise?",
        options: [
          "Trust the first impression in every situation",
          "Avoid numerical reasoning",
          "Compare intuitive estimates with independent evidence before acting",
          "Ignore base rates when a story is vivid",
        ],
        correctIndex: 2,
        explanation: "The summary's takeaway is to verify intuition with outside evidence.",
      },
    ],
  },
  {
    id: "influence-the-psychology-of-persuasion",
    title: "Influence: The Psychology of Persuasion",
    author: "Robert B. Cialdini",
    category: "Psychology",
    palette: "indigo",
    overview:
      "Cialdini describes recurring cues that can prompt agreement, including reciprocity, social proof, authority and scarcity. He explains why these shortcuts can be useful and how they can be exploited. The book encourages checking whether a persuasive cue actually provides relevant information for a decision.",
    mechanism:
      "Reciprocity makes a received favor feel like a reason to return one. Authority cues encourage people to defer to apparent expertise. Scarcity can raise perceived value when access appears limited. The edition a reader uses may affect the full list of principles, but these examples show how different signals can move a decision.",
    example:
      "A customer seeing a countdown alongside an expert endorsement can evaluate each cue separately. The countdown says something about the stated offer window, while the endorsement is relevant only if the source knows the subject and the claims are supported. Cialdini's framework helps identify the pressure and ask what information it provides.",
    takeaway:
      "Identify the cue that is moving you toward agreement and assess it on its merits.",
    quizzes: [
      {
        prompt: "Which recurring cues does Cialdini discuss as influencing agreement?",
        options: [
          "Reciprocity, social proof, authority and scarcity",
          "Observation, feeling, need and request",
          "Movement, reflection, growth and rest",
          "Interest, practice, purpose and hope",
        ],
        correctIndex: 0,
        explanation: "The summary names reciprocity, social proof, authority and scarcity as examples of persuasion cues.",
      },
      {
        prompt: "What does reciprocity make a person feel?",
        options: [
          "A limited offer must be false",
          "A received favor may be a reason to return one",
          "An expert should always be ignored",
          "A popular choice is always correct",
        ],
        correctIndex: 1,
        explanation: "Reciprocity can create a sense of obligation to return a favor.",
      },
      {
        prompt: "What should someone ask when a persuasive cue is present?",
        options: [
          "Whether it can be ignored without review",
          "Whether the cue feels urgent",
          "Whether other people agreed already",
          "Whether the cue provides relevant information for the decision",
        ],
        correctIndex: 3,
        explanation: "The summary encourages assessing whether a persuasion cue is actually relevant evidence.",
      },
      {
        prompt: "A countdown and expert endorsement appear beside a product. How should the buyer assess them?",
        options: [
          "Treat both as proof that the product is best",
          "Ignore the claims and buy immediately",
          "Assume the endorsement cancels the deadline",
          "Evaluate the offer window and the expert's relevant knowledge separately",
        ],
        correctIndex: 3,
        explanation: "The example says each cue should be evaluated for the information it provides.",
      },
      {
        prompt: "What does an authority cue tend to encourage?",
        options: [
          "Fear of missing a limited offer",
          "Reciprocation of a favor",
          "Deference to apparent expertise",
          "Agreement because of popularity",
        ],
        correctIndex: 2,
        explanation: "Authority cues can prompt people to defer to someone presented as an expert.",
      },
      {
        prompt: "What is the key takeaway from Influence?",
        options: [
          "Use scarcity to make decisions faster",
          "Agree whenever an expert speaks",
          "Reject every persuasive message",
          "Identify the cue moving you toward agreement and judge it on its merits",
        ],
        correctIndex: 3,
        explanation: "The summary's takeaway is to notice the cue and evaluate its relevance.",
      },
    ],
  },
  {
    id: "the-courage-to-be-disliked",
    title: "The Courage to Be Disliked",
    author: "Ichiro Kishimi and Fumitake Koga",
    category: "Psychology",
    palette: "amber",
    overview:
      "A philosopher and a young man discuss an interpretation of Alfred Adler's psychology. They examine approval-seeking, interpersonal conflict and separating one's responsibilities from other people's choices. The dialogue connects personal freedom with accepting responsibility for one's actions and contributing to others.",
    mechanism:
      "The dialogue uses the separation of tasks to distinguish what you can choose from what another person can decide. Approval-seeking can make someone's actions depend on predictions about reactions they cannot control. The philosopher also treats contribution and a sense of belonging as important themes in relationships.",
    example:
      "Someone giving a colleague honest feedback can choose a respectful tone, concrete evidence and an appropriate setting. The colleague can decide how to interpret or use it. This distinction still leaves room for care about the relationship. It defines responsibilities clearly enough for each person to make a choice and respond to the other.",
    takeaway:
      "Distinguish your responsibility for a choice from other people's responsibility for their reactions.",
    quizzes: [
      {
        prompt: "What is the separation of tasks used to distinguish?",
        options: [
          "Important tasks from urgent tasks",
          "Thoughts from emotions",
          "What you can choose from what another person can decide",
          "Work from leisure",
        ],
        correctIndex: 2,
        explanation: "The framework separates one's own choices from other people's decisions and reactions.",
      },
      {
        prompt: "Why can approval-seeking limit personal freedom in the summary?",
        options: [
          "It ensures that others will approve",
          "It makes every relationship conflict disappear",
          "It makes actions depend on reactions that cannot be controlled",
          "It helps people choose their own behavior",
        ],
        correctIndex: 2,
        explanation: "Approval-seeking can tie a person's behavior to other people's unpredictable judgments.",
      },
      {
        prompt: "What does the book say about responsibility in relationships?",
        options: [
          "Each person is responsible for their own choices and reactions",
          "One person is responsible for all outcomes",
          "Responsibilities should be avoided",
          "Care for relationships is unnecessary",
        ],
        correctIndex: 0,
        explanation: "The summary presents freedom as taking responsibility for one's actions while distinguishing others' choices.",
      },
      {
        prompt: "A person gives a colleague honest feedback. Which parts are within their responsibility?",
        options: [
          "The colleague's future decisions",
          "Whether the colleague accepts the feedback",
          "A respectful tone, concrete evidence and an appropriate setting",
          "How the colleague interprets every word",
        ],
        correctIndex: 2,
        explanation: "The example identifies delivery and evidence as the speaker's choices, while the response belongs to the colleague.",
      },
      {
        prompt: "How does the dialogue connect personal freedom with relationships?",
        options: [
          "Through controlling others' choices",
          "Through avoiding all conflict",
          "Through gaining approval from everyone",
          "Through responsibility and contribution to others",
        ],
        correctIndex: 3,
        explanation: "The summary includes contribution and belonging while emphasizing personal responsibility.",
      },
      {
        prompt: "What is the key takeaway of The Courage to Be Disliked?",
        options: [
          "Seek approval before acting",
          "Avoid honest feedback",
          "Try to control how everyone responds",
          "Know which choices are yours and which reactions belong to others",
        ],
        correctIndex: 3,
        explanation: "The takeaway is to distinguish responsibility for one's own choices from others' reactions.",
      },
    ],
  },
  {
    id: "nonviolent-communication",
    title: "Nonviolent Communication",
    author: "Marshall B. Rosenberg",
    category: "Psychology",
    palette: "emerald",
    overview:
      "Rosenberg outlines four parts of a communication practice: observations, feelings, needs and requests. The method helps people describe what occurred, identify what matters to them and ask for a specific action. Empathic listening applies the same attention to the experience of the other person.",
    mechanism:
      "An observation describes something that happened without adding an evaluation. A feeling tells the other person about your experience, a need explains what matters, and a request asks for an action they can consider. Listening follows the same pattern by checking what another person may be feeling or needing.",
    example:
      "For example, a teammate might say that two updates arrived after the agreed time, explain that the delays caused concern because people were planning around them, and ask for earlier messages when a delay looks likely. The sequence makes it easier to discuss the scheduling problem because the observable event, its effect and the possible next step are clear.",
    takeaway:
      "Describe the observation and make a concrete request that leaves room for a response.",
    quizzes: [
      {
        prompt: "What are the four parts of Rosenberg's communication practice?",
        options: [
          "Observations, feelings, needs and requests",
          "Cue, routine, reward and identity",
          "Perception, action, will and review",
          "Interest, practice, purpose and hope",
        ],
        correctIndex: 0,
        explanation: "The summary names observation, feeling, need and request as the four components.",
      },
      {
        prompt: "What should an observation describe?",
        options: [
          "What happened without adding an evaluation",
          "What must happen in the future",
          "How bad the other person is",
          "What the other person intended",
        ],
        correctIndex: 0,
        explanation: "An observation states the event without mixing in a judgment or interpretation.",
      },
      {
        prompt: "What does a request do in the four-part sequence?",
        options: [
          "Ask for a specific action the other person can consider",
          "Describe an emotion without context",
          "State a person's character",
          "Explain an unchangeable need",
        ],
        correctIndex: 0,
        explanation: "A request names an action that can be considered by the listener.",
      },
      {
        prompt: "A teammate reports two late updates, explains the concern and asks for earlier notice. What is this example showing?",
        options: [
          "A request without explaining what happened",
          "A guess about the teammate's motives",
          "An observation, its effect or need, and a concrete request",
          "A criticism followed by a threat",
        ],
        correctIndex: 2,
        explanation: "The example gives observable facts, explains why they matter and proposes a specific next action.",
      },
      {
        prompt: "What does empathic listening apply?",
        options: [
          "A way to win an argument",
          "A set of assumptions about intent",
          "A method for avoiding requests",
          "The same attention to the other person's experience and possible needs",
        ],
        correctIndex: 3,
        explanation: "Listening uses attention to understand what the other person may be feeling or needing.",
      },
      {
        prompt: "Why leave room for a response when making a request?",
        options: [
          "The other person can consider the action rather than being treated as controlled",
          "It ensures the person agrees",
          "It makes the observation less factual",
          "It prevents the request from being specific",
        ],
        correctIndex: 0,
        explanation: "A request invites a response; it is not presented as control or an imposed interpretation.",
      },
    ],
  },
  {
    id: "attached",
    title: "Attached",
    author: "Amir Levine and Rachel S. F. Heller",
    category: "Psychology",
    palette: "slate",
    overview:
      "The authors apply attachment theory to adult romantic relationships and discuss secure, anxious and avoidant patterns. They use relationship stories to describe how different needs for closeness and reassurance can interact. Their practical advice emphasizes communicating needs and noticing how a partner responds over time.",
    mechanism:
      "The authors describe anxious tendencies as involving a stronger need for reassurance, while avoidant tendencies can involve creating distance when closeness feels demanding. A secure pattern involves greater comfort with both intimacy and communication of needs. The framework describes recurring dynamics in the authors' account and helps explain why two partners may interpret the same behavior differently.",
    example:
      "One person may seek a quick reply when plans change while the other needs time to think. Naming both preferences creates a chance to agree on a check-in time. What matters for this example is the response to the discussion and the pattern that emerges over multiple interactions.",
    takeaway:
      "Express relationship needs clearly and pay attention to the response.",
    quizzes: [
      {
        prompt: "Which attachment patterns are discussed in Attached?",
        options: [
          "Secure, anxious and avoidant",
          "Parent, Adult and Child",
          "Fixed, growth and neutral",
          "Red, yellow and blue",
        ],
        correctIndex: 0,
        explanation: "The summary names secure, anxious and avoidant patterns in adult relationships.",
      },
      {
        prompt: "How are anxious tendencies described?",
        options: [
          "A preference for no communication",
          "Comfort with all forms of distance",
          "A refusal to express any needs",
          "A stronger need for reassurance",
        ],
        correctIndex: 3,
        explanation: "The summary associates anxious patterns with a stronger need for reassurance.",
      },
      {
        prompt: "What may characterize avoidant tendencies in the summary?",
        options: [
          "Seeking reassurance more often",
          "Creating distance when closeness feels demanding",
          "Avoiding all independent choices",
          "Being comfortable with every level of intimacy",
        ],
        correctIndex: 1,
        explanation: "Avoidant tendencies may involve distance when intimacy feels demanding.",
      },
      {
        prompt: "Two partners differ over how quickly to reply when plans change. What is a constructive step from the example?",
        options: [
          "Name the preferences and agree on a check-in time",
          "Stop discussing needs",
          "Treat one interaction as proof of a permanent pattern",
          "Assume one partner does not care",
        ],
        correctIndex: 0,
        explanation: "The example uses clear communication to find an agreed check-in time.",
      },
      {
        prompt: "Why does the summary say to notice responses over time?",
        options: [
          "Every conversation has the same meaning",
          "A repeated pattern is more informative than one isolated interaction",
          "Needs do not change",
          "One response always proves the attachment style",
        ],
        correctIndex: 1,
        explanation: "The summary advises attending to the pattern that emerges over multiple interactions.",
      },
      {
        prompt: "What is the practical takeaway from Attached?",
        options: [
          "Hide needs to avoid conflict",
          "Express relationship needs clearly and observe the response",
          "Assume one behavior reveals everything",
          "Require a partner to respond identically",
        ],
        correctIndex: 1,
        explanation: "The key takeaway is clear communication and attention to how the partner responds.",
      },
    ],
  },
  {
    id: "the-gifts-of-imperfection",
    title: "The Gifts of Imperfection",
    author: "Bren\u00e9 Brown",
    category: "Psychology",
    palette: "terracotta",
    overview:
      "Brown outlines practices for wholehearted living, including authenticity, self-compassion, gratitude, rest and creativity. She discusses how shame, comparison and perfectionism can interfere with those practices. Her guideposts offer ways to reflect on the gap between personal values and the image someone feels expected to maintain.",
    mechanism:
      "Brown's guideposts describe practices people can cultivate and pressures they can let go of. Comparison can turn another person's success into a verdict about your own progress. Perfectionism can make acceptance feel conditional on performance. Authenticity and self-compassion create room to acknowledge what is actually happening and choose what to do next.",
    example:
      "A reader who gives a disappointing presentation can name what went poorly, ask for feedback on a specific section and keep one success in view. Allowing time to rest before the next practice session also fits Brown's attention to rest and play. The practices are visible in ordinary decisions as much as in major changes.",
    takeaway:
      "Respond to an ordinary mistake with the care you would offer a friend.",
    quizzes: [
      {
        prompt: "Which practices does Brown connect with wholehearted living?",
        options: [
          "Competition, persuasion, influence and status",
          "Planning, prioritizing, delegation and reporting",
          "Authenticity, self-compassion, gratitude, rest and creativity",
          "Scarcity, authority, reciprocity and popularity",
        ],
        correctIndex: 2,
        explanation: "The summary lists authenticity, self-compassion, gratitude, rest and creativity.",
      },
      {
        prompt: "How can comparison affect a person's view of progress?",
        options: [
          "It removes pressure to perform",
          "It makes goals easier to evaluate objectively",
          "It always improves self-compassion",
          "It can make another person's success feel like a verdict on one's own progress",
        ],
        correctIndex: 3,
        explanation: "The summary warns that comparison can distort how someone evaluates their own path.",
      },
      {
        prompt: "What can perfectionism make a person believe?",
        options: [
          "Mistakes are useful by themselves",
          "Other people's success is irrelevant",
          "Rest is always unnecessary",
          "Acceptance depends on performance",
        ],
        correctIndex: 3,
        explanation: "Perfectionism can make acceptance feel conditional on performance.",
      },
      {
        prompt: "After a disappointing presentation, what response follows the book's example?",
        options: [
          "Avoid reviewing the event",
          "Name what went wrong, ask for feedback and keep one success in view",
          "Compare it with the best presentation in the group",
          "Decide that the whole presentation was worthless",
        ],
        correctIndex: 1,
        explanation: "The example combines honest reflection, specific feedback and recognition of what went well.",
      },
      {
        prompt: "Why does the example include rest before the next practice session?",
        options: [
          "Rest is one of the practices Brown includes in wholehearted living",
          "Rest is presented as a reward for flawless work",
          "Rest replaces feedback",
          "Rest guarantees a perfect next performance",
        ],
        correctIndex: 0,
        explanation: "Rest is included among Brown's guideposts alongside creativity and self-compassion.",
      },
      {
        prompt: "What is the key takeaway from The Gifts of Imperfection?",
        options: [
          "Treat an ordinary mistake with the care you would offer a friend",
          "Hide disappointing results",
          "Use mistakes as proof of personal failure",
          "Demand perfection before accepting yourself",
        ],
        correctIndex: 0,
        explanation: "The summary's takeaway is self-compassion in response to everyday mistakes.",
      },
    ],
  },
  {
    id: "daring-greatly",
    title: "Daring Greatly",
    author: "Bren\u00e9 Brown",
    category: "Psychology",
    palette: "indigo",
    overview:
      "Brown describes vulnerability as showing up when there is uncertainty, risk or emotional exposure. She discusses how shame and fear of judgment can limit connection, creativity and leadership. Examples explore how trust and appropriate boundaries create room for honest participation.",
    mechanism:
      "Vulnerability involves exposure to an uncertain response. This can appear when someone asks for help, shares creative work or admits a mistake. Brown discusses how shame can make people hide these experiences and how empathy can help a person stay connected while working through them. She treats trust and boundaries as important to deciding what to share.",
    example:
      "A team leader who is unsure about a rollout can tell the people working on it which assumption is uncertain and invite their observations. Sharing the issue with the people able to act makes the disclosure useful. The group can examine the problem together instead of treating the leader's uncertainty as a private failure.",
    takeaway:
      "Take an honest interpersonal risk when the purpose and level of trust justify it.",
    quizzes: [
      {
        prompt: "How does Brown define vulnerability in Daring Greatly?",
        options: [
          "Sharing every detail with everyone",
          "Avoiding emotional risk at all costs",
          "Acting without considering trust",
          "Showing up amid uncertainty, risk or emotional exposure",
        ],
        correctIndex: 3,
        explanation: "The summary describes vulnerability as showing up when there is uncertainty, risk or exposure.",
      },
      {
        prompt: "What can shame and fear of judgment do?",
        options: [
          "Make every disclosure useful",
          "Limit connection, creativity and leadership",
          "Remove uncertainty from a decision",
          "Guarantee trust",
        ],
        correctIndex: 1,
        explanation: "The summary says shame and fear can keep people from participating openly.",
      },
      {
        prompt: "Why do trust and boundaries matter when deciding what to share?",
        options: [
          "They make every disclosure safe",
          "They help determine when honest participation is appropriate",
          "They replace the need for empathy",
          "They require people to share everything",
        ],
        correctIndex: 1,
        explanation: "The summary treats trust and appropriate boundaries as conditions that guide sharing.",
      },
      {
        prompt: "A leader is uncertain about a rollout assumption. What makes disclosure useful in the example?",
        options: [
          "Waiting until the rollout fails",
          "Keeping it private to avoid judgment",
          "Presenting uncertainty as certainty",
          "Sharing it with the people able to examine and act on it",
        ],
        correctIndex: 3,
        explanation: "The leader invites observations from people who can help assess the assumption.",
      },
      {
        prompt: "How can empathy support vulnerability?",
        options: [
          "It removes the need for boundaries",
          "It can help someone stay connected while working through an exposed moment",
          "It guarantees that others will approve",
          "It prevents all disagreement",
        ],
        correctIndex: 1,
        explanation: "The summary links empathy with staying connected through experiences that feel exposed.",
      },
      {
        prompt: "What is the key takeaway from Daring Greatly?",
        options: [
          "Avoid admitting uncertainty",
          "Treat fear as proof that sharing is wrong",
          "Disclose everything regardless of context",
          "Take an honest interpersonal risk when purpose and trust support it",
        ],
        correctIndex: 3,
        explanation: "The summary's takeaway makes vulnerability purposeful and attentive to trust.",
      },
    ],
  },
  {
    id: "games-people-play",
    title: "Games People Play",
    author: "Eric Berne",
    category: "Psychology",
    palette: "amber",
    overview:
      "Berne applies transactional analysis to recurring social exchanges. In his framework, a game is a sequence in which the surface conversation and underlying dynamics differ and lead to a predictable payoff. His Parent, Adult and Child ego-state labels are part of the theoretical vocabulary he uses to interpret interactions.",
    mechanism:
      "Berne's Parent, Adult and Child are ego-state labels for recurring patterns of thought, feeling and behavior in his model. He distinguishes the explicit social message from an underlying psychological exchange. A conversation may appear to be about advice while repeatedly ending in a result the participants have learned to expect.",
    example:
      "In a pattern like 'Why Don't You\u2014Yes But,' someone presents a problem, others offer suggestions and each suggestion meets a reason it will fail. The final exchange can leave the group feeling that nothing will work. Tracking the repeated sequence helps explain why supplying another suggestion may keep the interaction going.",
    takeaway:
      "When a conversation repeatedly ends the same way, look for the recurring sequence and payoff. Book reference",
    quizzes: [
      {
        prompt: "In Berne's framework, what is a \u201cgame\u201d in social interaction?",
        options: [
          "Any enjoyable conversation",
          "A formal competition",
          "A disagreement with no pattern",
          "A sequence where surface conversation and underlying dynamics differ and lead to a predictable payoff",
        ],
        correctIndex: 3,
        explanation: "The summary describes a game as a repeated sequence with a hidden dynamic and expected payoff.",
      },
      {
        prompt: "What do Parent, Adult and Child refer to in Games People Play?",
        options: [
          "Three stages of a work project",
          "Ego-state labels in Berne's transactional analysis",
          "Three kinds of rewards",
          "Three communication channels",
        ],
        correctIndex: 1,
        explanation: "They are theoretical labels used to interpret recurring thoughts, feelings and behaviors.",
      },
      {
        prompt: "What does Berne compare in a recurring exchange?",
        options: [
          "Advice and feedback",
          "The explicit social message and the underlying psychological exchange",
          "The words spoken and the written record only",
          "The first conversation and the last conversation",
        ],
        correctIndex: 1,
        explanation: "The summary distinguishes the surface content from the less explicit dynamic.",
      },
      {
        prompt: "In \u201cWhy Don't You\u2014Yes But,\u201d what happens to suggestions?",
        options: [
          "Suggestions are never offered",
          "The person gives no problem to solve",
          "Each suggestion receives a reason it will fail",
          "The first suggestion is accepted immediately",
        ],
        correctIndex: 2,
        explanation: "The pattern described consists of suggestions followed by reasons they cannot work.",
      },
      {
        prompt: "Why might simply giving another suggestion keep that pattern going?",
        options: [
          "It makes the conversation more direct",
          "It repeats the expected sequence without changing its payoff",
          "It solves the underlying issue immediately",
          "It removes all hidden dynamics",
        ],
        correctIndex: 1,
        explanation: "Recognizing the pattern helps explain why additional suggestions may reproduce it.",
      },
      {
        prompt: "What should someone do when a conversation repeatedly ends the same way?",
        options: [
          "Assume the last suggestion was not detailed enough",
          "Look for the recurring sequence and payoff",
          "Change the topic without reflection",
          "Avoid noticing how the exchange unfolds",
        ],
        correctIndex: 1,
        explanation: "The key takeaway is to examine the repeated sequence and its predictable result.",
      },
    ],
  },
  {
    id: "crucial-conversations",
    title: "Crucial Conversations",
    author: "Kerry Patterson, Joseph Grenny, Ron McMillan and Al Switzler (first edition)",
    category: "Psychology",
    palette: "emerald",
    overview:
      "The authors examine difficult discussions where stakes are high, views differ and emotions run strongly. They recommend noticing when dialogue becomes unsafe, establishing a shared purpose and separating observations from interpretations. The goal is to make it possible for people to share information while working toward a decision.",
    mechanism:
      "The authors recommend noticing the moment a discussion shifts into silence or aggression. A useful intervention may be to show respect and clarify the outcome both people want. They also ask readers to separate facts from the story they are telling themselves about the facts, then invite the other person's account.",
    example:
      "For example, a teammate who has missed two reviews can be told which reviews were missed and what consequence followed. The person raising it can explain their interpretation as a possibility and ask what got in the way. This gives the participants enough information to consider a scheduling problem without committing to an untested explanation about intent.",
    takeaway:
      "Restore a sense of shared purpose when tension is shutting down the conversation. Book reference",
    quizzes: [
      {
        prompt: "What makes a conversation \u201ccrucial\u201d in the summary?",
        options: [
          "A routine written update",
          "High stakes, differing views and strong emotions",
          "An easy decision with no disagreement",
          "A short duration and familiar topic",
        ],
        correctIndex: 1,
        explanation: "The summary identifies high stakes, differing opinions and intense emotions.",
      },
      {
        prompt: "What can signal that dialogue is becoming unsafe?",
        options: [
          "The conversation shifts into silence or aggression",
          "Observations are separated from interpretations",
          "Both people are asking questions",
          "A shared purpose is stated",
        ],
        correctIndex: 0,
        explanation: "The summary specifically mentions silence or aggression as signs that dialogue has shifted.",
      },
      {
        prompt: "What can help restore productive dialogue?",
        options: [
          "Avoid asking for the other person's view",
          "Treat interpretations as facts",
          "Raise the stakes further",
          "Show respect and clarify the outcome both people want",
        ],
        correctIndex: 3,
        explanation: "The authors recommend respect and a shared purpose when conversation becomes unsafe.",
      },
      {
        prompt: "A colleague missed two reviews. What should the person raising the issue say first?",
        options: [
          "Which reviews were missed and what consequence followed",
          "That the colleague does not care about the team",
          "Nothing until the next deadline is missed",
          "That the colleague is always unreliable",
        ],
        correctIndex: 0,
        explanation: "The example starts with observable facts and their consequences, not an untested motive.",
      },
      {
        prompt: "Why ask what got in the way?",
        options: [
          "It avoids discussing evidence",
          "It proves the missed reviews were intentional",
          "It shifts responsibility to another person",
          "It invites the other person's account before settling on an explanation",
        ],
        correctIndex: 3,
        explanation: "Inviting their account helps distinguish facts from a story about intent.",
      },
      {
        prompt: "What is the key takeaway from Crucial Conversations?",
        options: [
          "Re-establish a shared purpose when tension is shutting conversation down",
          "Treat silence as agreement",
          "Win the disagreement before listening",
          "Avoid stating observable facts",
        ],
        correctIndex: 0,
        explanation: "The summary's takeaway is to restore a common purpose so dialogue can continue.",
      },
    ],
  },
  {
    id: "the-definitive-book-of-body-language",
    title: "The Definitive Book of Body Language",
    author: "Allan Pease and Barbara Pease",
    category: "Psychology",
    palette: "slate",
    overview:
      "The authors describe how posture, facial expressions, gestures and distance can affect interpersonal impressions. They encourage looking at groups of signals and the situation around them. The book presents interpretations of nonverbal behavior that can be examined against context and conversation.",
    mechanism:
      "The authors recommend interpreting gesture clusters and looking for consistency between what people say and how they behave. A gesture can have several possible causes depending on the physical environment, a person's normal behavior and the topic under discussion. Repeated observations and a follow-up question can clarify what a first impression leaves uncertain.",
    example:
      "For instance, if an attendee leans back and grows quiet during a proposal, consider when the change occurred and whether others are reacting similarly. Then ask whether any part needs clarification. The response supplies information the posture alone could not provide and makes the observation useful in the conversation.",
    takeaway:
      "Interpret a gesture in context and check your impression through conversation. Book reference",
    quizzes: [
      {
        prompt: "What kinds of signals does The Definitive Book of Body Language discuss?",
        options: [
          "Written messages, deadlines and budgets",
          "Voice volume only",
          "Posture, facial expressions, gestures and distance",
          "Eye color and clothing brands",
        ],
        correctIndex: 2,
        explanation: "The summary lists posture, facial expression, gesture and distance as nonverbal signals.",
      },
      {
        prompt: "Why should a gesture be interpreted in context?",
        options: [
          "A gesture always reveals intent",
          "Every gesture has one universal meaning",
          "Context makes gestures irrelevant",
          "The same signal can have several causes depending on setting and person",
        ],
        correctIndex: 3,
        explanation: "The summary cautions that environment, normal behavior and topic can change what a gesture means.",
      },
      {
        prompt: "An attendee leans back and grows quiet. What is a useful next step?",
        options: [
          "End the meeting immediately",
          "Assume the attendee rejects the proposal",
          "Ignore the change and continue without checking",
          "Notice when the change occurred and ask whether clarification is needed",
        ],
        correctIndex: 3,
        explanation: "The example recommends context and a follow-up question rather than relying on posture alone.",
      },
      {
        prompt: "What does looking at gesture clusters help with?",
        options: [
          "Seeing whether several signals and spoken words fit together",
          "Replacing observation with a fixed label",
          "Proving a person's motive from one movement",
          "Avoiding conversation",
        ],
        correctIndex: 0,
        explanation: "The authors recommend considering groups of signals and consistency with speech.",
      },
      {
        prompt: "What can a follow-up question provide that posture alone cannot?",
        options: [
          "Information about the person's actual view or needs",
          "A reason to ignore the conversation",
          "A guarantee about future behavior",
          "A diagnosis of their personality",
        ],
        correctIndex: 0,
        explanation: "Asking the person can clarify what an initial nonverbal impression cannot establish.",
      },
      {
        prompt: "What is the key takeaway from the body-language summary?",
        options: [
          "Avoid asking people what they mean",
          "Use one signal to infer intent",
          "Treat each gesture as conclusive evidence",
          "Interpret behavior in context and check the impression through conversation",
        ],
        correctIndex: 3,
        explanation: "The takeaway is to consider context and verify an impression through discussion.",
      },
    ],
  },
  {
    id: "surrounded-by-idiots",
    title: "Surrounded by Idiots",
    author: "Thomas Erikson",
    category: "Psychology",
    palette: "terracotta",
    overview:
      "Erikson offers a four-color framework for thinking about communication and behavioral preferences. He illustrates how people may differ in pace, directness and attention to relationships or detail. Erikson uses the framework as shorthand for adapting communication.",
    mechanism:
      "Erikson uses red for a more direct, results-oriented style, yellow for an expressive style, green for a steadier style, and blue for an analytical, detail-oriented style. The labels summarize preferences in his model. Knowing what information a person requests is a sounder basis for adapting the next message than assuming a label explains all their behavior.",
    example:
      "A project update can begin with the decision and a short deadline, with a detailed basis available for the person who wants it. An individual may prefer different amounts of detail when reviewing an estimate than when discussing a routine reminder. The communication task is to observe what helps understanding in the current situation.",
    takeaway:
      "Adjust the amount of detail and pace of a message in response to what the listener asks for. Book reference",
    quizzes: [
      {
        prompt: "What does Erikson's four-color framework aim to help with?",
        options: [
          "Thinking about communication and behavioral preferences",
          "Measuring intelligence",
          "Predicting exact future behavior",
          "Diagnosing medical conditions",
        ],
        correctIndex: 0,
        explanation: "The summary presents the colors as shorthand for preferences that can guide communication.",
      },
      {
        prompt: "Which color is associated with a more direct, results-oriented style in the summary?",
        options: [
          "Green",
          "Blue",
          "Red",
          "Yellow",
        ],
        correctIndex: 2,
        explanation: "The summary maps red to a more direct and results-oriented preference.",
      },
      {
        prompt: "Which color is associated with an analytical, detail-oriented style?",
        options: [
          "Green",
          "Yellow",
          "Blue",
          "Red",
        ],
        correctIndex: 2,
        explanation: "The summary describes blue as analytical and detail-oriented.",
      },
      {
        prompt: "Why should the color labels not replace observing what information someone asks for?",
        options: [
          "People always act in one fixed way",
          "A label provides more information than a direct request",
          "The labels are shorthand and may not explain all behavior",
          "The framework requires no adaptation",
        ],
        correctIndex: 2,
        explanation: "The summary advises using observed needs in the current situation rather than assuming a label explains everything.",
      },
      {
        prompt: "A project update starts with the decision and deadline, while details are available if requested. What does this illustrate?",
        options: [
          "Avoiding the decision itself",
          "Adapting pace and detail to what helps the listener understand",
          "Assuming the listener's color determines every need",
          "Giving every listener the same level of information",
        ],
        correctIndex: 1,
        explanation: "The example adapts the amount of detail to the communication task and listener's request.",
      },
      {
        prompt: "What is the key takeaway from Surrounded by Idiots?",
        options: [
          "Assume directness means disinterest",
          "Assign a permanent color before speaking",
          "Use one style for every situation",
          "Adjust detail and pace in response to what the listener asks for",
        ],
        correctIndex: 3,
        explanation: "The summary's takeaway is to adapt communication to the listener's expressed needs.",
      },
    ],
  },
  {
    id: "maybe-you-should-talk-to-someone",
    title: "Maybe You Should Talk to Someone",
    author: "Lori Gottlieb",
    category: "Psychology",
    palette: "indigo",
    overview:
      "Gottlieb writes about working as a therapist while seeking therapy herself after a personal upheaval. The memoir moves between her sessions as a clinician and as a patient. Through these intertwined stories, she explores loss, avoidance, self-understanding and the difficulty of changing a familiar personal narrative.",
    mechanism:
      "Gottlieb moves between clinical stories and her own sessions with a therapist. She notices that clients may arrive with one explanation for their difficulty and slowly revise it as more of their lives comes into view. Her own experience lets the reader see how difficult it can be to recognize the same tendency in oneself.",
    example:
      "The memoir allows different people to respond differently to loss. It brings attention to the roles played by avoidance, close relationships and previously unexamined expectations. If a familiar account leaves you stuck, a useful reflection is to ask what it explains, what it overlooks and how a different perspective might change your next action.",
    takeaway:
      "Question the first explanation you give yourself when a pattern keeps recurring.",
    quizzes: [
      {
        prompt: "What two perspectives does Gottlieb's memoir move between?",
        options: [
          "A clinician and a business owner",
          "Her work as a therapist and her experience as a patient",
          "Two therapists debating clinical theory",
          "Her childhood and her work as a journalist",
        ],
        correctIndex: 1,
        explanation: "The memoir intertwines Gottlieb's clinician sessions with her own therapy experience.",
      },
      {
        prompt: "What might happen to a client's first explanation as more of their life is explored?",
        options: [
          "It may be revised",
          "It cannot change after therapy begins",
          "It is always confirmed",
          "It becomes irrelevant to the person",
        ],
        correctIndex: 0,
        explanation: "The summary says clients may revise their explanations as more context emerges.",
      },
      {
        prompt: "Why does Gottlieb's own therapy experience matter in the memoir?",
        options: [
          "It shows how difficult it can be to recognize patterns in oneself",
          "It provides a single explanation for every person's loss",
          "It removes the need for reflection",
          "It proves that clinicians cannot help others",
        ],
        correctIndex: 0,
        explanation: "The parallel perspective illustrates the difficulty of seeing one's own patterns clearly.",
      },
      {
        prompt: "A familiar personal story leaves someone stuck. What questions follow the summary's advice?",
        options: [
          "How can all relationships be avoided?",
          "How can the story be repeated more confidently?",
          "Who should be blamed for the story?",
          "What does the story explain, what does it overlook and how might another view change action?",
        ],
        correctIndex: 3,
        explanation: "The summary recommends examining what a personal narrative includes and leaves out.",
      },
      {
        prompt: "Which themes does the memoir explore through its intertwined stories?",
        options: [
          "Persuasion and body language only",
          "Habit tracking and productivity systems",
          "Loss, avoidance, self-understanding and changing familiar narratives",
          "Negotiation, finance and market risk",
        ],
        correctIndex: 2,
        explanation: "These themes are listed in the summary of Gottlieb's memoir.",
      },
      {
        prompt: "What is the key takeaway from Maybe You Should Talk to Someone?",
        options: [
          "Assume your first interpretation is complete",
          "Avoid seeking another perspective",
          "Question your first explanation when a pattern keeps recurring",
          "Treat every repeated problem as identical",
        ],
        correctIndex: 2,
        explanation: "The takeaway is to examine the first story one tells about a recurring difficulty.",
      },
    ],
  },
  {
    id: "the-laws-of-human-nature",
    title: "The Laws of Human Nature",
    author: "Robert Greene",
    category: "Psychology",
    palette: "amber",
    overview:
      "Greene uses biographies and historical stories to discuss motives, emotional reactions, group behavior and how people understand themselves. He encourages attention to repeated behavior and greater awareness of one's own emotional influence on judgment. The book combines historical interpretation with guidance on observing social behavior.",
    mechanism:
      "Greene asks readers to notice how feelings and interests can shape judgments before the evidence has been considered. He also looks at behavior under pressure, where repeated choices can reveal more about a person's priorities. The book uses historical examples as interpretations that readers can compare with their own observations.",
    example:
      "For example, if a colleague disagrees with a decision, your first response may be to treat it as personal. Examining the colleague's stated incentives and past behavior can suggest other explanations. Keeping track of your own immediate reaction makes it easier to distinguish a supported conclusion from an interpretation driven by irritation or anxiety.",
    takeaway:
      "Look for patterns over time before making a judgment about someone's motives.",
    quizzes: [
      {
        prompt: "What does Greene use in The Laws of Human Nature to discuss behavior?",
        options: [
          "Fictional dialogues between a student and teacher",
          "Biographies and historical stories",
          "Personal finance case studies",
          "Laboratory experiments only",
        ],
        correctIndex: 1,
        explanation: "The summary describes Greene's use of biographies and historical accounts.",
      },
      {
        prompt: "What should a person notice before judging motives?",
        options: [
          "Repeated behavior over time",
          "The person's preferred communication style",
          "One emotional reaction only",
          "A single rumor",
        ],
        correctIndex: 0,
        explanation: "The book's takeaway is to use patterns over time rather than a single impression.",
      },
      {
        prompt: "How can emotions influence judgment, according to the summary?",
        options: [
          "They always improve accuracy",
          "They prevent interests from affecting decisions",
          "They have no effect on interpretation",
          "They can shape conclusions before evidence is considered",
        ],
        correctIndex: 3,
        explanation: "The summary warns that emotional reactions can shape judgments before facts are assessed.",
      },
      {
        prompt: "A colleague disagrees with a decision. What can help avoid a personal interpretation?",
        options: [
          "Ignore the colleague's explanation",
          "Treat irritation as evidence of motive",
          "Consider stated incentives and past behavior, and notice your own immediate reaction",
          "Assume the disagreement is personal",
        ],
        correctIndex: 2,
        explanation: "The example uses alternative explanations and self-awareness to check a potentially emotional conclusion.",
      },
      {
        prompt: "Why compare historical examples with one's own observations?",
        options: [
          "To avoid reconsidering a judgment",
          "To replace direct observation entirely",
          "To prove every person behaves the same way",
          "To distinguish supported conclusions from interpretations",
        ],
        correctIndex: 3,
        explanation: "The summary presents historical stories as interpretations to compare with observed behavior.",
      },
      {
        prompt: "What is the key takeaway from The Laws of Human Nature?",
        options: [
          "Infer motives from one disagreement",
          "Assume that incentives are irrelevant",
          "Look for patterns over time before judging motives",
          "Trust your first emotional reaction",
        ],
        correctIndex: 2,
        explanation: "The summary emphasizes patterns over time when making judgments about motives.",
      },
    ],
  },
  {
    id: "rich-dad-poor-dad",
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki with Sharon L. Lechter",
    category: "Business",
    palette: "emerald",
    overview:
      "Kiyosaki contrasts two attitudes toward earning, spending and building wealth. His main teaching device is an informal cash-flow distinction between things that put money into one's pocket and those that take it out. The book encourages readers to learn how income-producing investments and business ownership work.",
    mechanism:
      "Kiyosaki uses two father figures to present different approaches to work, money and financial education. His discussion focuses on how income, maintenance, debt payments and other recurring costs affect cash flow after a purchase. He encourages readers to read basic financial statements and notice how spending decisions relate to the resources available for investing.",
    example:
      "For example, the value of a rental unit and its recurring cash flow answer different questions. To examine the cash-flow question, compare rent with the recurring expenses and financing costs. The example illustrates Kiyosaki's teaching device, which uses assets and liabilities as informal shorthand for the direction of money.",
    takeaway:
      "Track how a purchase affects future cash flow before deciding what it contributes.",
    quizzes: [
      {
        prompt: "How does Kiyosaki use the terms assets and liabilities in the summary?",
        options: [
          "As a comparison of job titles",
          "As labels for monthly income only",
          "As informal shorthand for whether money flows into or out of one's pocket",
          "As exact legal classifications in every country",
        ],
        correctIndex: 2,
        explanation: "The summary says the book uses an informal cash-flow distinction between money coming in and going out.",
      },
      {
        prompt: "What should someone examine before deciding what a purchase contributes?",
        options: [
          "Its price compared with last year's salary only",
          "Its appearance alone",
          "Its effect on future cash flow",
          "Whether someone else owns one",
        ],
        correctIndex: 2,
        explanation: "Kiyosaki's takeaway is to track the purchase's future cash-flow effect.",
      },
      {
        prompt: "How should a rental unit's cash flow be assessed in the example?",
        options: [
          "Count the rent without considering costs",
          "Compare rent with recurring expenses and financing costs",
          "Compare its sale price with another property only",
          "Ignore maintenance and debt payments",
        ],
        correctIndex: 1,
        explanation: "The example says to compare recurring income with expenses and financing costs.",
      },
      {
        prompt: "Why does the summary recommend learning to read basic financial statements?",
        options: [
          "To see how income and costs affect resources available for investing",
          "To replace all financial decisions with a formula",
          "To predict market prices exactly",
          "To avoid recording purchases",
        ],
        correctIndex: 0,
        explanation: "Financial statements help readers understand cash flow and investing capacity.",
      },
      {
        prompt: "What does the book contrast through two father figures?",
        options: [
          "Different approaches to work, money and financial education",
          "Two kinds of investment products",
          "Two methods of borrowing",
          "Two household budgets with identical assumptions",
        ],
        correctIndex: 0,
        explanation: "The narrative device presents contrasting attitudes toward earning, spending and wealth.",
      },
      {
        prompt: "What is the key practical lesson from Rich Dad Poor Dad?",
        options: [
          "Assume every property purchase creates income",
          "Focus only on current earnings",
          "Check how a purchase changes future cash flow before deciding its value",
          "Ignore recurring costs when investing",
        ],
        correctIndex: 2,
        explanation: "The summary's key takeaway emphasizes the cash-flow consequences of a purchase.",
      },
    ],
  },
  {
    id: "the-psychology-of-money",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Business",
    palette: "slate",
    overview:
      "Housel uses short essays to explore how experience, luck, risk and behavior influence financial choices. He emphasizes room for error, patience, time for compounding and knowing what counts as enough. His examples consider why a plan must work with someone's temperament and circumstances over time.",
    mechanism:
      "Housel argues that two people can respond differently to the same risk because they have lived through different events. His essays also distinguish getting wealthy from staying wealthy, which can require patience and a plan that works through setbacks. Room for error matters because the future does not follow a spreadsheet exactly.",
    example:
      "A household planning for a large future expense can consider a range of outcomes and decide how much flexibility it needs if income or costs change. The buffer may make an ambitious projection look less impressive, while helping the household maintain the plan over time. Housel treats endurance as one of the conditions for long-term compounding.",
    takeaway:
      "Build a margin for uncertainty into any long-term financial plan.",
    quizzes: [
      {
        prompt: "What factors does Housel say influence financial choices?",
        options: [
          "Experience, luck, risk and behavior",
          "Age, education and job title only",
          "Interest rates and income alone",
          "Market predictions and technology alone",
        ],
        correctIndex: 0,
        explanation: "The summary identifies personal experience, luck, risk and behavior as influences.",
      },
      {
        prompt: "What does \u201croom for error\u201d mean in the summary?",
        options: [
          "Building flexibility because the future may differ from a spreadsheet",
          "Avoiding all financial planning",
          "Using the largest possible projection",
          "Assuming every forecast will be wrong",
        ],
        correctIndex: 0,
        explanation: "Room for error is a buffer for uncertainty so a plan can survive changing conditions.",
      },
      {
        prompt: "Why might two people respond differently to the same risk?",
        options: [
          "They have lived through different experiences",
          "Financial plans cannot account for behavior",
          "One of them must be irrational",
          "Risk has the same meaning for everyone",
        ],
        correctIndex: 0,
        explanation: "Housel's essays explain that personal history shapes how people see risk.",
      },
      {
        prompt: "How does the summary distinguish getting wealthy from staying wealthy?",
        options: [
          "Getting wealthy requires patience, while staying wealthy requires luck only",
          "They are identical processes",
          "Staying wealthy may require patience and a plan that can endure setbacks",
          "Staying wealthy means avoiding all risk",
        ],
        correctIndex: 2,
        explanation: "The summary says maintaining wealth depends on patience and resilience through setbacks.",
      },
      {
        prompt: "A household plans for a major expense. What would a margin for uncertainty help it do?",
        options: [
          "Guarantee the exact final cost",
          "Eliminate the need for a savings plan",
          "Maximize projections without a buffer",
          "Remain flexible if income or costs change",
        ],
        correctIndex: 3,
        explanation: "A buffer can help the household maintain its plan under changing conditions.",
      },
      {
        prompt: "What is the key takeaway from The Psychology of Money?",
        options: [
          "Make plans that only work in ideal conditions",
          "Assume past returns will repeat exactly",
          "Build a margin for uncertainty into long-term plans",
          "Avoid patience when investing",
        ],
        correctIndex: 2,
        explanation: "The summary's takeaway is to leave room for uncertainty.",
      },
    ],
  },
  {
    id: "the-richest-man-in-babylon",
    title: "The Richest Man in Babylon",
    author: "George S. Clason",
    category: "Business",
    palette: "terracotta",
    overview:
      "Clason uses fictional parables set in ancient Babylon to teach saving, spending within one's means and seeking informed guidance before investing. The stories return to the idea of keeping a portion of earnings and avoiding commitments one does not understand. Their setting provides a narrative vehicle for modern personal-finance lessons.",
    mechanism:
      "In the parables, characters learn to set aside earnings and examine which expenses are necessary. They also hear advice about protecting what they have accumulated and getting guidance from people who understand the proposed use of the money. This matters because enthusiasm from a confident seller gives limited evidence about whether a plan is sound.",
    example:
      "A reader can apply the principle by deciding what to retain each pay period and listing the commitments that must fit inside the remainder. If approached about an unfamiliar business, seek relevant knowledge before deciding whether it fits. Both practices are ways to handle earnings deliberately before the pressure of a particular decision arises.",
    takeaway:
      "Set aside a portion of earnings before spending the rest.",
    quizzes: [
      {
        prompt: "How does Clason teach personal-finance lessons in The Richest Man in Babylon?",
        options: [
          "Through mathematical optimization only",
          "Through interviews with modern investors",
          "Through fictional parables set in ancient Babylon",
          "Through a memoir of one household",
        ],
        correctIndex: 2,
        explanation: "The book uses ancient Babylonian parables as a narrative vehicle for money lessons.",
      },
      {
        prompt: "What does the book recommend doing with a portion of earnings?",
        options: [
          "Set it aside before spending the rest",
          "Spend it on discretionary items first",
          "Borrow against it immediately",
          "Wait until the end of the year to decide",
        ],
        correctIndex: 0,
        explanation: "The summary emphasizes retaining a portion of earnings before other spending.",
      },
      {
        prompt: "Why seek informed guidance before an unfamiliar investment?",
        options: [
          "Guidance guarantees a profit",
          "All unfamiliar investments are fraudulent",
          "Confidence from a seller is weak evidence that the plan is sound",
          "It removes the need to understand the commitment",
        ],
        correctIndex: 2,
        explanation: "The summary encourages knowledgeable advice because a confident pitch alone does not establish quality.",
      },
      {
        prompt: "How can a person prepare for spending decisions in this approach?",
        options: [
          "Decide what to retain and list commitments that fit the remainder",
          "Make decisions only under pressure",
          "Spend first and save whatever is left",
          "Avoid reviewing expenses",
        ],
        correctIndex: 0,
        explanation: "Planning the retained share and remaining budget helps manage earnings deliberately.",
      },
      {
        prompt: "What should a reader do when approached about an unfamiliar business?",
        options: [
          "Invest if the seller sounds certain",
          "Use savings intended for necessities",
          "Avoid asking about the plan",
          "Seek relevant knowledge before deciding",
        ],
        correctIndex: 3,
        explanation: "The summary advises obtaining relevant knowledge before committing funds.",
      },
      {
        prompt: "What is the key takeaway from The Richest Man in Babylon?",
        options: [
          "Take every investment offer as presented",
          "Set aside a portion of earnings before spending the rest",
          "Spend according to current enthusiasm",
          "Wait for a large income before saving",
        ],
        correctIndex: 1,
        explanation: "The book's key takeaway is to retain part of earnings first.",
      },
    ],
  },
  {
    id: "the-millionaire-next-door",
    title: "The Millionaire Next Door",
    author: "Thomas J. Stanley and William D. Danko",
    category: "Business",
    palette: "indigo",
    overview:
      "The authors draw on research about affluent U.S. households to explore the difference between visible consumption and accumulated wealth. They describe patterns of saving, budgeting and living below one's means among the households they studied. Their examples invite readers to assess how income and spending affect wealth over time.",
    mechanism:
      "The authors distinguish the flow of annual income from the stock of wealth a household has accumulated. Some of their case households maintain modest spending even as earnings grow. The book discusses budgeting, allocation of time and resources, and avoiding pressure to display affluence. Its findings describe the households studied and are shaped by that U.S. context.",
    example:
      "Imagine two households with similar pay. Over time, one increases spending in step with its salary, while the other retains part of each increase. Their incomes may remain similar even as their financial positions diverge. Looking at both assets and debts makes the difference visible.",
    takeaway:
      "Track the wealth you retain over time to judge financial progress.",
    quizzes: [
      {
        prompt: "What distinction do Stanley and Danko draw?",
        options: [
          "Debt versus credit score",
          "Visible consumption versus accumulated wealth",
          "Saving versus investing returns only",
          "Income versus work hours only",
        ],
        correctIndex: 1,
        explanation: "The summary contrasts visible consumption with the wealth households accumulate.",
      },
      {
        prompt: "What can happen when spending rises along with income?",
        options: [
          "Visible consumption becomes an accurate wealth measure",
          "The household may retain less of each increase",
          "Wealth must rise at the same rate as income",
          "Debts automatically disappear",
        ],
        correctIndex: 1,
        explanation: "The example contrasts one household that increases spending with one that retains part of higher earnings.",
      },
      {
        prompt: "Why should income and wealth be treated as different measures?",
        options: [
          "Income is a flow; accumulated wealth is a stock built over time",
          "Wealth excludes debt and assets",
          "They describe the same annual number",
          "Income is always larger than wealth",
        ],
        correctIndex: 0,
        explanation: "The summary explicitly distinguishes annual income from accumulated wealth.",
      },
      {
        prompt: "What should be considered alongside assets to understand a household's position?",
        options: [
          "Visible purchases only",
          "Debts",
          "Social status",
          "Gross salary alone",
        ],
        correctIndex: 1,
        explanation: "The example says looking at assets and debts makes the financial difference visible.",
      },
      {
        prompt: "What is a limitation noted in the summary about the book's findings?",
        options: [
          "They are based solely on fictional characters",
          "They concern only low-income households",
          "They describe affluent U.S. households studied and reflect that context",
          "They apply equally to every household worldwide",
        ],
        correctIndex: 2,
        explanation: "The summary states the research is about the U.S. households studied and is context-specific.",
      },
      {
        prompt: "What is the key takeaway from The Millionaire Next Door?",
        options: [
          "Use salary alone as the measure",
          "Judge wealth by visible spending",
          "Spend each raise as it arrives",
          "Track retained wealth over time to judge progress",
        ],
        correctIndex: 3,
        explanation: "The summary emphasizes wealth retained over time as a measure of financial progress.",
      },
    ],
  },
  {
    id: "i-will-teach-you-to-be-rich",
    title: "I Will Teach You to Be Rich",
    author: "Ramit Sethi",
    category: "Business",
    palette: "amber",
    overview:
      "Sethi outlines a U.S.-focused system for handling accounts, bills, saving, investing and spending. He emphasizes automating recurring transfers and choosing a few categories worth spending on deliberately. His examples connect routine financial administration to a person's own definition of a rich life.",
    mechanism:
      "Sethi's conscious spending plan distinguishes essential costs, saving, investing and discretionary spending chosen for personal value. Automating known transfers frees attention for decisions that still require judgment. Readers are encouraged to pay attention to large recurring costs and practices rather than worrying continually about every small purchase.",
    example:
      "For example, someone whose bills and savings are predictable can schedule transfers around payday and earmark the remainder for chosen spending. If the system repeatedly falls short, check whether the amounts and the dates reflect reality. The structure is designed to support a person's priorities and can be adjusted when earnings or commitments change.",
    takeaway:
      "Automate intended transfers and make discretionary spending choices explicit.",
    quizzes: [
      {
        prompt: "Which areas does Sethi's system cover?",
        options: [
          "Debt repayment and no other areas",
          "Accounts, bills, saving, investing and spending",
          "Business ownership and tax law only",
          "Property buying and selling only",
        ],
        correctIndex: 1,
        explanation: "The summary lists these areas as parts of the system.",
      },
      {
        prompt: "What is the purpose of automating recurring transfers?",
        options: [
          "Avoid adjusting the plan when income changes",
          "Remove all financial decisions",
          "Reduce the need to remember routine financial tasks",
          "Ensure discretionary spending is unlimited",
        ],
        correctIndex: 2,
        explanation: "Automation handles known recurring actions so attention can go to decisions needing judgment.",
      },
      {
        prompt: "What does the conscious spending plan distinguish?",
        options: [
          "Income from debt",
          "Only needs from wants",
          "Essential costs, saving, investing and personally valued discretionary spending",
          "Fixed interest from variable interest",
        ],
        correctIndex: 2,
        explanation: "The summary describes these four categories as parts of the plan.",
      },
      {
        prompt: "A person's bills and savings are predictable. What action follows the example?",
        options: [
          "Avoid tracking recurring costs",
          "Spend first and save if anything remains",
          "Schedule transfers around payday and assign the remainder to chosen spending",
          "Delay all transfers until year-end",
        ],
        correctIndex: 2,
        explanation: "The example automates transfers and makes discretionary spending explicit.",
      },
      {
        prompt: "If an automated plan repeatedly falls short, what should the person check?",
        options: [
          "Whether automation should continue unchanged",
          "Whether the person's priorities are invalid",
          "Whether the amounts and dates reflect actual circumstances",
          "Whether all spending should be eliminated",
        ],
        correctIndex: 2,
        explanation: "The summary says to adjust the system when earnings or commitments change.",
      },
      {
        prompt: "What limitation should readers remember about this book's framework?",
        options: [
          "It applies only to investors with large portfolios",
          "It is designed for a U.S. financial context",
          "It is a universal account system with no local differences",
          "It excludes spending choices",
        ],
        correctIndex: 1,
        explanation: "The summary explicitly describes the system as U.S.-focused.",
      },
    ],
  },
  {
    id: "your-money-or-your-life",
    title: "Your Money or Your Life",
    author: "Vicki Robin and Joe Dominguez",
    category: "Business",
    palette: "emerald",
    overview:
      "The authors frame money as something people trade time and energy to obtain. They ask readers to calculate an effective hourly wage, track spending and consider whether each expense delivers value consistent with what matters to them. The method connects financial decisions to time, autonomy and satisfaction.",
    mechanism:
      "The method asks readers to consider the time and costs surrounding a job as well as the hours and wage stated on paper. Commuting, work-related expenses and other demands can alter the effective hourly wage. This gives the reader a way to translate a purchase into the amount of work involved and to ask whether it was worthwhile.",
    example:
      "For example, an item priced at three times your effective hourly wage represents roughly three hours of work. Knowing that may leave your decision unchanged, but it makes the trade-off clearer. Reviewing purchases in groups can also reveal where money routinely goes toward things that deliver little value for the time spent earning it.",
    takeaway:
      "Translate a purchase into the amount of working time needed to pay for it.",
    quizzes: [
      {
        prompt: "How do Robin and Dominguez frame money?",
        options: [
          "As a fixed monthly amount",
          "As a measure of social status",
          "As a resource separate from work",
          "As time and energy traded to obtain it",
        ],
        correctIndex: 3,
        explanation: "The summary connects money with the time and energy required to earn it.",
      },
      {
        prompt: "What does calculating an effective hourly wage help include?",
        options: [
          "The cost of every household purchase",
          "Investment returns and property values",
          "Only the wage on a payslip",
          "Work-related time and costs beyond the stated wage and hours",
        ],
        correctIndex: 3,
        explanation: "Commuting and other work demands can alter the effective hourly wage.",
      },
      {
        prompt: "An item costs three times someone's effective hourly wage. What does that represent in the example?",
        options: [
          "A guaranteed poor purchase",
          "Three days of unpaid leave",
          "Three months of income",
          "About three hours of work",
        ],
        correctIndex: 3,
        explanation: "The example translates the price into roughly three hours of labor.",
      },
      {
        prompt: "Why translate a purchase into working time?",
        options: [
          "To increase the stated hourly wage",
          "To make every purchase unacceptable",
          "To make the trade-off clearer and judge whether the value is worthwhile",
          "To avoid tracking spending",
        ],
        correctIndex: 2,
        explanation: "The method provides a way to assess the time exchanged for an expense.",
      },
      {
        prompt: "What might reviewing purchases in groups reveal?",
        options: [
          "The exact future price of goods",
          "Spending patterns that deliver little value for the time spent earning",
          "Which job someone should choose",
          "Which purchase will increase income next year",
        ],
        correctIndex: 1,
        explanation: "Grouped review can show where money routinely goes relative to the value received.",
      },
      {
        prompt: "What is the key takeaway from Your Money or Your Life?",
        options: [
          "Ignore expenses that are small",
          "Treat work time and spending as unrelated",
          "Evaluate purchases only by price tags",
          "Translate a purchase into the amount of work time needed to pay for it",
        ],
        correctIndex: 3,
        explanation: "The summary's key takeaway connects a purchase to working hours.",
      },
    ],
  },
  {
    id: "the-total-money-makeover",
    title: "The Total Money Makeover",
    author: "Dave Ramsey",
    category: "Business",
    palette: "slate",
    overview:
      "Ramsey presents a sequence for budgeting, building emergency reserves, paying down debt and pursuing longer-term goals. His debt snowball prioritizes the smallest remaining balance first while keeping up minimum payments elsewhere. The organizing idea is to gain momentum from completing steps in a consistent order.",
    mechanism:
      "Ramsey describes a starter emergency reserve before the debt snowball, then a larger reserve and longer-term goals in later steps. In the snowball, minimum payments continue across debts while extra money goes toward the smallest balance. Once that balance is cleared, its payment can be redirected toward the next debt.",
    example:
      "For example, a borrower with balances of 100, 400 and 900 units would start extra payments on the 100-unit balance. The book treats the first visible win as a reason to keep going. Its ordering criterion is easy to follow and differs from a method that sorts debts by interest rate, which answers a question about interest cost.",
    takeaway:
      "Understand the difference between ordering debts by balance and by interest rate.",
    quizzes: [
      {
        prompt: "How does Ramsey's debt snowball choose which balance to target first?",
        options: [
          "The debt with the largest minimum payment",
          "The highest interest rate",
          "The smallest remaining balance",
          "The oldest debt",
        ],
        correctIndex: 2,
        explanation: "The summary says extra payments go to the smallest balance while minimums continue elsewhere.",
      },
      {
        prompt: "What happens to minimum payments on other debts during the snowball?",
        options: [
          "They stop until the first balance is cleared",
          "They are paid only if extra money remains",
          "They continue while extra money targets the smallest balance",
          "They are doubled equally",
        ],
        correctIndex: 2,
        explanation: "The method maintains minimums across debts and focuses additional money on one balance.",
      },
      {
        prompt: "What does the sequence of financial steps begin with in the summary?",
        options: [
          "A starter emergency reserve",
          "A long-term investment account",
          "A mortgage payoff",
          "A larger reserve before budgeting",
        ],
        correctIndex: 0,
        explanation: "The summary says a starter emergency reserve precedes the debt snowball.",
      },
      {
        prompt: "A borrower has balances of 100, 400 and 900 units. Which balance receives extra payment first under the snowball?",
        options: [
          "All three equally",
          "900",
          "400",
          "100",
        ],
        correctIndex: 3,
        explanation: "The debt snowball orders balances from smallest to largest, so 100 is first.",
      },
      {
        prompt: "Why might the first cleared balance help a borrower continue?",
        options: [
          "It proves that all other debts are smaller",
          "It lowers every interest rate automatically",
          "It provides a visible win and momentum",
          "It means minimum payments can stop",
        ],
        correctIndex: 2,
        explanation: "The summary describes the first visible win as motivation to maintain the sequence.",
      },
      {
        prompt: "What distinction does the book's key takeaway ask readers to understand?",
        options: [
          "Investing versus budgeting",
          "Emergency savings versus income",
          "Ordering by balance versus ordering by interest rate",
          "Fixed costs versus discretionary spending",
        ],
        correctIndex: 2,
        explanation: "The summary explicitly distinguishes the snowball's balance order from interest-rate ordering.",
      },
    ],
  },
  {
    id: "the-simple-path-to-wealth",
    title: "The Simple Path to Wealth",
    author: "JL Collins",
    category: "Business",
    palette: "terracotta",
    overview:
      "Collins argues for a simple long-term investing approach centered on low-cost broad-market index funds, limiting debt and keeping expenses manageable. Originating in letters to his daughter, the book explains his reasoning for staying invested through volatility. Portfolio examples reflect the U.S. investing context.",
    mechanism:
      "Collins explains index investing by comparing exposure to a broad group of businesses with choosing a few individual winners. He argues that investors should pay attention to recurring costs because those costs affect what they retain over time. His account also distinguishes enduring temporary swings in market prices from needing to sell to meet an immediate expense.",
    example:
      "For instance, two funds might seek similar broad exposure but charge different ongoing fees. Comparing those fees and understanding the market each fund actually tracks is more informative than picking the fund with the best recent return. The book connects that simple selection process to the harder work of holding through volatility.",
    takeaway:
      "Understand what diversification and recurring costs do in a long-term investment approach.",
    quizzes: [
      {
        prompt: "What investment approach does Collins favor?",
        options: [
          "Holding only cash through volatility",
          "Low-cost broad-market index funds for long-term investing",
          "Borrowing to buy selected companies",
          "Frequent trading of individual stocks",
        ],
        correctIndex: 1,
        explanation: "The summary centers on low-cost, broad-market index investing over the long term.",
      },
      {
        prompt: "Why does the summary emphasize recurring investment costs?",
        options: [
          "They affect how much an investor retains over time",
          "They determine daily stock prices",
          "They guarantee an investment's return",
          "They matter only when markets fall",
        ],
        correctIndex: 0,
        explanation: "Ongoing fees reduce the amount retained and compounded over time.",
      },
      {
        prompt: "Why might broad exposure be preferred to selecting a few winners in the book's explanation?",
        options: [
          "It spreads exposure across a group of businesses",
          "It removes market volatility",
          "It guarantees no losses",
          "It allows investors to ignore fees",
        ],
        correctIndex: 0,
        explanation: "The summary contrasts broadmarket exposure with choosing a small number of individual winners.",
      },
      {
        prompt: "Two funds offer similar exposure but have different fees. What should an investor compare?",
        options: [
          "The number of advertisements",
          "The name of the fund",
          "Only the most recent return",
          "Ongoing fees and the market each fund tracks",
        ],
        correctIndex: 3,
        explanation: "The summary says fees and actual market exposure are more informative than recent performance alone.",
      },
      {
        prompt: "What distinction does Collins make about market volatility?",
        options: [
          "All price changes are permanent losses",
          "Temporary price swings differ from needing to sell for an immediate expense",
          "Investors should never hold through downturns",
          "Volatility can be eliminated by choosing a broad fund",
        ],
        correctIndex: 1,
        explanation: "The summary separates enduring market swings from a cash need that may force a sale.",
      },
      {
        prompt: "What is the key takeaway from The Simple Path to Wealth?",
        options: [
          "Change investments whenever prices move",
          "Pick the fund with the best recent return",
          "Understand diversification and recurring costs in a long-term plan",
          "Avoid learning what the fund tracks",
        ],
        correctIndex: 2,
        explanation: "The summary emphasizes the roles of diversification and costs in long-term investing.",
      },
    ],
  },
  {
    id: "the-intelligent-investor",
    title: "The Intelligent Investor",
    author: "Benjamin Graham",
    category: "Business",
    palette: "indigo",
    overview:
      "Graham explains why an investment decision should consider the relationship between market price and the underlying business's estimated value. He distinguishes approaches for defensive and enterprising investors and discusses behaving sensibly when prices fluctuate. His margin of safety leaves room for mistakes in judgment and adverse events.",
    mechanism:
      "Graham's Mr. Market example imagines a business partner offering a price each day. The offers can change as sentiment changes, leaving the investor free to assess when a price is attractive. Graham's distinction between defensive and enterprising styles also considers how much skill, time and effort a particular approach requires.",
    example:
      "A reader evaluating a company can first estimate value conservatively and test what happens if expectations are wrong. A lower price matters only in relation to the assumptions and business conditions used to value it. The margin of safety and Mr. Market examples connect uncertain analysis with discipline about when to act.",
    takeaway:
      "Consider the gap between price and a conservative estimate of value.",
    quizzes: [
      {
        prompt: "What relationship should an investor consider, according to Graham?",
        options: [
          "The investor's income compared with inflation only",
          "Market price compared with estimated underlying business value",
          "A share's price compared with its last daily price",
          "A company's brand compared with its age",
        ],
        correctIndex: 1,
        explanation: "Graham's central question is how price relates to the estimated value of the business.",
      },
      {
        prompt: "What does a margin of safety provide?",
        options: [
          "A fixed return regardless of price",
          "A guarantee against all losses",
          "A reason to ignore valuation",
          "Room for errors in judgment and adverse events",
        ],
        correctIndex: 3,
        explanation: "The summary describes a margin of safety as protection against mistakes and unfavorable outcomes.",
      },
      {
        prompt: "What is Mr. Market an example of?",
        options: [
          "A measure of investment fees",
          "A financial adviser with perfect information",
          "A company that never changes in value",
          "A business partner making changing daily price offers based on sentiment",
        ],
        correctIndex: 3,
        explanation: "Graham's metaphor shows market quotes changing with sentiment while the investor can assess them.",
      },
      {
        prompt: "What should a reader do when estimating a company's value?",
        options: [
          "Ignore the business conditions",
          "Assume the most optimistic outcome",
          "Use conservative assumptions and test what happens if they are wrong",
          "Use the current price as proof of value",
        ],
        correctIndex: 2,
        explanation: "The example recommends a conservative estimate and checking the downside of wrong assumptions.",
      },
      {
        prompt: "What makes a lower market price meaningful in Graham's framework?",
        options: [
          "A popular online recommendation",
          "The fact that it is lower than yesterday's price",
          "A guarantee that earnings will rise",
          "Its relationship to the valuation assumptions and business conditions",
        ],
        correctIndex: 3,
        explanation: "The summary says price matters only in relation to value estimates and underlying conditions.",
      },
      {
        prompt: "What is the key takeaway from The Intelligent Investor?",
        options: [
          "Compare price with a conservative estimate of value",
          "Avoid considering downside scenarios",
          "Treat market sentiment as business value",
          "Buy whenever prices fall",
        ],
        correctIndex: 0,
        explanation: "The summary's takeaway is to assess the gap between market price and conservative value.",
      },
    ],
  },
  {
    id: "the-almanack-of-naval-ravikant",
    title: "The Almanack of Naval Ravikant",
    author: "Eric Jorgenson",
    category: "Business",
    palette: "amber",
    overview:
      "Jorgenson assembles Naval Ravikant's ideas on wealth, judgment and happiness from interviews and other public material. Themes include developing specific knowledge, using leverage and building assets that can grow without one-to-one increases in labor. The second broad thread considers attention, desire and personal definitions of happiness.",
    mechanism:
      "Ravikant uses leverage to describe tools that extend the effect of sound judgment. Code or media can reach additional people without requiring the creator to repeat the same labor for each one. He connects this to specific knowledge and accountability, since a useful capability and ownership of decisions help determine what that leverage accomplishes.",
    example:
      "The happiness section changes the focus to noticing desires and where attention goes. A reader could compare the value expected from another achievement with the effect of changing how they spend an ordinary hour. The two themes invite reflection on what to build and which outcomes are worth wanting.",
    takeaway:
      "Identify a skill where your experience gives you an unusual contribution.",
    quizzes: [
      {
        prompt: "What does Ravikant mean by leverage in the summary?",
        options: [
          "Working more hours for each customer",
          "Borrowing money to increase spending",
          "Tools that extend the effect of sound judgment",
          "Avoiding accountability for decisions",
        ],
        correctIndex: 2,
        explanation: "The summary describes code or media as tools that extend the reach of one's work.",
      },
      {
        prompt: "How can code or media create leverage?",
        options: [
          "They prevent others from using a product",
          "They remove the need for useful skills",
          "They guarantee happiness",
          "They can reach more people without repeating the same labor for each person",
        ],
        correctIndex: 3,
        explanation: "The book's example explains that scalable tools can serve additional people without equivalent extra effort.",
      },
      {
        prompt: "What is specific knowledge connected with in the summary?",
        options: [
          "A guarantee of wealth regardless of choices",
          "A useful capability that helps determine what leverage can accomplish",
          "A habit of avoiding new information",
          "A replacement for accountability",
        ],
        correctIndex: 1,
        explanation: "The summary links specific knowledge with using leverage effectively.",
      },
      {
        prompt: "What does the happiness section invite readers to examine?",
        options: [
          "The number of hours they work",
          "Only their annual income",
          "Their desires and where their attention goes",
          "Whether their achievements are visible to others",
        ],
        correctIndex: 2,
        explanation: "The summary says this part of the book shifts attention to desire and attention.",
      },
      {
        prompt: "What question might a reader ask when comparing another achievement with an ordinary hour?",
        options: [
          "How can the achievement be made more visible?",
          "How can attention be eliminated?",
          "Which outcome is actually worth wanting?",
          "How can every desire be fulfilled at once?",
        ],
        correctIndex: 2,
        explanation: "The two themes invite reflection on what to build and which outcomes matter.",
      },
      {
        prompt: "What is the key takeaway from The Almanack of Naval Ravikant?",
        options: [
          "Seek a tool without considering what it does",
          "Identify a skill where your experience creates an unusual contribution",
          "Pursue every desire equally",
          "Measure success only by hours worked",
        ],
        correctIndex: 1,
        explanation: "The summary's key takeaway emphasizes identifying distinctive knowledge or contribution.",
      },
    ],
  },
  {
    id: "unshakeable",
    title: "Unshakeable",
    author: "Tony Robbins with Peter Mallouk",
    category: "Business",
    palette: "emerald",
    overview:
      "Robbins and Mallouk discuss investor behavior during downturns, focusing on fees, diversification and planning for market volatility. They present examples intended to help readers resist decisions driven by fear or excitement. The book encourages understanding the financial arrangement and developing a plan before conditions become stressful.",
    mechanism:
      "The authors encourage readers to examine total recurring costs and potential conflicts in the financial arrangements they use. They also discuss how headlines and sudden losses can push people toward decisions they would reject in calmer conditions. Diversification and a written plan provide two distinct forms of preparation.",
    example:
      "For example, a portfolio fee that seems small in one year can affect what remains available to grow across many years. A plan for volatility can help the investor avoid abrupt changes when a temporary decline feels alarming. Understanding both issues gives the reader questions to ask about the structure of investments and their own response to changing prices.",
    takeaway:
      "Decide how you will respond to foreseeable volatility before it arrives.",
    quizzes: [
      {
        prompt: "What topics do Robbins and Mallouk emphasize for investing during downturns?",
        options: [
          "Credit card spending and debt snowballs",
          "Fees, diversification and planning for volatility",
          "Real estate ownership and tax filing",
          "Short-term trading and market timing",
        ],
        correctIndex: 1,
        explanation: "The summary names fees, diversification and preparation for volatility.",
      },
      {
        prompt: "Why should an investor examine recurring costs?",
        options: [
          "They affect what remains available to grow over time",
          "They eliminate risk",
          "They show whether headlines are accurate",
          "They predict the next market decline",
        ],
        correctIndex: 0,
        explanation: "The summary explains that even small recurring fees can affect long-term balances.",
      },
      {
        prompt: "What can headlines and sudden losses encourage?",
        options: [
          "A reliable forecast of the future",
          "More accurate diversification automatically",
          "Decisions driven by fear or excitement",
          "A written financial plan",
        ],
        correctIndex: 2,
        explanation: "The book discusses how headlines and losses can prompt emotional decisions.",
      },
      {
        prompt: "How can a written plan help during volatility?",
        options: [
          "It guarantees that markets will rise",
          "It provides a prepared response before emotions become intense",
          "It prevents all losses",
          "It removes the need to understand investments",
        ],
        correctIndex: 1,
        explanation: "Planning in advance can help avoid abrupt choices during alarming market movements.",
      },
      {
        prompt: "What two distinct types of preparation does the summary mention?",
        options: [
          "Diversification and a written plan",
          "Market timing and leverage",
          "A cash reserve and a debt snowball",
          "A budget and an automatic transfer",
        ],
        correctIndex: 0,
        explanation: "The summary presents diversification and planning as separate forms of preparation.",
      },
      {
        prompt: "What is the key takeaway from Unshakeable?",
        options: [
          "Decide how to respond to foreseeable volatility before it arrives",
          "Wait for a downturn before making a plan",
          "Ignore the effect of fees",
          "Change investments whenever headlines are alarming",
        ],
        correctIndex: 0,
        explanation: "The summary advises deciding on a response before stressful market conditions occur.",
      },
    ],
  },
  {
    id: "the-automatic-millionaire",
    title: "The Automatic Millionaire",
    author: "David Bach",
    category: "Business",
    palette: "slate",
    overview:
      "Bach describes systems that move money into saving and other planned commitments automatically. He uses household examples to explain how repeated small amounts can matter over time and discusses noticing routine spending. The recurring theme is designing a system that relies less on remembering a monthly task.",
    mechanism:
      "Bach emphasizes paying yourself first by making saving an automatic movement tied to earnings. He also uses small habitual expenses to show how ordinary choices can be hard to see until they are tallied. The design question is how to align both recurring transfers and day-to-day spending with the outcomes a person values.",
    example:
      "Someone could record repetitive expenses for a week, decide which ones they would willingly reduce, then set a recurring transfer that matches what they can sustain. Reviewing the amounts after a change in income can keep the system realistic. The book's focus is a plan that works on routine days without relying on repeated decisions.",
    takeaway:
      "Schedule a recurring transfer to support a defined goal.",
    quizzes: [
      {
        prompt: "What does Bach mean by \u201cpay yourself first\u201d in the summary?",
        options: [
          "Automatically move money into savings when earnings arrive",
          "Borrow to fund planned commitments",
          "Spend on wants before saving",
          "Wait to see what is left at month-end",
        ],
        correctIndex: 0,
        explanation: "Bach's system makes saving an automatic transfer tied to earnings.",
      },
      {
        prompt: "Why can small routine expenses be difficult to notice?",
        options: [
          "They occur only once",
          "They may not stand out until they are tallied",
          "They are always too small to matter",
          "They are already included in savings",
        ],
        correctIndex: 1,
        explanation: "The summary says ordinary spending patterns can be hard to see without totaling them.",
      },
      {
        prompt: "What is a useful first step before reducing habitual spending?",
        options: [
          "Record repetitive expenses and decide which ones to reduce willingly",
          "Increase the automatic transfer regardless of income",
          "Avoid reviewing daily choices",
          "Cancel all discretionary spending immediately",
        ],
        correctIndex: 0,
        explanation: "The example begins by tracking recurring expenses, then choosing reductions that are sustainable.",
      },
      {
        prompt: "Why review automatic transfers after income changes?",
        options: [
          "To keep the system realistic and sustainable",
          "To increase expenses automatically",
          "To make the transfer permanently fixed",
          "To eliminate the savings goal",
        ],
        correctIndex: 0,
        explanation: "The summary recommends adjusting amounts when income or circumstances change.",
      },
      {
        prompt: "What problem does automation solve in Bach's approach?",
        options: [
          "The possibility that income changes",
          "The need to choose a financial goal",
          "The need to notice recurring expenses",
          "Reliance on remembering a monthly saving action",
        ],
        correctIndex: 3,
        explanation: "A recurring transfer supports the goal without repeated monthly decisions.",
      },
      {
        prompt: "What is the key takeaway from The Automatic Millionaire?",
        options: [
          "Schedule a recurring transfer for a defined goal",
          "Make every transfer manually each month",
          "Ignore spending patterns",
          "Save only when a large amount remains",
        ],
        correctIndex: 0,
        explanation: "The summary emphasizes an automatic recurring transfer tied to a goal.",
      },
    ],
  },
  {
    id: "the-barefoot-investor",
    title: "The Barefoot Investor",
    author: "Scott Pape",
    category: "Business",
    palette: "terracotta",
    overview:
      "Pape presents an Australian personal-finance system for organizing accounts, reducing debt, setting up buffers and planning for the future. He uses named buckets and accounts to make money's intended purpose visible. The book's financial products and retirement examples reflect the Australian setting.",
    mechanism:
      "Pape gives accounts distinct roles for everyday bills, discretionary spending, goals and financial buffers. This structure makes regular decisions easier because an available balance says something about the money's purpose. He pairs the setup with staged work on debt and longer-term planning within the Australian financial system.",
    example:
      "For example, a household reserving money for a future bill can see those funds separately from amounts intended for ordinary purchases. When a discretionary balance falls low, the system gives more information than the total held across all accounts. The structure can be understood independently of specific Australian account and retirement arrangements.",
    takeaway:
      "Give different pools of money clear purposes to simplify everyday decisions. Book reference",
    quizzes: [
      {
        prompt: "What is the purpose of Pape's named accounts or \u201cbuckets\u201d?",
        options: [
          "Replace all budgeting decisions",
          "Increase the number of financial products",
          "Make the intended purpose of money visible",
          "Guarantee investment returns",
        ],
        correctIndex: 2,
        explanation: "Separate roles for accounts help show what funds are meant to cover.",
      },
      {
        prompt: "Which uses are assigned separate roles in the summary?",
        options: [
          "Bills, discretionary spending, goals and buffers",
          "Only bills and debt",
          "Only retirement and investments",
          "Income, tax and salary negotiations",
        ],
        correctIndex: 0,
        explanation: "The summary lists everyday bills, discretionary spending, goals and financial buffers.",
      },
      {
        prompt: "Why does separating a future bill from ordinary spending help?",
        options: [
          "It increases available income",
          "The balance signals what money is reserved for",
          "It makes the bill disappear",
          "It removes the need to plan",
        ],
        correctIndex: 1,
        explanation: "Distinct purposes make the balance more informative than one combined total.",
      },
      {
        prompt: "What does the book's system combine with account setup?",
        options: [
          "Short-term trading and leverage",
          "A plan to eliminate every discretionary expense",
          "Only income tracking",
          "Staged debt reduction and longer-term planning",
        ],
        correctIndex: 3,
        explanation: "The summary pairs account roles with debt and future planning.",
      },
      {
        prompt: "What context limitation applies to the book's financial examples?",
        options: [
          "They exclude local financial arrangements",
          "They are designed for companies rather than households",
          "They are based only on U.S. accounts",
          "They reflect Australia's financial products and retirement system",
        ],
        correctIndex: 3,
        explanation: "The summary notes that product and retirement examples reflect the Australian setting.",
      },
      {
        prompt: "What is the key takeaway from The Barefoot Investor?",
        options: [
          "Use account names without assigning a purpose",
          "Give money pools clear purposes to simplify everyday decisions",
          "Spend from long-term savings when the daily balance is low",
          "Combine every fund in one account",
        ],
        correctIndex: 1,
        explanation: "The summary's takeaway is to assign money distinct purposes.",
      },
    ],
  },
  {
    id: "die-with-zero",
    title: "Die with Zero",
    author: "Bill Perkins",
    category: "Business",
    palette: "indigo",
    overview:
      "Perkins asks readers to consider when money can buy the experiences they value, given changing time, health and obligations. He introduces time buckets and memory dividends to discuss the timing and lasting meaning of experiences. He also explores when gifts can be most useful to their recipients.",
    mechanism:
      "Perkins argues that a person's ability to enjoy a particular experience changes as time, health, obligations and income change. Time buckets are a way to assign desired experiences to plausible life stages. Memory dividends describe the continued enjoyment or meaning someone may gain from recalling and sharing experiences afterward.",
    example:
      "For example, a physically demanding trip may fit one period, while a family gathering depends on other people being available. Setting those experiences beside long-term needs makes scheduling a deliberate financial choice. Perkins applies similar timing questions to gifts, where support during a useful window may matter more to the recipient than the same amount years later.",
    takeaway:
      "Ask when an experience will have the greatest value and plan for that window. Book reference",
    quizzes: [
      {
        prompt: "What does Perkins ask readers to consider about money and experiences?",
        options: [
          "How to avoid gifts to other people",
          "How to maximize money without considering experiences",
          "How to delay every experience until retirement",
          "When money can buy valued experiences given changing time, health and obligations",
        ],
        correctIndex: 3,
        explanation: "The book asks when resources can support experiences in light of changing life circumstances.",
      },
      {
        prompt: "What are time buckets used for?",
        options: [
          "Assigning desired experiences to plausible life stages",
          "Choosing a business's customer base",
          "Calculating annual income",
          "Estimating investment fees",
        ],
        correctIndex: 0,
        explanation: "Time buckets help place experiences into periods when they may be feasible and valuable.",
      },
      {
        prompt: "What are memory dividends?",
        options: [
          "A way to forecast future health",
          "A cash return paid on a portfolio",
          "A savings category for emergencies",
          "The continued enjoyment or meaning gained from recalling and sharing experiences",
        ],
        correctIndex: 3,
        explanation: "The summary defines memory dividends as the ongoing value of memories after an experience.",
      },
      {
        prompt: "Why might a physically demanding trip fit one period of life better than another?",
        options: [
          "Health, time and obligations can change the ability to enjoy it",
          "The trip must be taken immediately",
          "Memories cannot last",
          "The trip's cost never changes",
        ],
        correctIndex: 0,
        explanation: "The book's timing question reflects that the capacity to enjoy experiences can change.",
      },
      {
        prompt: "Why consider the timing of a gift?",
        options: [
          "The amount must always be the same",
          "The donor's timing is irrelevant",
          "Support may be more useful to the recipient during one window than years later",
          "Gifts have no effect on recipients",
        ],
        correctIndex: 2,
        explanation: "The summary notes that timely support may matter more than the same gift later.",
      },
      {
        prompt: "What is the key takeaway from Die with Zero?",
        options: [
          "Assume every experience has the same timing value",
          "Plan an experience for the period when it may have the greatest value",
          "Ignore long-term obligations",
          "Spend all money immediately",
        ],
        correctIndex: 1,
        explanation: "The summary's takeaway is to consider when an experience will matter most.",
      },
    ],
  },
  {
    id: "the-millionaire-fastlane",
    title: "The Millionaire Fastlane",
    author: "MJ DeMarco",
    category: "Business",
    palette: "amber",
    overview:
      "DeMarco argues for building a business that solves a real problem and can reach customers at scale. He contrasts that approach with consumer debt and depending solely on gradual wealth accumulation through employment and saving. His business criteria include customer need, control, barriers to entry, scale and the relationship between revenue and time worked.",
    mechanism:
      "DeMarco groups his business tests around control, entry, need, time and scale. Need concerns whether customers have a problem worth solving. Control and entry concern reliance on others and how easily competitors can copy the offering. Time and scale concern whether the business can serve more people without requiring the owner's labor to rise in direct proportion.",
    example:
      "Consider a service that saves workshops time but depends on its founder personally preparing every report. The customer need may be real, while the delivery method restricts scale. Standardizing parts of the report or building a tool could change the relationship between demand and labor. The tests expose different strengths and constraints within one business idea.",
    takeaway:
      "Assess customer need and scalability when evaluating a business idea.",
    quizzes: [
      {
        prompt: "What kind of business does DeMarco encourage building?",
        options: [
          "One that focuses on consumer debt",
          "One that depends entirely on the owner's hours",
          "One that avoids customer need",
          "One that solves a real problem and can reach customers at scale",
        ],
        correctIndex: 3,
        explanation: "The summary emphasizes solving a real customer problem and serving people at scale.",
      },
      {
        prompt: "Which five tests does the summary mention for evaluating a business?",
        options: [
          "Vision, mission, values, culture and strategy",
          "Control, entry, need, time and scale",
          "Cue, routine, reward, prompt and ability",
          "Price, income, saving, debt and tax",
        ],
        correctIndex: 1,
        explanation: "The book's tests are grouped around control, entry, need, time and scale.",
      },
      {
        prompt: "What does the \u201cneed\u201d test ask?",
        options: [
          "Whether revenue rises with hours worked",
          "Whether competitors are easy to copy",
          "Whether customers have a problem worth solving",
          "Whether the founder enjoys the work",
        ],
        correctIndex: 2,
        explanation: "Need concerns the importance of the customer's problem.",
      },
      {
        prompt: "A service solves a real workshop problem but requires its founder to prepare every report. What constraint does that show?",
        options: [
          "There is no customer need",
          "The founder has no control over the business",
          "The service has no value to customers",
          "The delivery method may limit scale because labor rises with demand",
        ],
        correctIndex: 3,
        explanation: "The example shows that personalized labor can restrict growth even if demand exists.",
      },
      {
        prompt: "How could the service improve its relationship between demand and labor?",
        options: [
          "Standardize parts of the report or build a tool",
          "Make the reports less useful",
          "Add more manual steps",
          "Limit the number of customers without review",
        ],
        correctIndex: 0,
        explanation: "Automation or standardization can allow more customers without proportional founder effort.",
      },
      {
        prompt: "What is the key takeaway from The Millionaire Fastlane?",
        options: [
          "Assess customer need and scalability when judging a business idea",
          "Focus only on how quickly revenue begins",
          "Assume a real problem guarantees scale",
          "Avoid examining competitors or control",
        ],
        correctIndex: 0,
        explanation: "The summary's takeaway is to evaluate both the need and the ability to scale.",
      },
    ],
  },
  {
    id: "start-with-why",
    title: "Start with Why",
    author: "Simon Sinek",
    category: "Business",
    palette: "emerald",
    overview:
      "Sinek proposes a Golden Circle with three questions about purpose, approach and offering. He argues that leaders and businesses can communicate more clearly when they begin with the belief or purpose behind their work. His case examples connect this message to how an organization acts and what it produces.",
    mechanism:
      "Sinek distinguishes purpose from the method used to express it and the product or action that customers can see. Beginning with purpose is meant to explain the direction linking those layers. Readers can ask whether the way an organization behaves makes the stated purpose believable.",
    example:
      "For example, a repair company might say that it wants to extend the useful life of equipment. Transparent inspection, repair options and documentation would express how it works. Servicing a particular machine is what it supplies. The example shows why purpose can guide a decision about what to launch, how to deliver it and how to explain the choice to others.",
    takeaway:
      "State why the work matters before describing how you do it.",
    quizzes: [
      {
        prompt: "What three questions make up Sinek's Golden Circle in the summary?",
        options: [
          "Purpose, approach and offering",
          "Vision, budget and schedule",
          "Customer, price and promotion",
          "Mission, revenue and staffing",
        ],
        correctIndex: 0,
        explanation: "The summary describes the Golden Circle as questions about why, how and what an organization offers.",
      },
      {
        prompt: "Why does Sinek recommend beginning with purpose?",
        options: [
          "It explains the belief or reason behind the work",
          "It replaces decisions about delivery",
          "It guarantees customer demand",
          "It makes the product description unnecessary",
        ],
        correctIndex: 0,
        explanation: "The book argues that purpose gives direction to how an organization acts and what it offers.",
      },
      {
        prompt: "In the repair-company example, what is the \u201cwhy\u201d?",
        options: [
          "Providing transparent inspection records",
          "Extending the useful life of equipment",
          "Reducing all repair costs to zero",
          "Servicing a particular machine",
        ],
        correctIndex: 1,
        explanation: "The stated purpose in the example is to extend equipment's useful life.",
      },
      {
        prompt: "How does transparent inspection and repair documentation function in the example?",
        options: [
          "It is the machine being sold",
          "It replaces the service offering",
          "It expresses how the company works",
          "It is the company's purpose",
        ],
        correctIndex: 2,
        explanation: "The approach or \u201chow\u201d is illustrated by transparent inspection, options and documentation.",
      },
      {
        prompt: "What question can test whether an organization's purpose is believable?",
        options: [
          "Does it always choose the lowest price?",
          "Does it have the largest product range?",
          "Does it use the same slogan everywhere?",
          "Does its behavior express the stated purpose?",
        ],
        correctIndex: 3,
        explanation: "The summary says readers can compare organizational behavior with the purpose it claims.",
      },
      {
        prompt: "What is the key takeaway from Start with Why?",
        options: [
          "Treat purpose as separate from organizational behavior",
          "Describe the process before its purpose",
          "Begin with the product list",
          "Explain why the work matters before describing how it is done",
        ],
        correctIndex: 3,
        explanation: "The takeaway is to state the purpose before describing method and offering.",
      },
    ],
  },
  {
    id: "good-to-great",
    title: "Good to Great",
    author: "Jim Collins",
    category: "Business",
    palette: "slate",
    overview:
      "Collins and his research team compare selected companies to identify practices associated with sustained improvements in performance. The book introduces Level 5 leadership, the Hedgehog Concept and the flywheel. Its corporate cases and comparisons form the basis for the author's interpretation.",
    mechanism:
      "Collins uses the flywheel image to explain why repeated consistent actions can build momentum. Results may become visible only after many coordinated turns. He also describes Level 5 leadership as combining personal humility with professional will, and advocates confronting difficult facts while retaining commitment to the long-term work.",
    example:
      "A team could build a routine in which it improves delivery reliability, earns repeat orders and uses what it learns from those orders to improve service. Evidence from each step can show whether the parts reinforce each other. The examples in the book come from a selected set of company comparisons, so the concepts can be treated as prompts to investigate a particular team.",
    takeaway:
      "Look for the overlap between passion, an economic driver and what the organization can do exceptionally well.",
    quizzes: [
      {
        prompt: "What is the flywheel image used to explain?",
        options: [
          "Repeated consistent actions can build momentum over time",
          "A single decision guarantees success",
          "Leadership is based only on personal humility",
          "Companies should change direction daily",
        ],
        correctIndex: 0,
        explanation: "The summary uses the flywheel to describe momentum from repeated, coordinated actions.",
      },
      {
        prompt: "How is Level 5 leadership characterized in the summary?",
        options: [
          "Caution combined with avoiding challenges",
          "Charisma combined with quick decisions",
          "Authority combined with large teams",
          "Personal humility combined with professional will",
        ],
        correctIndex: 3,
        explanation: "Collins's concept combines humility with strong professional determination.",
      },
      {
        prompt: "What does Collins recommend while remaining committed to long-term work?",
        options: [
          "Avoid discussing constraints",
          "Ignore poor results",
          "Replace evidence with optimism",
          "Confront difficult facts",
        ],
        correctIndex: 3,
        explanation: "The summary says leaders should confront difficult facts while maintaining commitment.",
      },
      {
        prompt: "What is the Hedgehog Concept said to look for?",
        options: [
          "A company's most popular product only",
          "Overlap between passion, an economic driver and exceptional capability",
          "A fast way to increase staff numbers",
          "A list of every possible market",
        ],
        correctIndex: 1,
        explanation: "The key takeaway names the three areas of overlap.",
      },
      {
        prompt: "In the example flywheel, how could repeat orders support improvement?",
        options: [
          "They replace customer feedback",
          "Lessons from orders help improve delivery and service, reinforcing later demand",
          "They prove every action is effective",
          "They remove the need to coordinate actions",
        ],
        correctIndex: 1,
        explanation: "Each step can reinforce the next, building momentum if evidence supports the connection.",
      },
      {
        prompt: "What limitation of the corporate cases does the summary note?",
        options: [
          "They are based on no research comparisons",
          "They apply only to small family firms",
          "They prove the same practices fit every organization",
          "They come from a selected set of company comparisons",
        ],
        correctIndex: 3,
        explanation: "The summary notes that the cases come from a selected comparison set and should inform investigation.",
      },
    ],
  },
  {
    id: "zero-to-one",
    title: "Zero to One",
    author: "Peter Thiel with Blake Masters",
    category: "Business",
    palette: "terracotta",
    overview:
      "Thiel distinguishes creating a new capability from extending what already exists. He argues that a young company can benefit from a differentiated offering and a small initial market it can serve well. The book presents a founder's perspective on why distinctive technology, distribution and durability matter.",
    mechanism:
      "Thiel asks founders to identify something valuable they can do distinctly well. A focused initial market can help a young company reach customers whose needs are understood and test whether the offering has advantages there. He also emphasizes distribution because an invention needs a practical route to the people who can use it.",
    example:
      "For example, a new tool for maintenance planning could start with one group of plants that share a difficult reporting requirement. Serving that group thoroughly would help the team see whether the proposed advantage matters. It could then consider nearby markets that face similar problems. The point is to choose a starting place deliberately and connect product and distribution decisions.",
    takeaway:
      "Identify the new value your product creates for a specific group of customers.",
    quizzes: [
      {
        prompt: "How does Thiel distinguish \u201czero to one\u201d from extending what already exists?",
        options: [
          "It expands an existing product to more customers only",
          "It avoids technology",
          "It increases prices without changing value",
          "It creates a new capability rather than repeating an existing one",
        ],
        correctIndex: 3,
        explanation: "The summary describes zero to one as creating a new capability.",
      },
      {
        prompt: "Why might a young company begin with a small initial market?",
        options: [
          "It avoids learning about customers",
          "It can serve a group whose needs are understood and test its advantage",
          "It removes the need for distribution",
          "It guarantees immediate dominance",
        ],
        correctIndex: 1,
        explanation: "A focused starting market helps a company learn whether its distinct value matters.",
      },
      {
        prompt: "What does distribution mean in the summary?",
        options: [
          "A technology feature",
          "A way to avoid customer contact",
          "A practical route for an invention to reach users",
          "A method of estimating market size only",
        ],
        correctIndex: 2,
        explanation: "The summary stresses that an invention needs a route to people who can use it.",
      },
      {
        prompt: "A maintenance tool targets plants with the same reporting problem. Why is that a reasonable starting market?",
        options: [
          "The shared need lets the team test whether its advantage matters",
          "It makes adjacent markets irrelevant",
          "It removes the need to understand the customers",
          "It guarantees the product is unique",
        ],
        correctIndex: 0,
        explanation: "The example focuses on a group with a common problem so the proposed advantage can be tested.",
      },
      {
        prompt: "What could the company consider after serving its initial group well?",
        options: [
          "Every possible market at once",
          "Stopping product development",
          "Removing the distribution plan",
          "Nearby markets with similar problems",
        ],
        correctIndex: 3,
        explanation: "The example says a team can later consider adjacent groups that face similar needs.",
      },
      {
        prompt: "What is the key takeaway from Zero to One?",
        options: [
          "Focus on product features without distribution",
          "Choose a market before understanding its needs",
          "Copy a competitor for a larger audience",
          "Identify the new value created for a specific customer group",
        ],
        correctIndex: 3,
        explanation: "The summary's takeaway emphasizes distinctive value for a clearly defined group.",
      },
    ],
  },
  {
    id: "the-lean-startup",
    title: "The Lean Startup",
    author: "Eric Ries",
    category: "Business",
    palette: "indigo",
    overview:
      "Ries presents entrepreneurship as a process of testing assumptions under uncertainty. A minimum viable product is used to learn how customers respond, and the Build\u2013Measure\u2013Learn loop informs whether to change direction or continue. He distinguishes actionable evidence from numbers that look impressive but reveal little about the assumptions.",
    mechanism:
      "Ries treats a product launch as a series of tests of beliefs about customers and the business. A team can design a minimum viable product around one uncertain assumption, measure actual behavior and decide whether to continue or pivot. Useful metrics help the team trace what changed and what the result implies.",
    example:
      "For example, a workshop booking product could start with a simple booking page and manual confirmation. Completed bookings can show whether people will act on the offer, while visits alone leave more uncertainty. If the experiment produces weak demand, the team can check whether the offer, audience or test needs revision before building more features.",
    takeaway:
      "Run a focused experiment that tests a key assumption before investing in a full product.",
    quizzes: [
      {
        prompt: "What is the purpose of a minimum viable product in The Lean Startup?",
        options: [
          "Increase website visits regardless of behavior",
          "Learn how customers respond by testing an assumption",
          "Create a polished product before feedback",
          "Deliver every planned feature at once",
        ],
        correctIndex: 1,
        explanation: "The summary says an MVP is used to learn customer responses under uncertainty.",
      },
      {
        prompt: "What does Build\u2013Measure\u2013Learn connect?",
        options: [
          "Market share, pricing and accounting",
          "A business plan, annual budget and hiring schedule",
          "Motivation, ability and prompts",
          "A product or experiment, observed results and a decision about what to do next",
        ],
        correctIndex: 3,
        explanation: "The loop uses evidence from what was built and measured to guide continuing or pivoting.",
      },
      {
        prompt: "Which metric is more informative in the booking-page example?",
        options: [
          "Number of dashboard features",
          "Page visits alone",
          "Completed bookings",
          "Time spent on the landing page only",
        ],
        correctIndex: 2,
        explanation: "Completed bookings show customer action more directly than visits alone.",
      },
      {
        prompt: "What should a focused experiment test?",
        options: [
          "Whether the founder likes the design",
          "Every possible feature at once",
          "An unrelated metric that looks impressive",
          "A key uncertain assumption",
        ],
        correctIndex: 3,
        explanation: "The summary advises designing an MVP around one important uncertainty.",
      },
      {
        prompt: "If a simple booking test shows weak demand, what should the team examine?",
        options: [
          "Whether visits were high regardless of bookings",
          "Whether the offer, audience or test needs revision",
          "Whether it should immediately add many features",
          "Whether to ignore the results",
        ],
        correctIndex: 1,
        explanation: "Weak demand can mean the offer, target group or experiment needs reconsideration.",
      },
      {
        prompt: "What is the key takeaway from The Lean Startup?",
        options: [
          "Use only metrics that look impressive",
          "Avoid changing direction after evidence arrives",
          "Test a key assumption before investing in a full product",
          "Build the full product before speaking with customers",
        ],
        correctIndex: 2,
        explanation: "The summary recommends a focused experiment before a full investment.",
      },
    ],
  },
  {
    id: "rework",
    title: "Rework",
    author: "Jason Fried and David Heinemeier Hansson",
    category: "Business",
    palette: "amber",
    overview:
      "Fried and Hansson present short arguments about starting and operating a business with fewer resources and less bureaucracy. They favor an offering that can reach customers early, compact teams and fewer interruptions. Their examples come largely from running a software business and reflect that practical viewpoint.",
    mechanism:
      "Fried and Hansson encourage choosing constraints that force a team to make decisions about scope. A modest budget or short timeline can expose which pieces are central. They also criticize interruptions that break useful stretches of work and suggest using direct communication or smaller meetings when enough.",
    example:
      "A team preparing a booking tool might release available dates, a request form and confirmation before building dashboards and advanced reporting. Once it sees how people use the basic tool, it can judge which additions solve a real problem. A smaller first release gives customers something useful and gives the team evidence for choosing the next work.",
    takeaway:
      "Ship a useful core offering before adding features that can wait.",
    quizzes: [
      {
        prompt: "What kind of business practices does Rework favor?",
        options: [
          "Large teams and constant meetings",
          "Long planning before any customer release",
          "Fewer resources and less bureaucracy",
          "More interruptions and process layers",
        ],
        correctIndex: 2,
        explanation: "The summary describes a preference for compact operations and less bureaucracy.",
      },
      {
        prompt: "How can a constraint such as a modest budget help a team?",
        options: [
          "It forces decisions about which parts of the offering matter most",
          "It makes interruptions more useful",
          "It removes the need to serve customers",
          "It guarantees every feature will be included",
        ],
        correctIndex: 0,
        explanation: "Constraints can make the team focus on the central scope.",
      },
      {
        prompt: "Why do the authors criticize interruptions?",
        options: [
          "They improve every meeting",
          "They are required for direct communication",
          "They always produce new customers",
          "They break useful stretches of work",
        ],
        correctIndex: 3,
        explanation: "The summary says interruptions fragment concentrated work.",
      },
      {
        prompt: "What does the simple booking-tool release include in the example?",
        options: [
          "Every possible payment feature",
          "Available dates, a request form and confirmation",
          "Dashboards and advanced reporting first",
          "A complex analytics system",
        ],
        correctIndex: 1,
        explanation: "The example prioritizes the basic functional offering before advanced features.",
      },
      {
        prompt: "Why release a useful core offering before adding extras?",
        options: [
          "It avoids gathering evidence",
          "It ensures no changes will be needed later",
          "It guarantees there will be no competitors",
          "Customer use can show which additions solve real problems",
        ],
        correctIndex: 3,
        explanation: "A smaller release provides evidence about what users need next.",
      },
      {
        prompt: "What is the key takeaway from Rework?",
        options: [
          "Make every decision through a committee",
          "Build every possible feature before release",
          "Delay customer access until the product is complete",
          "Ship a useful core product before adding features that can wait",
        ],
        correctIndex: 3,
        explanation: "The summary advocates releasing the useful core before optional features.",
      },
    ],
  },
  {
    id: "the-e-myth-revisited",
    title: "The E-Myth Revisited",
    author: "Michael E. Gerber",
    category: "Business",
    palette: "emerald",
    overview:
      "Gerber explains why technical skill alone can leave the owner of a small business overloaded. He distinguishes the technician, manager and entrepreneur roles and uses a bakery story to show the value of documented systems. The aim is a business whose results can be reproduced by trained people.",
    mechanism:
      "The technician performs the work, the manager creates order, and the entrepreneur imagines how the business could develop. Gerber argues that owners can spend so much time acting as technicians that the other roles get little attention. A repeatable system can give different people a dependable way to deliver a consistent result.",
    example:
      "For example, a bakery can specify how an order is recorded, when ingredients are checked and what qualifies the final product for delivery. A new employee can use the procedure and identify any confusing step. The owner can then develop and update the system instead of personally resolving each routine variation.",
    takeaway:
      "Document a recurring process so someone else can perform it consistently.",
    quizzes: [
      {
        prompt: "Which three roles does Gerber distinguish in a small business owner?",
        options: [
          "Planner, analyst and salesperson",
          "Founder, investor and customer",
          "Parent, Adult and Child",
          "Technician, manager and entrepreneur",
        ],
        correctIndex: 3,
        explanation: "Gerber's model separates technical work, management and entrepreneurial development.",
      },
      {
        prompt: "Why can technical skill alone leave a business owner overloaded?",
        options: [
          "A manager can complete every task alone",
          "The owner may spend too much time doing the work and neglect other roles",
          "Technical work is never valuable",
          "Customers do not need consistent service",
        ],
        correctIndex: 1,
        explanation: "An owner acting only as technician may have no time for management or future development.",
      },
      {
        prompt: "What is the purpose of documented systems?",
        options: [
          "Prevent employees from learning a process",
          "Help different people produce a consistent result",
          "Make the owner personally approve every routine task",
          "Remove the need to update procedures",
        ],
        correctIndex: 1,
        explanation: "Gerber advocates repeatable systems so trained people can deliver consistent outcomes.",
      },
      {
        prompt: "What does the bakery procedure specify in the example?",
        options: [
          "How to record an order, check ingredients and decide if a product is ready",
          "How to set market prices",
          "How to hire every future employee",
          "How to choose the bakery's advertising slogan",
        ],
        correctIndex: 0,
        explanation: "The example documents specific repeatable stages in fulfilling an order.",
      },
      {
        prompt: "What can the owner do after a new employee identifies a confusing procedure step?",
        options: [
          "Improve the system instead of resolving every routine variation personally",
          "Avoid reviewing employee feedback",
          "Return to doing all technical work",
          "Remove documentation",
        ],
        correctIndex: 0,
        explanation: "The example positions the owner as someone who develops and updates the system.",
      },
      {
        prompt: "What is the key takeaway from The E-Myth Revisited?",
        options: [
          "Avoid training people to use a system",
          "Focus only on technical delivery",
          "Keep every process in the owner's memory",
          "Document recurring processes so others can perform them consistently",
        ],
        correctIndex: 3,
        explanation: "The takeaway is to create a documented, repeatable process.",
      },
    ],
  },
  {
    id: "think-again",
    title: "Think Again",
    author: "Adam Grant",
    category: "Business",
    palette: "slate",
    overview:
      "Grant encourages approaching beliefs as hypotheses that can be reconsidered when evidence changes. He describes how confident humility, curiosity and productive debate can help people update their views. Examples from work and public life also explore how institutions can make revising a decision easier.",
    mechanism:
      "Grant describes habits of defending beliefs, attacking other views or trying to win approval. Thinking like a scientist instead involves making assumptions explicit and looking for a way to test them. Confident humility means trusting your ability to learn while treating your present knowledge as incomplete.",
    example:
      "For example, a team that prefers one kind of training can test it against an alternative using a relevant performance measure. Before results arrive, team members can agree on what difference would justify a change. The discussion can then focus on what the evidence supports and which uncertainties remain. This makes updating a belief part of doing the work well.",
    takeaway:
      "Specify what evidence would make you revise a current belief.",
    quizzes: [
      {
        prompt: "How does Grant recommend treating beliefs?",
        options: [
          "As permanent commitments",
          "As hypotheses that can be reconsidered when evidence changes",
          "As facts that should never be tested",
          "As opinions that must be defended publicly",
        ],
        correctIndex: 1,
        explanation: "The summary advises updating beliefs when new evidence warrants it.",
      },
      {
        prompt: "What does confident humility mean in the summary?",
        options: [
          "Avoiding confidence in any decision",
          "Treating every view as equally supported",
          "Trusting your ability to learn while recognizing current knowledge is incomplete",
          "Assuming you know less than everyone else",
        ],
        correctIndex: 2,
        explanation: "It combines confidence in learning with humility about the limits of present knowledge.",
      },
      {
        prompt: "What does \u201cthinking like a scientist\u201d involve?",
        options: [
          "Attacking competing beliefs",
          "Making assumptions explicit and finding ways to test them",
          "Seeking approval before collecting evidence",
          "Defending an idea against every challenge",
        ],
        correctIndex: 1,
        explanation: "The summary describes testing explicit assumptions rather than protecting them.",
      },
      {
        prompt: "A team compares two training approaches. What should it decide before results arrive?",
        options: [
          "What difference in performance would justify a change",
          "How to avoid measuring performance",
          "Which approach members already prefer",
          "How to explain away any result",
        ],
        correctIndex: 0,
        explanation: "Agreeing on a relevant threshold ahead of time helps keep the decision evidence-based.",
      },
      {
        prompt: "Why is productive debate useful?",
        options: [
          "It avoids identifying uncertainty",
          "It ensures every current belief is correct",
          "It makes agreement more important than evidence",
          "It can help people update their views and make revision easier",
        ],
        correctIndex: 3,
        explanation: "The summary links curiosity and debate with revising beliefs as evidence changes.",
      },
      {
        prompt: "What is the key takeaway from Think Again?",
        options: [
          "Treat confidence as proof",
          "Wait until others change their minds first",
          "Defend assumptions without testing them",
          "State what evidence would make you revise a belief",
        ],
        correctIndex: 3,
        explanation: "The takeaway asks readers to specify evidence that would justify changing their view.",
      },
    ],
  },
  {
    id: "dare-to-lead",
    title: "Dare to Lead",
    author: "Bren\u00e9 Brown",
    category: "Business",
    palette: "terracotta",
    overview:
      "Brown applies her work on vulnerability and courage to leadership. She discusses clarifying values, building trust, having difficult conversations and recovering after mistakes. The exercises connect stated values to specific behaviors a leader and team can recognize in practice.",
    mechanism:
      "Brown connects courageous leadership with vulnerability, living one's values, building trust and learning to recover after setbacks. A team can name the behaviors that represent a value under pressure and use them to guide feedback. Trust becomes easier to discuss when it refers to specific actions such as keeping commitments or protecting confidences.",
    example:
      "For example, if a team values accountability, it can agree to flag a likely missed deadline as soon as the risk becomes visible and include proposed next steps. A leader can model that behavior by sharing their own delays in the same way. The value now has a form people can recognize, discuss and practice.",
    takeaway:
      "Define how a stated value should show up in everyday decisions and conversation.",
    quizzes: [
      {
        prompt: "What leadership themes does Brown emphasize?",
        options: [
          "Vulnerability, values, trust, difficult conversations and recovery after mistakes",
          "Authority, secrecy and avoiding mistakes",
          "Market testing, distribution and scale",
          "Habit cues and immediate rewards",
        ],
        correctIndex: 0,
        explanation: "These themes are listed in the summary of Dare to Lead.",
      },
      {
        prompt: "How can a team make a value such as accountability practical?",
        options: [
          "Define behaviors that show the value under pressure",
          "Display the value on a wall only",
          "Treat each member's interpretation as secret",
          "Wait until a mistake happens to discuss it",
        ],
        correctIndex: 0,
        explanation: "Brown's exercises connect stated values with observable behavior.",
      },
      {
        prompt: "What behavior represents accountability in the example?",
        options: [
          "Flag a likely missed deadline early and propose next steps",
          "Hide the risk until the due date",
          "Wait for the leader to notice",
          "Blame another person after the delay",
        ],
        correctIndex: 0,
        explanation: "The example defines accountability as early communication plus a proposed response.",
      },
      {
        prompt: "How can a leader model the same value?",
        options: [
          "Share their own delays in the same clear way",
          "Keep their own mistakes private",
          "Expect accountability only from others",
          "Change the definition after problems occur",
        ],
        correctIndex: 0,
        explanation: "The leader demonstrates the agreed behavior by communicating their own delays.",
      },
      {
        prompt: "Why does trust become easier to discuss when defined through actions?",
        options: [
          "It guarantees no one will make a mistake",
          "People can recognize and practice specific behaviors",
          "It replaces communication",
          "Trust becomes a personality label",
        ],
        correctIndex: 1,
        explanation: "Concrete examples such as keeping commitments make trust observable.",
      },
      {
        prompt: "What is the key takeaway from Dare to Lead?",
        options: [
          "Assume people interpret values identically",
          "Define how values appear in daily decisions and conversation",
          "Avoid feedback to preserve trust",
          "Treat mistakes as evidence of bad character",
        ],
        correctIndex: 1,
        explanation: "The summary recommends connecting stated values with visible behavior.",
      },
    ],
  },
  {
    id: "extreme-ownership",
    title: "Extreme Ownership",
    author: "Jocko Willink and Leif Babin",
    category: "Business",
    palette: "indigo",
    overview:
      "The authors connect military leadership experiences with examples from organizations. They argue that leaders should examine their contribution to outcomes, clarify priorities and ensure that team members understand the mission. They also discuss enabling decisions at different levels while maintaining a shared understanding of the goal.",
    mechanism:
      "Willink and Babin emphasize communicating priorities clearly enough that people can make good decisions without a leader present for each one. Their principle of decentralized command relies on people understanding the purpose and limits of their decisions. In a complicated situation, setting a clear priority can prevent a team from splitting effort across too many problems.",
    example:
      "Suppose a line stops while routine tasks remain on the schedule. A leader can clarify the most urgent objective, assign responsibility and explain when someone should escalate the problem. The team gains room to act while staying aligned. Reviewing the response afterward helps the leader identify where communication or support could improve.",
    takeaway:
      "When work falls short, identify what you could have communicated or organized more clearly.",
    quizzes: [
      {
        prompt: "What do Willink and Babin mean by extreme ownership in the summary's practical emphasis?",
        options: [
          "Leaders avoid explaining the mission",
          "Leaders blame others for poor results",
          "Leaders examine their contribution to outcomes and clarify what the team needs",
          "Leaders make every decision themselves",
        ],
        correctIndex: 2,
        explanation: "The summary says leaders should examine their role, priorities and communication.",
      },
      {
        prompt: "What does decentralized command depend on?",
        options: [
          "Only the leader can act",
          "No shared understanding is needed",
          "People understand the mission and limits of their decisions",
          "Every decision must be escalated",
        ],
        correctIndex: 2,
        explanation: "The summary links decentralized decisions with clear purpose and boundaries.",
      },
      {
        prompt: "A production line stops while routine work remains. What should the leader do first?",
        options: [
          "Avoid explaining escalation rules",
          "Wait until all routine work is complete",
          "Set the most urgent priority and assign responsibilities",
          "Let every team member choose a different priority",
        ],
        correctIndex: 2,
        explanation: "The example emphasizes clarifying the immediate goal and who owns which response.",
      },
      {
        prompt: "Why explain when a team member should escalate a problem?",
        options: [
          "It shifts all responsibility away from the team",
          "It makes the mission less clear",
          "It prevents any local decision-making",
          "It lets people act while staying aligned and knowing when help is needed",
        ],
        correctIndex: 3,
        explanation: "Clear escalation limits give people room to act without losing coordination.",
      },
      {
        prompt: "What should a leader ask after a poor outcome?",
        options: [
          "How can the team avoid reviewing it?",
          "Who should be blamed first?",
          "Why did the team ignore the mission?",
          "What could I have communicated or organized more clearly?",
        ],
        correctIndex: 3,
        explanation: "The key takeaway asks leaders to review their own communication and organization.",
      },
      {
        prompt: "What does a shared mission help team members do?",
        options: [
          "Make appropriate decisions even when the leader is not present",
          "Ignore changing priorities",
          "Make decisions without understanding limits",
          "Avoid communicating with one another",
        ],
        correctIndex: 0,
        explanation: "A clear mission allows aligned decisions at different levels.",
      },
    ],
  },
  {
    id: "principles",
    title: "Principles",
    author: "Ray Dalio",
    category: "Business",
    palette: "amber",
    overview:
      "Dalio describes principles he used to make decisions and manage Bridgewater. He favors writing rules drawn from experience, discussing mistakes openly and taking informed disagreement seriously. His discussion of idea meritocracy includes weighing whose experience and reasoning are relevant to a particular question.",
    mechanism:
      "Dalio argues that a mistake can become a source of improvement when a team examines its causes and changes a decision rule. His idea of believability-weighted decisions considers whose track record and reasoning matter for the specific question. This invites examination of why someone holds a view in addition to how confidently they express it.",
    example:
      "In a technical review, the person with relevant testing experience may have evidence that deserves specific attention. The team can record the decision, the assumptions and the rule it used. A later review can compare the result with those assumptions. This turns experience into information the team can use more than once.",
    takeaway:
      "Record the reasoning behind a decision so later outcomes can improve the rule.",
    quizzes: [
      {
        prompt: "What does Dalio mean by principles in the summary?",
        options: [
          "Unchanging opinions that cannot be questioned",
          "Rules that apply only to investment returns",
          "Instructions that replace all judgment",
          "Written rules drawn from experience to guide decisions",
        ],
        correctIndex: 3,
        explanation: "Dalio favors recording decision rules based on experience.",
      },
      {
        prompt: "How can a mistake become useful in Dalio's approach?",
        options: [
          "By concealing the result",
          "By examining its cause and updating a decision rule",
          "By blaming the person involved and ending the review",
          "By repeating the decision without reflection",
        ],
        correctIndex: 1,
        explanation: "The summary says reviewing mistakes can lead to better rules and decisions.",
      },
      {
        prompt: "What does believability-weighted decision-making consider?",
        options: [
          "Who speaks most confidently",
          "Whose track record and reasoning are relevant to the question",
          "Who has the highest job title in every case",
          "How many people agree, regardless of evidence",
        ],
        correctIndex: 1,
        explanation: "Dalio's idea weighs relevant experience and reasoning for the specific issue.",
      },
      {
        prompt: "In a technical review, whose input may deserve special attention?",
        options: [
          "Someone who has not seen the test results",
          "The person who speaks first",
          "The most senior person regardless of expertise",
          "The person with relevant testing experience and evidence",
        ],
        correctIndex: 3,
        explanation: "The example gives weight to relevant testing experience, not status alone.",
      },
      {
        prompt: "Why record assumptions and the reasoning behind a decision?",
        options: [
          "It makes a decision impossible to change",
          "A later review can compare outcomes with the basis for the choice",
          "It prevents accountability",
          "It guarantees the decision will be correct",
        ],
        correctIndex: 1,
        explanation: "A record allows the team to learn whether the reasoning and assumptions held up.",
      },
      {
        prompt: "What is the key takeaway from Principles?",
        options: [
          "Use confidence instead of relevant experience",
          "Avoid discussing mistakes",
          "Record decision reasoning so later outcomes can improve the rule",
          "Keep decisions informal and undocumented",
        ],
        correctIndex: 2,
        explanation: "The summary emphasizes recording reasoning to support future learning.",
      },
    ],
  },
  {
    id: "the-hard-thing-about-hard-things",
    title: "The Hard Thing About Hard Things",
    author: "Ben Horowitz",
    category: "Business",
    palette: "emerald",
    overview:
      "Horowitz reflects on leading technology companies through crises, restructuring and high-stakes personnel decisions. He discusses communicating bad news, building management capacity and changing leadership style when circumstances demand it. The book focuses on decisions executives face when every available choice has a cost.",
    mechanism:
      "Horowitz distinguishes the leadership demands he associates with stable periods and those he associates with a crisis. A company that usually gives teams broad room for decisions may need tighter coordination around a short list of priorities when survival is at stake. His memoir also considers difficult personnel decisions and how people learn what a company values from what leaders do under pressure.",
    example:
      "If a product failure threatens a key customer relationship, leaders can assign clear responsibilities, communicate known facts and share a schedule for updates. Making a choice early still leaves room to adjust when better information arrives. The example illustrates how a crisis changes what timely leadership requires.",
    takeaway:
      "Address a difficult decision directly and explain its implications to the people affected.",
    quizzes: [
      {
        prompt: "What kinds of situations does Horowitz discuss?",
        options: [
          "Crises, restructuring and high-stakes personnel decisions in technology companies",
          "Daily habit routines and productivity systems",
          "Historical political negotiations only",
          "Personal investment choices",
        ],
        correctIndex: 0,
        explanation: "The book's summary centers on difficult leadership situations at technology companies.",
      },
      {
        prompt: "How may leadership change during a crisis?",
        options: [
          "Leaders should avoid making decisions",
          "The company should keep every routine unchanged",
          "A stable period always requires more control",
          "A company may need tighter coordination around a short list of priorities",
        ],
        correctIndex: 3,
        explanation: "The summary contrasts broad delegation with tighter focus when survival is at stake.",
      },
      {
        prompt: "What is a useful response to a product failure threatening a key customer?",
        options: [
          "Promise an outcome that is not known",
          "Assign responsibilities, share known facts and set update times",
          "Wait for complete certainty before communicating anything",
          "Blame the product team publicly",
        ],
        correctIndex: 1,
        explanation: "The example emphasizes clear ownership, factual communication and updates.",
      },
      {
        prompt: "Why should a difficult decision be addressed directly?",
        options: [
          "The decision will become easier if ignored",
          "Avoidance reduces uncertainty for everyone",
          "A direct explanation guarantees agreement",
          "People affected need to understand its implications",
        ],
        correctIndex: 3,
        explanation: "The key takeaway says to address hard decisions and explain what they mean to affected people.",
      },
      {
        prompt: "What does the example mean by choosing early while leaving room to adjust?",
        options: [
          "Ignore new facts after a choice",
          "Make a permanent decision without evidence",
          "Delay until no uncertainty remains",
          "Act on current information and revise when better information arrives",
        ],
        correctIndex: 3,
        explanation: "The summary supports timely decisions that can adapt as information improves.",
      },
      {
        prompt: "What can people learn about company values from leadership under pressure?",
        options: [
          "Whether a crisis can be avoided in the future",
          "Nothing about the company",
          "What leaders actually do in difficult situations",
          "Only what appears in written slogans",
        ],
        correctIndex: 2,
        explanation: "The summary notes that actions under pressure teach people what the company values.",
      },
    ],
  },
  {
    id: "never-split-the-difference",
    title: "Never Split the Difference",
    author: "Chris Voss with Tahl Raz",
    category: "Business",
    palette: "slate",
    overview:
      "Voss adapts negotiation techniques from his experience in hostage negotiation for everyday and business settings. He describes tactical empathy, summarizing another person's perspective and asking open-ended questions to understand constraints. The aim is to discover what matters before proposing or accepting an agreement.",
    mechanism:
      "Tactical empathy involves showing the other side you have understood how the situation looks to them. Labeling a concern, or summarizing it for confirmation, can make an unstated obstacle easier to discuss. The book also describes mirroring a few key words to invite elaboration and calibrated questions that ask how a problem could be handled.",
    example:
      "Suppose a supplier rejects a delivery date. The buyer can acknowledge that it sounds difficult to promise the date without a production slot and ask what could be shipped earlier. Once constraints are visible, the parties can discuss options. These tools aim to improve the information available before agreement.",
    takeaway:
      "Use a question that invites the other side to explain a practical constraint.",
    quizzes: [
      {
        prompt: "What is tactical empathy in Voss's approach?",
        options: [
          "Using emotional pressure to force a decision",
          "Agreeing to every request",
          "Hiding your own concerns",
          "Showing that you understand how the situation looks to the other side",
        ],
        correctIndex: 3,
        explanation: "The summary defines tactical empathy as demonstrating understanding of the other party's perspective.",
      },
      {
        prompt: "What can labeling or summarizing a concern accomplish?",
        options: [
          "Make an unstated obstacle easier to discuss",
          "Prevent the other side from speaking",
          "End the negotiation automatically",
          "Prove that the concern is unreasonable",
        ],
        correctIndex: 0,
        explanation: "The summary says naming or summarizing a concern can bring hidden constraints into discussion.",
      },
      {
        prompt: "What does mirroring a few key words aim to do?",
        options: [
          "Signal disagreement without explanation",
          "Replace open questions",
          "Invite the other person to elaborate",
          "Make the negotiation move faster by ending the conversation",
        ],
        correctIndex: 2,
        explanation: "Mirroring is described as a way to encourage the other side to say more.",
      },
      {
        prompt: "A supplier rejects a delivery date. Which calibrated question fits the example?",
        options: [
          "\u201cCan you admit we are right?\u201d",
          "\u201cWhy are you being difficult?\u201d",
          "\u201cWhat could be shipped earlier?\u201d",
          "\u201cWill you sign this now?\u201d",
        ],
        correctIndex: 2,
        explanation: "The question invites the supplier to explain options and constraints.",
      },
      {
        prompt: "Why ask about practical constraints before proposing an agreement?",
        options: [
          "It allows the buyer to ignore the supplier's needs",
          "It improves the information available for designing options",
          "It removes the need to listen",
          "It guarantees the other party will accept",
        ],
        correctIndex: 1,
        explanation: "The book's techniques aim to understand what matters before agreement.",
      },
      {
        prompt: "What is the key takeaway from Never Split the Difference?",
        options: [
          "Ask a question that helps the other side explain a practical constraint",
          "Make a proposal before asking questions",
          "Assume a rejection is final",
          "Accept the first offer to build trust",
        ],
        correctIndex: 0,
        explanation: "The summary's takeaway focuses on uncovering practical obstacles through questions.",
      },
    ],
  },
  {
    id: "the-48-laws-of-power",
    title: "The 48 Laws of Power",
    author: "Robert Greene",
    category: "Business",
    palette: "terracotta",
    overview:
      "Greene uses historical anecdotes to illustrate how people seek, maintain or lose power. Themes include reputation, timing, dependence and strategic presentation. The book offers an instrumental reading of social behavior, and its cases can be read to notice tactics and consider their consequences for trust.",
    mechanism:
      "Several of Greene's chapters examine how status depends on appearances, who needs whom and when an action becomes visible. The same tactic can have different consequences depending on the audience and institutional limits. Reading the cases together brings attention to costs such as damaged trust or escalating rivalry.",
    example:
      "For example, when an organization relies on one person to interpret a process, that person can gain influence even without formal authority. A manager can examine what creates the dependency, how others are affected and whether sharing knowledge would change the relationship. This applies the book's attention to power while considering what the local circumstances allow.",
    takeaway:
      "Observe how incentives, reputation and timing influence a power relationship.",
    quizzes: [
      {
        prompt: "What does Greene use historical anecdotes to illustrate?",
        options: [
          "How to set a household budget",
          "How people seek, maintain and lose power",
          "How to practice a new skill",
          "How to build a daily habit",
        ],
        correctIndex: 1,
        explanation: "The summary describes historical stories about strategies and shifts in power.",
      },
      {
        prompt: "Which themes are included in the book's discussion of power?",
        options: [
          "Saving, spending and investing",
          "Listening, needs and requests",
          "Attention, rest and reflection",
          "Reputation, timing, dependence and strategic presentation",
        ],
        correctIndex: 3,
        explanation: "These themes appear in the summary of The 48 Laws of Power.",
      },
      {
        prompt: "Why can the same tactic have different consequences?",
        options: [
          "Power tactics have one universal outcome",
          "Audience and institutional limits can change its effects",
          "Timing never matters",
          "Reputation is fixed permanently",
        ],
        correctIndex: 1,
        explanation: "The summary says consequences depend on audience and local constraints.",
      },
      {
        prompt: "A process depends on one employee's knowledge. What power dynamic might this create?",
        options: [
          "The process has no organizational effect",
          "The employee loses all influence",
          "The manager's role becomes irrelevant",
          "The employee may gain influence through others' dependence",
        ],
        correctIndex: 3,
        explanation: "The example shows how control of scarce knowledge can create influence without formal authority.",
      },
      {
        prompt: "What should a manager consider when examining that dependency?",
        options: [
          "Who is affected and whether sharing knowledge would change the relationship",
          "Whether to increase dependence permanently",
          "How to keep the information hidden",
          "How to remove all formal procedures",
        ],
        correctIndex: 0,
        explanation: "The example applies attention to dependency while considering organizational consequences.",
      },
      {
        prompt: "What is the key takeaway from The 48 Laws of Power?",
        options: [
          "Focus only on formal titles",
          "Assume every interaction is manipulation",
          "Ignore institutional constraints",
          "Notice how incentives, reputation and timing shape power relationships",
        ],
        correctIndex: 3,
        explanation: "The summary's takeaway is to observe these influences in context.",
      },
    ],
  },
  {
    id: "blue-ocean-strategy",
    title: "Blue Ocean Strategy",
    author: "W. Chan Kim and Ren\u00e9e Mauborgne",
    category: "Business",
    palette: "indigo",
    overview:
      "Kim and Mauborgne argue that companies can create new demand by rethinking which features and costs define an industry. Their value innovation approach examines what to eliminate, reduce, raise and create. The strategy canvas helps compare an existing industry's offerings with an alternative value curve.",
    mechanism:
      "The strategy canvas represents how businesses compete across important factors, such as price, service or convenience. Mapping existing offerings can show where firms make similar choices. Kim and Mauborgne suggest exploring noncustomers and asking which barriers keep them from using what is currently available.",
    example:
      "A team considering a repair service might discover that prospective customers avoid it because downtime and scheduling are unpredictable. It could investigate a simpler service with predictable slots and remove optional features customers rarely use. The concept of value innovation asks whether a different combination can improve value for buyers while controlling what the provider must spend.",
    takeaway:
      "Look for features buyers value and costly assumptions you can remove.",
    quizzes: [
      {
        prompt: "How does Blue Ocean Strategy propose creating new demand?",
        options: [
          "Copy the leading competitor's full product range",
          "Rethink the features and costs that define an industry",
          "Increase every feature regardless of cost",
          "Focus only on current customers' existing choices",
        ],
        correctIndex: 1,
        explanation: "The authors argue that companies can create demand by redefining value and cost factors.",
      },
      {
        prompt: "What does the strategy canvas compare?",
        options: [
          "A product's features against its cost alone",
          "Annual profit and employee count",
          "Competing offerings across factors such as price, service or convenience",
          "Customer satisfaction with company size",
        ],
        correctIndex: 2,
        explanation: "The canvas maps how existing businesses compete across important factors.",
      },
      {
        prompt: "What do the \u201celiminate, reduce, raise and create\u201d questions help a team examine?",
        options: [
          "Which features and costs to change in a new value offering",
          "How to copy existing industry standards",
          "How to avoid reviewing competitors",
          "How to increase prices across all products",
        ],
        correctIndex: 0,
        explanation: "The value-innovation approach uses these four questions to rethink the offering.",
      },
      {
        prompt: "Why investigate noncustomers?",
        options: [
          "To avoid learning about demand",
          "To confirm all current features are necessary",
          "To learn what barriers keep them from using current offerings",
          "To replace current customers with competitors",
        ],
        correctIndex: 2,
        explanation: "The summary recommends looking at noncustomers and understanding why they stay away.",
      },
      {
        prompt: "A repair service is avoided because scheduling is unpredictable. What could a team test?",
        options: [
          "More optional features and uncertain timing",
          "Higher prices without changing service",
          "A longer booking form",
          "Predictable appointment slots and removal of rarely valued features",
        ],
        correctIndex: 3,
        explanation: "The example combines a feature valued by buyers with removal of costly assumptions.",
      },
      {
        prompt: "What is value innovation trying to balance?",
        options: [
          "Low prices and maximum complexity",
          "Existing demand and less customer access",
          "More features with no regard for buyer needs",
          "Greater value for buyers with control of provider costs",
        ],
        correctIndex: 3,
        explanation: "The summary describes a different value combination that improves customer value while managing cost.",
      },
    ],
  },
  {
    id: "shoe-dog",
    title: "Shoe Dog",
    author: "Phil Knight",
    category: "Business",
    palette: "amber",
    overview:
      "Knight recounts Nike's early years, beginning with importing running shoes and moving through supplier disputes, cash pressures and rapid expansion. He describes how a close group of colleagues helped build the company while its financing and distribution remained uncertain. It is a founder's memoir about the experience of building a business under pressure.",
    mechanism:
      "The memoir follows Knight from selling imported shoes through supplier tensions and the development of Nike's own brand. The company repeatedly needs capital to buy inventory before collecting the proceeds from sales. Growth can therefore create an additional financing problem even when customers want the product.",
    example:
      "Knight also describes how an unusually committed group of colleagues shaped the company while working through limited resources and disagreements. A practical reading is to ask what growing demand forces a business to fund and where a supplier relationship leaves it exposed. The memoir gives details of evolving constraints from the perspective of an executive who was making decisions inside them.",
    takeaway:
      "Pay attention to cash, supplier relationships and team trust as a business grows.",
    quizzes: [
      {
        prompt: "What business pressures does Knight describe in Shoe Dog?",
        options: [
          "Supplier disputes, cash pressure and rapid expansion",
          "A stable company with no financing needs",
          "Only marketing decisions",
          "A household budget and retirement plan",
        ],
        correctIndex: 0,
        explanation: "The memoir follows Nike's early development amid supplier tensions, cash demands and growth.",
      },
      {
        prompt: "Why can growth create a financing problem even when customers want the product?",
        options: [
          "The company may need to buy inventory before receiving sales proceeds",
          "The company no longer needs distribution",
          "Growing demand always lowers costs immediately",
          "Customers pay suppliers directly",
        ],
        correctIndex: 0,
        explanation: "The summary explains that inventory must be financed before the money from sales arrives.",
      },
      {
        prompt: "What happened before Nike developed its own brand in the memoir?",
        options: [
          "The company began as a manufacturing plant",
          "Knight began by selling imported running shoes",
          "It started by selling sports clothing only",
          "It began as a public company",
        ],
        correctIndex: 1,
        explanation: "The summary says the early story begins with importing running shoes and later moves to Nike's own brand.",
      },
      {
        prompt: "Why did Knight's group of colleagues matter in the story?",
        options: [
          "They ensured every decision was easy",
          "They prevented supplier disputes",
          "They removed the need for financing",
          "They helped build the company while it faced limited resources and uncertainty",
        ],
        correctIndex: 3,
        explanation: "The summary highlights a committed team working through pressure and uncertainty.",
      },
      {
        prompt: "What should a growing business examine in relation to suppliers?",
        options: [
          "Why supplier terms never matter",
          "How to avoid reviewing cash needs",
          "Whether suppliers can replace customers",
          "Where a supplier relationship may leave it exposed",
        ],
        correctIndex: 3,
        explanation: "The summary recommends attention to supplier relationships as demand grows.",
      },
      {
        prompt: "What is the key takeaway from Shoe Dog?",
        options: [
          "Avoid building a committed team",
          "Focus only on brand recognition",
          "Assume growth removes cash pressure",
          "Watch cash, supplier relationships and team trust as a business expands",
        ],
        correctIndex: 3,
        explanation: "The summary's takeaway identifies cash, suppliers and team trust as important during growth.",
      },
    ],
  },
  {
    id: "mans-search-for-meaning",
    title: "Man's Search for Meaning",
    author: "Viktor E. Frankl",
    category: "Philosophy",
    palette: "emerald",
    overview:
      "Frankl writes about his imprisonment in Nazi concentration camps and introduces logotherapy, an approach centered on the human search for meaning. He discusses meaning through contribution, experience and the stance one takes toward unavoidable suffering. The book brings together personal testimony and a presentation of his therapeutic philosophy.",
    mechanism:
      "Frankl describes how imprisonment disrupted relationships, work and ordinary expectations. His testimony focuses on differences in how prisoners confronted circumstances imposed on them. In the discussion of logotherapy, he distinguishes finding meaning through work or deeds, through experiencing something or encountering someone, and through the attitude a person can take toward unavoidable suffering.",
    example:
      "These paths are presented as possibilities within concrete situations. A person facing a lasting change in circumstances might ask what responsibility remains, which relationship needs attention or how to act with dignity within current limits. The reflection is grounded in Frankl's account of meaning as something discovered in the demands and opportunities of a particular life.",
    takeaway:
      "Reflect on the responsibility or source of meaning available in a specific difficult situation.",
    quizzes: [
      {
        prompt: "What is logotherapy centered on in Man's Search for Meaning?",
        options: [
          "The human search for meaning",
          "The achievement of public status",
          "The removal of all suffering",
          "The pursuit of pleasure alone",
        ],
        correctIndex: 0,
        explanation: "The summary describes logotherapy as an approach centered on the search for meaning.",
      },
      {
        prompt: "Which three paths to meaning does Frankl discuss?",
        options: [
          "Memory, attention and reward",
          "Family, career and reputation only",
          "Work or deeds, experience or encounter, and one's attitude toward unavoidable suffering",
          "Money, status and leisure",
        ],
        correctIndex: 2,
        explanation: "The summary identifies contribution, experience and attitude toward unavoidable suffering.",
      },
      {
        prompt: "Why does the book include Frankl's concentration-camp testimony?",
        options: [
          "It proves all suffering has the same meaning",
          "It presents a general financial model",
          "It provides personal testimony alongside his therapeutic philosophy",
          "It separates his life from the discussion of meaning",
        ],
        correctIndex: 2,
        explanation: "The book brings together Frankl's experience and his account of logotherapy.",
      },
      {
        prompt: "A person faces a lasting change in circumstances. What reflection fits the summary?",
        options: [
          "What responsibility or relationship remains within reach?",
          "Which goal can be abandoned without thought?",
          "How can every difficulty be removed?",
          "How can the past be restored exactly?",
        ],
        correctIndex: 0,
        explanation: "The example asks what responsibility, relationship or dignified action remains possible.",
      },
      {
        prompt: "How does the summary characterize meaning in a difficult situation?",
        options: [
          "It can be found in the demands and possibilities of a specific life",
          "It can be postponed until circumstances are ideal",
          "It is the same for everyone",
          "It depends only on success",
        ],
        correctIndex: 0,
        explanation: "Frankl's account presents meaning as grounded in particular situations and responsibilities.",
      },
      {
        prompt: "What is the key takeaway from Man's Search for Meaning?",
        options: [
          "Compare your situation with another person's",
          "Assume suffering has no meaning",
          "Reflect on the responsibility or meaning available in a specific difficulty",
          "Wait for circumstances to change before acting",
        ],
        correctIndex: 2,
        explanation: "The summary invites readers to look for a source of meaning or responsibility within the situation.",
      },
    ],
  },
  {
    id: "meditations",
    title: "Meditations",
    author: "Marcus Aurelius",
    category: "Philosophy",
    palette: "slate",
    overview:
      "These private reflections apply Stoic ideas to duties, frustrations, mortality and conduct toward others. Marcus repeatedly examines what depends on his judgment and choices and how to act fairly while conditions change. The entries read as reminders he wrote for himself during a life of public responsibility.",
    mechanism:
      "Marcus often reminds himself that an event and his judgment of it can be examined separately. He tries to respond to difficult people with restraint and to maintain his obligations to the wider community. His reflections on the brevity of life give urgency to acting well in the present.",
    example:
      "If a colleague speaks sharply, the first impressions might include anger or an assumption of disrespect. Marcus's approach invites an examination of those impressions and a deliberate next action, such as clarifying a decision without escalating the exchange. The exercise moves from an event outside one's direction to a response one can choose.",
    takeaway:
      "Separate your judgment and conduct from events you cannot direct.",
    quizzes: [
      {
        prompt: "What do Marcus Aurelius's reflections ask him to examine?",
        options: [
          "How to control changing conditions",
          "How to avoid every public responsibility",
          "What depends on his judgment and choices",
          "What other people must do",
        ],
        correctIndex: 2,
        explanation: "The summary describes attention to judgment, chosen conduct and duties.",
      },
      {
        prompt: "How should an event and a judgment of it be treated in the Stoic reflection?",
        options: [
          "They are always identical",
          "They can be examined separately",
          "Events never affect emotions",
          "Judgment should be accepted as fact",
        ],
        correctIndex: 1,
        explanation: "Marcus's reflections separate an event from the interpretation placed on it.",
      },
      {
        prompt: "A colleague speaks sharply. What response fits the example?",
        options: [
          "Assume disrespect and respond sharply",
          "Treat the first emotion as proof of intent",
          "Examine the first impression and clarify the issue without escalating",
          "Avoid all future collaboration",
        ],
        correctIndex: 2,
        explanation: "The example recommends choosing a deliberate response rather than escalating from an initial impression.",
      },
      {
        prompt: "Why does Marcus reflect on the brevity of life?",
        options: [
          "To make frustrations seem permanent",
          "To avoid duties to others",
          "To encourage acting well in the present",
          "To predict future events",
        ],
        correctIndex: 2,
        explanation: "The summary says mortality gives urgency to present conduct.",
      },
      {
        prompt: "What does Meditations say about duties to the wider community?",
        options: [
          "Accept every demand without judgment",
          "Ignore community concerns",
          "Maintain obligations and act fairly toward others",
          "Let others make all decisions",
        ],
        correctIndex: 2,
        explanation: "The summary notes Marcus's attention to fairness and obligations to the community.",
      },
      {
        prompt: "What is the key takeaway from Meditations?",
        options: [
          "Avoid responsibility when conditions change",
          "Separate chosen judgment and conduct from events you cannot direct",
          "Control every event through effort",
          "Respond immediately to every frustration",
        ],
        correctIndex: 1,
        explanation: "The takeaway distinguishes what one can choose from what lies outside one's control.",
      },
    ],
  },
  {
    id: "the-daily-stoic",
    title: "The Daily Stoic",
    author: "Ryan Holiday and Stephen Hanselman",
    category: "Philosophy",
    palette: "terracotta",
    overview:
      "The authors organize a year of short readings around translated passages from Stoic thinkers and contemporary reflections. The entries return to judgment, action and accepting limits on control. The daily format is designed for working through philosophical ideas in the context of ordinary decisions.",
    mechanism:
      "The calendar structure gives a reader repeated chances to revisit how one sees a situation, how one acts and how one endures what cannot be directed. The authors draw readings from figures such as Epictetus, Seneca and Marcus Aurelius, then explain ways to bring the ideas into an ordinary day.",
    example:
      "For example, after reading about judgments, you can identify one difficulty and distinguish an observation from your reaction to it. A later reading about action may prompt a practical step. The short format works because it can be paired with a question or a decision the reader revisits afterward.",
    takeaway:
      "Use a short reflection to identify one choice you can make differently today.",
    quizzes: [
      {
        prompt: "How is The Daily Stoic organized?",
        options: [
          "A chronological biography of one Stoic thinker",
          "A year of short readings with translations and contemporary reflections",
          "A series of long academic essays",
          "A list of investment rules",
        ],
        correctIndex: 1,
        explanation: "The summary describes a year-long calendar of brief readings and reflections.",
      },
      {
        prompt: "Which Stoic themes recur in the book?",
        options: [
          "Persuasion, authority and scarcity",
          "Habit cues, rewards and identity",
          "Wealth, status and competition",
          "Judgment, action and accepting limits on control",
        ],
        correctIndex: 3,
        explanation: "The summary identifies judgment, action and acceptance of what cannot be controlled.",
      },
      {
        prompt: "What can a reader do after a reading about judgment?",
        options: [
          "Separate an observation from their reaction to a difficulty",
          "Wait until the end of the year to reflect",
          "Ignore the day's events",
          "Make a permanent rule for every situation",
        ],
        correctIndex: 0,
        explanation: "The example asks the reader to distinguish what happened from their own interpretation.",
      },
      {
        prompt: "Why can the short format be practical?",
        options: [
          "It can be paired with an ordinary decision or question that day",
          "It removes the need to apply ideas",
          "It covers every question in depth at once",
          "It guarantees philosophical agreement",
        ],
        correctIndex: 0,
        explanation: "The daily format connects short reflection with current decisions.",
      },
      {
        prompt: "Which Stoic thinkers are mentioned as sources?",
        options: [
          "Confucius, Laozi and Mencius",
          "Plato, Aristotle and Socrates only",
          "Epictetus, Seneca and Marcus Aurelius",
          "Kant, Hume and Descartes",
        ],
        correctIndex: 2,
        explanation: "The summary names these Stoic authors as sources for the readings.",
      },
      {
        prompt: "What is the key takeaway from The Daily Stoic?",
        options: [
          "Wait for a major life change to practice philosophy",
          "Focus only on what others can change",
          "Use a short reflection to choose one action differently today",
          "Read without connecting the idea to a decision",
        ],
        correctIndex: 2,
        explanation: "The takeaway is to use reflection in an immediate, ordinary choice.",
      },
    ],
  },
  {
    id: "the-four-agreements",
    title: "The Four Agreements",
    author: "Don Miguel Ruiz with Janet Mills",
    category: "Philosophy",
    palette: "indigo",
    overview:
      "Ruiz presents four commitments within his interpretation of Toltec wisdom. They concern speaking with care, avoiding the personalization of others' actions, checking assumptions and doing one's best as circumstances allow. The book links these commitments to ways people can reconsider inherited beliefs and repeated conflicts.",
    mechanism:
      "Ruiz frames the agreements as ways to reconsider learned expectations. Care with words includes how you speak about yourself and others. Taking less personally means checking how far another person's reaction reflects their own perspective. Asking questions helps replace unsupported assumptions, while doing your best allows effort to vary with circumstances.",
    example:
      "A person who receives a brusque message can ask what the sender intended, explain the effect of the wording and decide what they can do with the information. The example applies several agreements at once. It also shows how a small change in speech can create room to clarify a relationship before a dispute grows.",
    takeaway:
      "Ask for clarification when you are tempted to act on an assumption about someone else.",
    quizzes: [
      {
        prompt: "What are the four agreements about in Ruiz's summary?",
        options: [
          "Planning, action, review and reward",
          "Careful speech, not personalizing others' actions, checking assumptions and doing one's best",
          "Work, rest, exercise and learning",
          "Money, saving, spending and investing",
        ],
        correctIndex: 1,
        explanation: "The summary lists the four commitments in these plain terms.",
      },
      {
        prompt: "What does \u201ctaking less personally\u201d involve?",
        options: [
          "Responding to every comment with anger",
          "Assuming every criticism is accurate",
          "Recognizing that another person's reaction may reflect their own perspective",
          "Ignoring all feedback",
        ],
        correctIndex: 2,
        explanation: "The summary says another person's response may come from their own viewpoint.",
      },
      {
        prompt: "Why ask for clarification when tempted to act on an assumption?",
        options: [
          "It avoids discussing the relationship",
          "It can replace unsupported guesses with information",
          "It makes every message kind",
          "It proves the other person is wrong",
        ],
        correctIndex: 1,
        explanation: "The example recommends asking what was intended before responding to an assumed meaning.",
      },
      {
        prompt: "Someone receives a brusque message. What could they do next?",
        options: [
          "Share the message widely before replying",
          "Assume hostility and retaliate",
          "Ask what the sender intended and explain the effect of the wording",
          "Stop communicating without explanation",
        ],
        correctIndex: 2,
        explanation: "The example uses clarification and a calm description of impact.",
      },
      {
        prompt: "What does \u201cdoing your best\u201d allow for?",
        options: [
          "Avoiding all responsibilities",
          "A fixed level of effort every day",
          "Expecting perfect outcomes",
          "Effort to vary with circumstances",
        ],
        correctIndex: 3,
        explanation: "The summary says doing one's best acknowledges that circumstances affect effort.",
      },
      {
        prompt: "What is the key takeaway from The Four Agreements?",
        options: [
          "Ask for clarification before acting on assumptions about someone else",
          "Avoid careful speech when upset",
          "Treat every reaction as a personal attack",
          "Assume that effort must always be identical",
        ],
        correctIndex: 0,
        explanation: "The summary's takeaway is to clarify rather than act on an unsupported interpretation.",
      },
    ],
  },
  {
    id: "the-art-of-happiness",
    title: "The Art of Happiness",
    author: "The Dalai Lama and Howard C. Cutler",
    category: "Philosophy",
    palette: "amber",
    overview:
      "Cutler's conversations with the Dalai Lama explore Buddhist perspectives on happiness, compassion and suffering. Cutler adds examples and observations from his experience as a psychiatrist. The book presents happiness as connected with mental habits and relationships that can be cultivated over time.",
    mechanism:
      "The conversations distinguish passing pleasure from a more durable approach to happiness. The Dalai Lama describes training attention and responses over time and gives compassion a central role. Cutler asks how these ideas apply to ordinary work, relationships and difficulties and adds examples drawn from psychiatry.",
    example:
      "Imagine receiving a harsh comment during a conversation. A reader could identify their first reaction, consider what may be causing the other person's distress and choose a response that addresses the issue without escalating it. This exercise connects inner training with the way someone treats others, a recurring focus of the book.",
    takeaway:
      "Practice looking at a situation from another person's point of view before reacting.",
    quizzes: [
      {
        prompt: "Which perspectives do Cutler's conversations with the Dalai Lama explore?",
        options: [
          "Buddhist views of happiness, compassion and suffering",
          "Economic theories of wealth",
          "Attachment theory in romance",
          "Stoic accounts of workplace leadership",
        ],
        correctIndex: 0,
        explanation: "The summary describes Buddhist perspectives on happiness, compassion and suffering.",
      },
      {
        prompt: "How does the summary distinguish passing pleasure from durable happiness?",
        options: [
          "Durable happiness comes only from achievement",
          "They are treated as identical",
          "Passing pleasure requires compassion",
          "Durable happiness is linked to mental habits cultivated over time",
        ],
        correctIndex: 3,
        explanation: "The summary says happiness involves habits and relationships that can be developed over time.",
      },
      {
        prompt: "What role does compassion have in the book's discussion?",
        options: [
          "It replaces attention training",
          "It prevents people from addressing problems",
          "It is relevant only to formal therapy",
          "It is central to a lasting approach to happiness",
        ],
        correctIndex: 3,
        explanation: "Compassion is described as a central theme in the conversations.",
      },
      {
        prompt: "After receiving a harsh comment, what might a reader consider before reacting?",
        options: [
          "How to avoid all future conversations",
          "How to win the exchange",
          "Whether the comment should be repeated to others",
          "What may be causing the other person's distress",
        ],
        correctIndex: 3,
        explanation: "The example asks the reader to consider another person's situation while responding to the issue.",
      },
      {
        prompt: "What does Cutler contribute to the book?",
        options: [
          "A translation of Stoic texts",
          "Examples and observations from his psychiatric experience",
          "A financial planning system",
          "A set of fictional characters",
        ],
        correctIndex: 1,
        explanation: "Cutler adds examples drawn from his work as a psychiatrist.",
      },
      {
        prompt: "What is the key takeaway from The Art of Happiness?",
        options: [
          "Consider the other person's point of view before reacting",
          "Avoid training attention",
          "Assume another person's distress excuses every action",
          "Treat happiness as a passing pleasure only",
        ],
        correctIndex: 0,
        explanation: "The summary asks readers to look from another person's perspective before responding.",
      },
    ],
  },
  {
    id: "the-untethered-soul",
    title: "The Untethered Soul",
    author: "Michael A. Singer",
    category: "Philosophy",
    palette: "emerald",
    overview:
      "Singer discusses the experience of observing thoughts, emotions and the internal flow of commentary. He asks readers to notice when they identify with a particular mental event and hold tightly to it. The spiritual framework emphasizes awareness and letting experiences pass without building a life around avoiding them.",
    mechanism:
      "Singer uses the idea of an inner voice to draw attention to commentary that can continue through ordinary situations. Observing the voice creates a distinction between an experience and the awareness of it. He also describes how holding on to a past event or resisting a present feeling can organize future choices around avoiding discomfort.",
    example:
      "For example, an unwelcome email may prompt an immediate impulse to defend yourself. Notice the thought and the intensity of the reaction, then return to what the email actually asks. That gap may help you choose whether or when to reply. The example illustrates the book's interest in giving experiences room to pass.",
    takeaway:
      "Notice an internal reaction and create space before acting on it.",
    quizzes: [
      {
        prompt: "What does Singer ask readers to observe?",
        options: [
          "A fixed set of personality categories",
          "Other people's intentions only",
          "Thoughts, emotions and the internal flow of commentary",
          "Daily output and performance",
        ],
        correctIndex: 2,
        explanation: "The summary focuses on observing thoughts, emotions and inner commentary.",
      },
      {
        prompt: "What distinction can observing the inner voice create?",
        options: [
          "A difference between memory and fact",
          "A distinction between work and leisure",
          "A distinction between an experience and awareness of it",
          "A difference between desire and money",
        ],
        correctIndex: 2,
        explanation: "The summary says observing the inner voice separates the experience from awareness of that experience.",
      },
      {
        prompt: "How can holding on to a past event affect choices?",
        options: [
          "It removes emotional reactions",
          "It may organize future behavior around avoiding discomfort",
          "It prevents thoughts from arising",
          "It improves every future decision automatically",
        ],
        correctIndex: 1,
        explanation: "The summary says resistance and holding on can shape future choices around avoidance.",
      },
      {
        prompt: "An unwelcome email triggers an urge to defend yourself. What does the example suggest?",
        options: [
          "Assume the sender intended harm",
          "Ignore the email permanently",
          "Send an immediate reply to relieve tension",
          "Notice the reaction and return attention to what the email asks",
        ],
        correctIndex: 3,
        explanation: "The example creates space by observing the internal response before deciding whether to reply.",
      },
      {
        prompt: "What is the purpose of letting experiences pass without building life around avoiding them?",
        options: [
          "To eliminate all thoughts",
          "To deny feelings",
          "To avoid every difficult interaction",
          "To make choices less governed by resistance to discomfort",
        ],
        correctIndex: 3,
        explanation: "Singer's framework emphasizes awareness rather than organizing life around avoiding inner experiences.",
      },
      {
        prompt: "What is the key takeaway from The Untethered Soul?",
        options: [
          "Notice a reaction and create space before acting",
          "Avoid all uncomfortable experiences",
          "Respond before understanding the situation",
          "Treat every thought as a command",
        ],
        correctIndex: 0,
        explanation: "The summary recommends awareness and a pause between reaction and action.",
      },
    ],
  },
  {
    id: "a-new-earth",
    title: "A New Earth",
    author: "Eckhart Tolle",
    category: "Philosophy",
    palette: "slate",
    overview:
      "Tolle describes the ego as an identity formed around thoughts, roles and possessions. He also uses the term pain-body for recurring emotional patterns within his spiritual framework. The book proposes paying close attention to present experience and how identification with a self-image affects conflict and choices.",
    mechanism:
      "Tolle describes how identifying with a job, belief or social status can make criticism feel like a threat to the whole self. He also proposes the pain-body as a way of talking about recurring emotional reactions that seem to draw energy from familiar grievances. He emphasizes recognizing these patterns as they happen.",
    example:
      "Suppose a professional suggestion is rejected and your attention immediately shifts to defending your competence. You can notice that impulse and ask what the objection was about. In the book's terms, becoming aware of identification creates room for a different response. A revised proposal can then address the objection rather than trying to restore an image.",
    takeaway:
      "Notice when defending an image of yourself is driving a conversation.",
    quizzes: [
      {
        prompt: "How does Tolle describe ego in A New Earth?",
        options: [
          "A biological reflex that cannot be noticed",
          "A financial goal",
          "An identity formed around thoughts, roles and possessions",
          "A set of communication preferences",
        ],
        correctIndex: 2,
        explanation: "The summary defines ego as an identity built around thoughts, roles and possessions.",
      },
      {
        prompt: "What is the pain-body in the summary?",
        options: [
          "A physical injury caused by stress",
          "A term for recurring emotional patterns in Tolle's spiritual framework",
          "A method for managing a schedule",
          "A kind of social role",
        ],
        correctIndex: 1,
        explanation: "The book uses pain-body to describe recurring emotional reactions within its spiritual framework.",
      },
      {
        prompt: "Why might criticism of a job role feel like a threat to the whole self?",
        options: [
          "The role determines every decision",
          "The feedback is always unfair",
          "A person may identify their self-image with that role",
          "All criticism is a personal attack",
        ],
        correctIndex: 2,
        explanation: "The summary explains that identification with a role can make criticism feel like a threat to identity.",
      },
      {
        prompt: "A professional suggestion is rejected and someone wants to defend their competence. What can they do?",
        options: [
          "Argue that their competence is being attacked",
          "Notice the impulse and ask what the objection was about",
          "Seek praise before addressing the issue",
          "Dismiss the suggestion without review",
        ],
        correctIndex: 1,
        explanation: "The example says awareness of identification can create room to respond to the actual objection.",
      },
      {
        prompt: "How can awareness of an emotional pattern change a conversation?",
        options: [
          "It can make room for a response that addresses the issue rather than the self-image",
          "It guarantees the other person agrees",
          "It proves the pattern is permanent",
          "It removes the need to listen",
        ],
        correctIndex: 0,
        explanation: "Noticing the impulse helps redirect attention from defending an image to considering the objection.",
      },
      {
        prompt: "What is the key takeaway from A New Earth?",
        options: [
          "Notice when self-image defense is driving a conversation",
          "Protect roles and status at all costs",
          "Ignore emotional patterns",
          "Treat every disagreement as an attack",
        ],
        correctIndex: 0,
        explanation: "The summary advises recognizing when identity defense is shaping the exchange.",
      },
    ],
  },
  {
    id: "the-power-of-now",
    title: "The Power of Now",
    author: "Eckhart Tolle",
    category: "Philosophy",
    palette: "terracotta",
    overview:
      "Tolle uses a question-and-answer format to discuss presence, awareness and identification with thought. His spiritual teaching asks readers to notice how repeatedly dwelling on the past or anticipating the future can dominate current experience. He offers practices focused on observing thought and attending to what is happening now.",
    mechanism:
      "Tolle asks readers to recognize when thought repeatedly pulls attention into remembered or imagined situations. Planning has a practical place, and repetitive preoccupation can continue after there is no immediate step to take. He recommends using bodily sensation, breathing and observation of thoughts to return attention to current experience.",
    example:
      "A person anticipating a difficult meeting can set aside time to prepare, write down the next action and notice when the same prediction begins playing again. Feeling the feet against the floor is one way to bring attention to the current moment. The exercise illustrates the book's distinction between using thought and continuously being absorbed by it.",
    takeaway:
      "Bring attention to a current sensory experience when caught in repetitive thought.",
    quizzes: [
      {
        prompt: "What does Tolle ask readers to notice in The Power of Now?",
        options: [
          "Whether others agree with them",
          "How to plan every hour in detail",
          "When attention is dominated by thoughts of past or future",
          "Only what happened yesterday",
        ],
        correctIndex: 2,
        explanation: "The summary focuses on presence and noticing when thought pulls attention away from current experience.",
      },
      {
        prompt: "Does the book reject planning?",
        options: [
          "Yes; all thoughts about the future are harmful",
          "No; it distinguishes useful planning from repetitive preoccupation",
          "Yes; only breathing is permitted",
          "No; it says every thought should be followed",
        ],
        correctIndex: 1,
        explanation: "The summary states that planning has a practical place, while repetitive thought may continue without an action.",
      },
      {
        prompt: "Which practice can return attention to the present?",
        options: [
          "Avoid observing thoughts",
          "Repeat the same worry silently",
          "Predict every possible outcome",
          "Notice bodily sensation or breathing",
        ],
        correctIndex: 3,
        explanation: "The summary lists bodily sensation, breathing and thought observation as ways to return to present experience.",
      },
      {
        prompt: "Someone worries about a difficult meeting. What plan follows the example?",
        options: [
          "Wait for the meeting to end before thinking",
          "Avoid all preparation",
          "Rehearse the worst outcome without stopping",
          "Prepare and write the next action, then notice repetitive prediction",
        ],
        correctIndex: 3,
        explanation: "The example distinguishes practical preparation from repeated worry and uses sensory attention to return to now.",
      },
      {
        prompt: "What does feeling the feet against the floor illustrate?",
        options: [
          "A method for predicting a reaction",
          "A way to change the past",
          "Avoiding the meeting entirely",
          "Using a sensory experience to anchor attention in the current moment",
        ],
        correctIndex: 3,
        explanation: "The example uses bodily sensation as a present-moment anchor.",
      },
      {
        prompt: "What is the key takeaway from The Power of Now?",
        options: [
          "Use a current sensory experience when caught in repetitive thought",
          "Treat every thought as a fact",
          "Ignore the present while solving the past",
          "Avoid all future planning",
        ],
        correctIndex: 0,
        explanation: "The summary's takeaway is to return attention to current sensory experience.",
      },
    ],
  },
  {
    id: "tuesdays-with-morrie",
    title: "Tuesdays with Morrie",
    author: "Mitch Albom",
    category: "Philosophy",
    palette: "indigo",
    overview:
      "Albom recounts reconnecting with his former professor Morrie Schwartz, who is living with ALS. Their Tuesday visits become conversations about family, love, aging, work and facing death. The memoir uses their changing relationship to examine which commitments deserve a person's limited time.",
    mechanism:
      "Albom contrasts his busy professional life with Morrie's willingness to discuss dependency, changing abilities and the value of close relationships. The visits give the two men a way to examine habits and expectations Albom had rarely questioned. As Morrie's illness progresses, their conversations become an example of the kind of attention they discuss.",
    example:
      "One practical question raised by the memoir is whether the calendar reflects the people and commitments a person says matter most. Setting time aside for a visit can express a priority that would otherwise stay abstract. The story gives this insight force by showing both men returning to the conversation as their time grows shorter.",
    takeaway:
      "Make room now for the relationships you would most miss later.",
    quizzes: [
      {
        prompt: "What is the setting of Albom's memoir with Morrie?",
        options: [
          "A series of childhood letters",
          "Tuesday conversations with his former professor, who has ALS",
          "A journey through ancient history",
          "A professional seminar on business leadership",
        ],
        correctIndex: 1,
        explanation: "The summary describes weekly visits with Morrie Schwartz while he is living with ALS.",
      },
      {
        prompt: "Which topics do Morrie and Albom discuss?",
        options: [
          "Marketing, investment and leadership",
          "Family, love, aging, work and facing death",
          "Habits, schedules and productivity only",
          "Politics and international relations",
        ],
        correctIndex: 1,
        explanation: "These topics are named in the summary of their conversations.",
      },
      {
        prompt: "What does the memoir contrast in Albom's life?",
        options: [
          "Two business ventures",
          "A teacher's career with a student's schoolwork only",
          "Two financial plans",
          "A busy professional life with Morrie's attention to relationships and changing abilities",
        ],
        correctIndex: 3,
        explanation: "The summary contrasts Albom's work-focused life with Morrie's reflections and relationships.",
      },
      {
        prompt: "What practical question does the memoir raise about a calendar?",
        options: [
          "Does it contain enough work hours?",
          "Does it include only urgent tasks?",
          "Does it reflect the people and commitments one says matter most?",
          "Does it avoid all leisure?",
        ],
        correctIndex: 2,
        explanation: "The summary suggests using the calendar to see whether priorities receive real time.",
      },
      {
        prompt: "Why does setting aside time for a visit matter in the example?",
        options: [
          "It removes the need for conversation",
          "It makes all other commitments unimportant",
          "It guarantees that loss will not occur",
          "It turns a relationship priority into an action",
        ],
        correctIndex: 3,
        explanation: "A scheduled visit expresses an abstract priority through a concrete choice.",
      },
      {
        prompt: "What is the key takeaway from Tuesdays with Morrie?",
        options: [
          "Wait until time is abundant to visit people",
          "Avoid discussing aging and loss",
          "Treat work as the only reliable priority",
          "Make room now for relationships you would miss later",
        ],
        correctIndex: 3,
        explanation: "The summary emphasizes prioritizing important relationships while time remains.",
      },
    ],
  },
  {
    id: "ikigai",
    title: "Ikigai",
    author: "H\u00e9ctor Garc\u00eda and Francesc Miralles",
    category: "Philosophy",
    palette: "amber",
    overview:
      "The authors explore ikigai as a reason for living through conversations, observations and reflections that include residents of Okinawa. They discuss daily purpose, community ties, staying active and becoming absorbed in meaningful activities. The book uses these ideas to invite reflection on what gives ordinary days value.",
    mechanism:
      "The book considers purpose through more than a career. Daily crafts, contributing to a group and keeping contact with friends can all give someone a reason to look forward to tomorrow. The authors also discuss flow, the experience of becoming absorbed in an activity, as a way to reflect on what draws steady attention.",
    example:
      "A reader might list a few ordinary activities they keep returning to and notice which combine enjoyment, attention and a sense of contribution. Sharing a skill with a neighbor or caring for a community garden could fit the inquiry. The authors' examples draw on their observations in Japan, with particular attention to Okinawa.",
    takeaway:
      "Identify an activity or relationship that gives a regular day a sense of purpose. Book reference",
    quizzes: [
      {
        prompt: "How do Garc\u00eda and Miralles explore ikigai?",
        options: [
          "As a reason for living through observations and reflections, including in Okinawa",
          "As a financial investment strategy",
          "As a medical diagnosis",
          "As a fixed career choice",
        ],
        correctIndex: 0,
        explanation: "The summary describes ikigai as a reason for living and draws on conversations and observations in Okinawa.",
      },
      {
        prompt: "What can give ordinary days a sense of purpose besides a career?",
        options: [
          "Large achievements alone",
          "Daily crafts, contributing to a group and staying connected with friends",
          "Only professional promotion",
          "Public recognition",
        ],
        correctIndex: 1,
        explanation: "The summary says purpose can come through everyday activities and relationships.",
      },
      {
        prompt: "What is flow in the summary?",
        options: [
          "Avoiding activity until a goal is set",
          "A method for managing conflict",
          "A financial stream of income",
          "Becoming absorbed in an activity",
        ],
        correctIndex: 3,
        explanation: "The book discusses flow as deep absorption in an activity.",
      },
      {
        prompt: "What might a reader examine to understand what gives a regular day value?",
        options: [
          "Activities combining enjoyment, attention and contribution",
          "How often other people praise them",
          "Only tasks that are difficult",
          "Only activities that produce income",
        ],
        correctIndex: 0,
        explanation: "The example asks readers to notice repeated activities that bring enjoyment, focus and contribution.",
      },
      {
        prompt: "What role do community ties play in the summary?",
        options: [
          "They matter only in old age",
          "They replace individual interests",
          "They are unrelated to well-being",
          "They can contribute to daily purpose and connection",
        ],
        correctIndex: 3,
        explanation: "Community relationships are included among the sources of a meaningful daily life.",
      },
      {
        prompt: "What is the key takeaway from Ikigai?",
        options: [
          "Find an activity or relationship that gives regular days purpose",
          "Wait for one career to provide all meaning",
          "Avoid community involvement",
          "Focus only on rare major experiences",
        ],
        correctIndex: 0,
        explanation: "The summary's takeaway concerns ordinary sources of purpose.",
      },
    ],
  },
  {
    id: "the-charisma-myth",
    title: "The Charisma Myth",
    author: "Olivia Fox Cabane",
    category: "Psychology",
    palette: "emerald",
    overview:
      "Cabane presents charisma as a set of behaviors people can practice. Her framework combines presence, power and warmth, and she uses exercises to show how attention, posture and interpretation of discomfort can affect an interaction. She also describes different styles that place more emphasis on one dimension than another.",
    mechanism:
      "Cabane gives presence, power and warmth different jobs. Presence means attending to the person and moment. Power involves conveying a capacity to affect the situation, while warmth communicates goodwill. The right combination can depend on the setting, because an impression of authority feels different when people also believe you are listening.",
    example:
      "A person preparing to lead a meeting can decide on the purpose, put away distractions and acknowledge a concern before proposing a decision. Physical discomfort or worry can interrupt attention and make listening harder. Cabane's exercises give readers things to practice while they notice what changes in a conversation.",
    takeaway:
      "Give the person in front of you your full attention before trying to make an impression.",
    quizzes: [
      {
        prompt: "Which three qualities form Cabane's charisma framework?",
        options: [
          "Presence, power and warmth",
          "Interest, practice and purpose",
          "Observation, feeling and need",
          "Confidence, persuasion and authority",
        ],
        correctIndex: 0,
        explanation: "The summary identifies presence, power and warmth as the framework's dimensions.",
      },
      {
        prompt: "What does presence mean in the framework?",
        options: [
          "Communicating goodwill only",
          "Showing that you can control a situation",
          "Attending to the person and moment",
          "Speaking more than others",
        ],
        correctIndex: 2,
        explanation: "Presence is described as attention to the person and current interaction.",
      },
      {
        prompt: "What does warmth communicate?",
        options: [
          "Authority",
          "Urgency",
          "Goodwill",
          "Expertise",
        ],
        correctIndex: 2,
        explanation: "The summary says warmth communicates goodwill.",
      },
      {
        prompt: "A person leads a meeting by putting away distractions and acknowledging a concern. What is this practicing?",
        options: [
          "A technique for increasing meeting length",
          "Power without attention",
          "Presence and warmth before proposing a decision",
          "A way to avoid making a decision",
        ],
        correctIndex: 2,
        explanation: "The example combines attention to the moment with recognition of another person's concern.",
      },
      {
        prompt: "Why should the balance of presence, power and warmth fit the setting?",
        options: [
          "An impression of authority works differently when people also need to feel heard",
          "Each quality has the same effect everywhere",
          "Warmth should always be excluded",
          "Presence removes the need to communicate",
        ],
        correctIndex: 0,
        explanation: "The summary explains that the right combination depends on context.",
      },
      {
        prompt: "What is the key takeaway from The Charisma Myth?",
        options: [
          "Use authority in every interaction",
          "Ignore discomfort during conversation",
          "Focus on making an impression before listening",
          "Give the person in front of you your full attention",
        ],
        correctIndex: 3,
        explanation: "The takeaway emphasizes presence before impression management.",
      },
    ],
  },
  {
    id: "presence",
    title: "Presence",
    author: "Amy Cuddy",
    category: "Psychology",
    palette: "slate",
    overview:
      "Cuddy explores how people can remain engaged and express their abilities under pressure. She discusses authenticity, self-affirmation and the relationship she proposes between physical behavior and subjective confidence. The book uses stories from challenging situations such as interviews and presentations.",
    mechanism:
      "Cuddy is interested in how people behave when they become preoccupied with being judged. A person can spend so much attention managing an impression that they lose contact with their reasons for being there. Cuddy discusses self-affirmation as reflecting on a value central to one's identity and connects it to being able to engage more openly.",
    example:
      "For example, an interview candidate can recall why good craftsmanship matters to them, then describe an actual repair they handled and what they learned. This grounds the answer in an experience they can discuss with confidence. The example emphasizes preparation and authenticity within the book's wider discussion of how the body and mind may interact.",
    takeaway:
      "Before a difficult conversation, recall a value or strength you want your behavior to reflect. Book reference",
    quizzes: [
      {
        prompt: "What does Cuddy explore in Presence?",
        options: [
          "Staying engaged and expressing abilities under pressure",
          "How to eliminate all anxiety",
          "A communication script for networking",
          "A fixed personality test for introversion",
        ],
        correctIndex: 0,
        explanation: "The summary describes engagement and expressing one's abilities in challenging situations.",
      },
      {
        prompt: "What is self-affirmation in the summary?",
        options: [
          "Reflecting on a value central to one's identity",
          "Listing every possible outcome",
          "Avoiding all performance feedback",
          "Repeating praise from other people",
        ],
        correctIndex: 0,
        explanation: "The summary describes selfaffirmation as recalling a personally important value.",
      },
      {
        prompt: "Why might impression management interfere with performance?",
        options: [
          "It guarantees authenticity",
          "It improves listening automatically",
          "It can pull attention away from the reason one is present",
          "It prevents judgment from occurring",
        ],
        correctIndex: 2,
        explanation: "The summary says preoccupation with being judged can reduce engagement with the task.",
      },
      {
        prompt: "An interview candidate recalls why craftsmanship matters and describes a repair they handled. What does this illustrate?",
        options: [
          "Using another person's opinion as a script",
          "Making a claim without evidence",
          "Avoiding preparation",
          "Using a personal value and concrete experience to speak authentically",
        ],
        correctIndex: 3,
        explanation: "The example grounds an answer in a personally meaningful value and real work.",
      },
      {
        prompt: "What kind of claim about body and confidence does the summary attribute to Cuddy?",
        options: [
          "A proof that posture guarantees success",
          "A proposed relationship between physical behavior and subjective confidence",
          "A universal rule about interview outcomes",
          "A conclusion that bodily behavior has no effect",
        ],
        correctIndex: 1,
        explanation: "The summary carefully describes this as a relationship she proposes.",
      },
      {
        prompt: "What is the key takeaway from Presence?",
        options: [
          "Focus only on how others judge you",
          "Assume confidence must come before action",
          "Avoid reflecting before difficult conversations",
          "Recall a value or strength you want your behavior to reflect",
        ],
        correctIndex: 3,
        explanation: "The summary's takeaway uses values and strengths to guide behavior under pressure.",
      },
    ],
  },
  {
    id: "quiet",
    title: "Quiet",
    author: "Susan Cain",
    category: "Psychology",
    palette: "terracotta",
    overview:
      "Cain examines how schools, workplaces and social settings can favor outgoing behavior. She brings together research, interviews and stories about people who work well with reflection or lower stimulation. The book asks how environments can make better use of varied ways of contributing and collaborating.",
    mechanism:
      "Cain describes an ideal of extroversion in which visibility, quick speech and frequent group participation are often treated as signs of ability. She explores how some people do better with time to reflect or quieter conditions. The book discusses how individuals can stretch into socially demanding roles for work they value and then make space to recover.",
    example:
      "In practice, a team could allow people to generate answers privately before collecting them or give participants a way to add written comments after a meeting. These arrangements can bring useful ideas into the conversation that might otherwise stay unspoken. The book asks readers to examine the environment as well as individual temperaments.",
    takeaway:
      "Give people room to think independently before group discussion.",
    quizzes: [
      {
        prompt: "What social ideal does Cain say can favor outgoing behavior?",
        options: [
          "An ideal that treats visibility, quick speech and group participation as signs of ability",
          "A preference for silence in every setting",
          "A rule that all collaboration is unhelpful",
          "An ideal that values only independent work",
        ],
        correctIndex: 0,
        explanation: "The summary describes an extroversion ideal that may privilege visibility and quick participation.",
      },
      {
        prompt: "What environments may help some people contribute well?",
        options: [
          "Only large group meetings",
          "Constant stimulation and frequent interruptions",
          "Quieter conditions and time for reflection",
          "Settings with no preparation time",
        ],
        correctIndex: 2,
        explanation: "The summary discusses people who work well with reflection or lower stimulation.",
      },
      {
        prompt: "What can teams change to include more ways of contributing?",
        options: [
          "Use only spontaneous answers",
          "Let members think privately before discussion or provide written comments afterward",
          "Avoid collecting ideas from quieter people",
          "Require everyone to speak first in every meeting",
        ],
        correctIndex: 1,
        explanation: "The example creates ways for reflective participants to contribute ideas.",
      },
      {
        prompt: "Does Quiet suggest people can never stretch into socially demanding roles?",
        options: [
          "No; it says everyone must prefer group discussion",
          "Yes; all group work should be avoided",
          "Yes; social roles are always harmful",
          "No; people may do so for valued work and then need recovery time",
        ],
        correctIndex: 3,
        explanation: "The summary says people may stretch for work they value and then make room to recover.",
      },
      {
        prompt: "Why examine the environment as well as individual temperament?",
        options: [
          "Environment determines every ability",
          "The setting can affect whether different contributions are heard",
          "Individual preferences should be ignored",
          "Temperament never matters",
        ],
        correctIndex: 1,
        explanation: "The summary asks how environments can better use different ways of working and collaborating.",
      },
      {
        prompt: "What is the key takeaway from Quiet?",
        options: [
          "Require fast verbal responses",
          "Avoid all teamwork",
          "Give people time to think independently before group discussion",
          "Treat quietness as a lack of ability",
        ],
        correctIndex: 2,
        explanation: "The takeaway is to allow independent thought before group discussion.",
      },
    ],
  },
  {
    id: "how-to-talk-to-anyone",
    title: "How to Talk to Anyone",
    author: "Leil Lowndes",
    category: "Psychology",
    palette: "indigo",
    overview:
      "Lowndes offers techniques for starting conversations, making introductions and keeping social exchanges going. Examples explore listening for details, finding shared interests and helping people enter unfamiliar conversations. The book presents a toolkit that readers can adapt to settings such as gatherings or networking events.",
    mechanism:
      "Lowndes describes ways of making an introduction easier to continue. Providing a concrete detail when you introduce someone gives listeners a topic they can pick up. Listening for a phrase the speaker cares about helps produce a follow-up grounded in the current exchange. The book treats these as practical tools for ordinary social situations.",
    example:
      "For example, introduce a guest by mentioning a project they are happy to discuss, and ask another guest whether they have faced a similar problem. Once the guests find a shared subject, leave them room to speak. The idea is to reduce the effort required to move beyond a simple exchange of names.",
    takeaway:
      "Use a detail the other person mentioned to ask an interested follow-up.",
    quizzes: [
      {
        prompt: "What practical social situations does Lowndes address?",
        options: [
          "Starting conversations, making introductions and keeping exchanges going",
          "Planning a career path",
          "Resolving legal disputes",
          "Managing a team budget",
        ],
        correctIndex: 0,
        explanation: "The summary presents techniques for introductions and conversation in social settings.",
      },
      {
        prompt: "Why include a concrete detail when introducing someone?",
        options: [
          "It guarantees that people become friends",
          "It replaces the need for a question",
          "It makes the introduction longer without purpose",
          "It gives listeners a topic they can continue discussing",
        ],
        correctIndex: 3,
        explanation: "The summary says a useful detail gives listeners something to pick up in conversation.",
      },
      {
        prompt: "How can a listener make a follow-up more relevant?",
        options: [
          "Repeat the person's name several times",
          "Ask an unrelated question",
          "Pick up a phrase or detail the speaker cares about",
          "Change the subject immediately",
        ],
        correctIndex: 2,
        explanation: "Listening for a meaningful detail helps ground the next question in the exchange.",
      },
      {
        prompt: "A guest mentions a project they enjoy discussing. What could the introducer do?",
        options: [
          "Mention that project and invite another guest to connect with it",
          "Ask a question unrelated to the project",
          "Leave them to manage the introduction alone",
          "Introduce them without any context",
        ],
        correctIndex: 0,
        explanation: "The example uses a relevant detail to lower the effort of starting conversation.",
      },
      {
        prompt: "What is the purpose of finding a shared interest?",
        options: [
          "Make the other person agree with you",
          "Help the conversation move beyond exchanging names",
          "End the interaction quickly",
          "Avoid listening to personal details",
        ],
        correctIndex: 1,
        explanation: "A common topic gives people a natural way to continue speaking.",
      },
      {
        prompt: "What is the key takeaway from How to Talk to Anyone?",
        options: [
          "Use a detail someone mentioned to ask an interested follow-up",
          "Prepare a fixed speech for every gathering",
          "Focus only on what you will say next",
          "Avoid introducing people to one another",
        ],
        correctIndex: 0,
        explanation: "The summary recommends a follow-up based on a specific detail from the other person.",
      },
    ],
  },
  {
    id: "captivate",
    title: "Captivate",
    author: "Vanessa Van Edwards",
    category: "Psychology",
    palette: "amber",
    overview:
      "Van Edwards organizes social skills around meeting people, developing rapport and deepening relationships. She offers observation and conversation exercises for settings ranging from networking events to ongoing relationships. The aim is to notice what engages people and create more opportunities for a reciprocal exchange.",
    mechanism:
      "Van Edwards gives readers exercises for choosing how to enter a gathering, open a conversation and develop a connection after the first exchange. She encourages trying prompts that invite people to talk about activities that interest them. Observing how someone responds helps decide which topic to continue or whether to offer a contribution of your own.",
    example:
      "For instance, after hearing that a person is learning photography, ask what they enjoy about it and listen for a specific detail. You might share a related experience that gives them another way to respond. The point is to let a conversation become reciprocal over several turns rather than treating one opening line as the whole interaction.",
    takeaway:
      "Ask a question that invites an engaging answer and follow the detail that sparks interest.",
    quizzes: [
      {
        prompt: "What stages does Van Edwards use to organize social skills?",
        options: [
          "Purpose, process and offering",
          "Planning, acting and reviewing",
          "Meeting people, building rapport and deepening relationships",
          "Observation, feeling and request",
        ],
        correctIndex: 2,
        explanation: "The summary organizes the skills from meeting through rapport to deeper connection.",
      },
      {
        prompt: "What should someone observe after asking an engaging question?",
        options: [
          "How quickly the conversation ends",
          "How the other person responds and which topic holds interest",
          "Whether the question was perfectly phrased",
          "Whether every person gives the same answer",
        ],
        correctIndex: 1,
        explanation: "The summary says responses help determine what topic to continue.",
      },
      {
        prompt: "A person says they are learning photography. What is a useful follow-up?",
        options: [
          "Ask what they enjoy about it and listen for a specific detail",
          "Change the subject to work immediately",
          "Give them a list of equipment to buy",
          "Ask whether they are already an expert",
        ],
        correctIndex: 0,
        explanation: "The example uses an open, interested question and follows the person's detail.",
      },
      {
        prompt: "What makes a conversation reciprocal in the example?",
        options: [
          "One person asks questions without sharing anything",
          "Each person contributes and leaves room for the other's response",
          "The conversation follows a memorized script",
          "One person dominates the whole exchange",
        ],
        correctIndex: 1,
        explanation: "The summary describes sharing a related experience and allowing the other person another way to respond.",
      },
      {
        prompt: "What is the goal of the exercises in Captivate?",
        options: [
          "Keep conversations focused on the interviewer",
          "Use one opening line to control every discussion",
          "Avoid observing social cues",
          "Create more opportunities for a two-way exchange",
        ],
        correctIndex: 3,
        explanation: "The book aims to build reciprocal interactions by noticing what engages people.",
      },
      {
        prompt: "What is the key takeaway from Captivate?",
        options: [
          "Ask an engaging question and follow the detail that sparks interest",
          "Avoid sharing a related experience",
          "Focus on meeting as many people as possible",
          "Use the same prompt regardless of the response",
        ],
        correctIndex: 0,
        explanation: "The summary's takeaway is to invite an engaging answer and follow what interests the person.",
      },
    ],
  },
  {
    id: "limitless",
    title: "Limitless",
    author: "Jim Kwik",
    category: "Productivity",
    palette: "emerald",
    overview:
      "Kwik frames learning through mindset, motivation and methods. He offers suggestions for developing focus, remembering information and using study techniques with more intention. The book asks readers to examine limiting assumptions and set up practice they can actually carry out.",
    mechanism:
      "Kwik asks readers to examine which beliefs make a learning project seem possible or impossible. He then considers whether the learner has a reason to practice and enough energy to act. Methods concern how the practice is designed, including ways to improve attention, study and recall.",
    example:
      "Someone learning technical vocabulary can begin with a purpose, such as following a weekly workshop discussion. They can then choose a short daily exercise and try retrieving terms from memory before checking notes. If practice stalls, ask whether the problem comes from the reason to act, the belief about ability or the technique. Each diagnosis points to a different change.",
    takeaway:
      "For a learning goal, check your beliefs, your reason to practice and the technique you use. Book reference",
    quizzes: [
      {
        prompt: "What three areas frame learning in Limitless?",
        options: [
          "Purpose, price and performance",
          "Perception, action and will",
          "Focus, sleep and memory only",
          "Mindset, motivation and methods",
        ],
        correctIndex: 3,
        explanation: "The summary says Kwik organizes learning around mindset, motivation and methods.",
      },
      {
        prompt: "What question helps diagnose a stalled learning practice?",
        options: [
          "Is the issue a belief, a reason to act or the technique?",
          "Can the goal be abandoned without review?",
          "How can practice be made longer immediately?",
          "Which other learner is better?",
        ],
        correctIndex: 0,
        explanation: "The example says each of the three learning areas points to a different adjustment.",
      },
      {
        prompt: "A learner practices technical vocabulary to follow a workshop. What is this purpose for?",
        options: [
          "A reason to avoid recall",
          "Motivation to practice",
          "A replacement for study technique",
          "A measure of natural ability",
        ],
        correctIndex: 1,
        explanation: "The purpose gives the learner a reason to practice.",
      },
      {
        prompt: "What retrieval method is suggested in the example?",
        options: [
          "Reread the notes repeatedly without testing",
          "Try recalling terms from memory before checking notes",
          "Copy each term ten times before trying to remember",
          "Wait until the workshop to see what is familiar",
        ],
        correctIndex: 1,
        explanation: "The summary's example uses retrieval practice by recalling before checking notes.",
      },
      {
        prompt: "If a learner's practice stalls, why distinguish belief, motivation and method?",
        options: [
          "The learner should always study longer",
          "All three have the same solution",
          "It shows that learning is impossible",
          "Each diagnosis suggests a different change",
        ],
        correctIndex: 3,
        explanation: "The framework separates different possible barriers to practice.",
      },
      {
        prompt: "What is the key takeaway from Limitless?",
        options: [
          "Check beliefs, reasons to practice and the technique used",
          "Rely only on motivation",
          "Avoid setting a purpose",
          "Assume every learner needs the same method",
        ],
        correctIndex: 0,
        explanation: "The summary's takeaway includes all three dimensions of learning.",
      },
    ],
  },
  {
    id: "a-mind-for-numbers",
    title: "A Mind for Numbers",
    author: "Barbara Oakley",
    category: "Productivity",
    palette: "slate",
    overview:
      "Oakley presents approaches for learning mathematics and science, including deliberate concentration, stepping back, retrieving information and grouping ideas into usable chunks. She discusses procrastination and warns that familiarity from rereading can feel like understanding. Examples show how to practice recalling and applying material independently.",
    mechanism:
      "Oakley describes focused thinking for working directly on a problem and diffuse thinking as a looser mode that can help when you step back. She also explains chunking, in which understanding and practice let several related elements become a manageable unit. Retrieval helps test whether that unit can be used without following the worked example.",
    example:
      "A learner who is stuck on a mechanics derivation can make a focused attempt, take a break and return to reconstruct the steps. Then try a problem with different numbers or conditions. This sequence helps distinguish recognizing a derivation from being able to choose and use its underlying method.",
    takeaway:
      "Close the notes and try to reconstruct a method or solve a fresh problem.",
    quizzes: [
      {
        prompt: "What is focused thinking used for in A Mind for Numbers?",
        options: [
          "Working directly on a problem",
          "Reading without practice",
          "Taking a deliberate break",
          "Remembering unrelated facts",
        ],
        correctIndex: 0,
        explanation: "The summary describes focused thinking as direct work on a problem.",
      },
      {
        prompt: "What can diffuse thinking contribute?",
        options: [
          "A replacement for focused practice",
          "A looser mode of thought that may help after stepping back",
          "A way to avoid returning to a task",
          "A method for memorizing every formula immediately",
        ],
        correctIndex: 1,
        explanation: "The summary says stepping back can support a different mode of thinking.",
      },
      {
        prompt: "What is chunking?",
        options: [
          "Combining related elements into a manageable unit through understanding and practice",
          "Repeating a whole chapter word for word",
          "Breaking a task into unrelated pieces",
          "Rereading until the material looks familiar",
        ],
        correctIndex: 0,
        explanation: "The summary explains that chunks are organized units of related information.",
      },
      {
        prompt: "Why can rereading be misleading?",
        options: [
          "Rereading always prevents learning",
          "It makes all information inaccurate",
          "It removes the need for practice",
          "Familiarity may feel like understanding even when independent recall is weak",
        ],
        correctIndex: 3,
        explanation: "The summary warns that familiarity from rereading can be mistaken for mastery.",
      },
      {
        prompt: "A learner is stuck on a mechanics derivation. What sequence follows the example?",
        options: [
          "Try a focused attempt, take a break, reconstruct the steps and solve a variation",
          "Memorize the final answer and stop",
          "Reread the worked example only",
          "Avoid trying the problem again",
        ],
        correctIndex: 0,
        explanation: "The example uses focused work, stepping back, retrieval and application to a new problem.",
      },
      {
        prompt: "What is the key takeaway from A Mind for Numbers?",
        options: [
          "Keep the notes open during every attempt",
          "Repeat only familiar examples",
          "Judge understanding by recognition alone",
          "Close the notes and reconstruct a method or solve a new problem",
        ],
        correctIndex: 3,
        explanation: "The summary's takeaway uses retrieval and fresh application to test learning.",
      },
    ],
  },
  {
    id: "peak",
    title: "Peak",
    author: "Anders Ericsson and Robert Pool",
    category: "Productivity",
    palette: "terracotta",
    overview:
      "Ericsson and Pool discuss expert performance and how targeted practice can develop it. Their account of deliberate practice emphasizes a specific weakness, a demanding but attainable task, feedback and repeated adjustments. The book also explores the mental representations that help experts make sense of complex work.",
    mechanism:
      "Ericsson and Pool distinguish routine repetition from practice designed specifically to improve performance. In established fields, a knowledgeable teacher can help choose exercises and provide feedback. The authors also explain mental representations as organized patterns experts use to interpret information, guide decisions and evaluate their own performance.",
    example:
      "A machinist who struggles with one kind of setup can isolate the steps that produce errors, practice them under supervision and review the measurements after each attempt. Repeating the complete operation at an easy level may build familiarity, while work directed at the weak step gives more opportunity to adjust it. The book is concerned with designing that improvement process.",
    takeaway:
      "Choose a specific weakness, practice it with feedback and adjust the next repetition.",
    quizzes: [
      {
        prompt: "What is deliberate practice designed to improve?",
        options: [
          "Speed without feedback",
          "Confidence without performance review",
          "General familiarity through easy repetition",
          "A specific weakness through demanding tasks, feedback and adjustment",
        ],
        correctIndex: 3,
        explanation: "The summary describes targeted practice that addresses a weakness with feedback.",
      },
      {
        prompt: "How is deliberate practice different from routine repetition?",
        options: [
          "It avoids demanding tasks",
          "It uses no feedback",
          "It focuses only on the final result",
          "It targets performance improvement rather than simply repeating a task",
        ],
        correctIndex: 3,
        explanation: "The summary distinguishes practice designed for improvement from routine repetition.",
      },
      {
        prompt: "What can a knowledgeable teacher contribute in an established field?",
        options: [
          "Choose appropriate exercises and provide feedback",
          "Remove the need for practice",
          "Replace the learner's judgment permanently",
          "Guarantee expertise immediately",
        ],
        correctIndex: 0,
        explanation: "The summary notes that teachers can select exercises and give feedback.",
      },
      {
        prompt: "What are mental representations in the summary?",
        options: [
          "Organized patterns experts use to interpret information and guide decisions",
          "A list of memories with no practical use",
          "A way to avoid evaluating performance",
          "A fixed personality type",
        ],
        correctIndex: 0,
        explanation: "The summary explains that mental representations help experts organize complex information and assess their work.",
      },
      {
        prompt: "A machinist isolates the setup steps that produce errors and practices them under supervision. What does this demonstrate?",
        options: [
          "Targeting a specific weakness and reviewing feedback",
          "Avoiding measurement",
          "Repeating the entire operation without adjustment",
          "Learning only through observation",
        ],
        correctIndex: 0,
        explanation: "The example focuses practice on the weak step and uses measurements to adjust.",
      },
      {
        prompt: "What is the key takeaway from Peak?",
        options: [
          "Repeat the easiest task until it feels familiar",
          "Change several skills at once",
          "Practice a specific weakness with feedback and adjust the next attempt",
          "Avoid a teacher's feedback",
        ],
        correctIndex: 2,
        explanation: "The summary calls for targeted practice, feedback and adjustment.",
      },
    ],
  },
  {
    id: "ultralearning",
    title: "Ultralearning",
    author: "Scott H. Young",
    category: "Productivity",
    palette: "indigo",
    overview:
      "Young presents a framework for designing intensive, self-directed learning projects. He discusses understanding how a skill is learned, practicing it in realistic contexts, drilling weak points, retrieval and feedback. The book uses examples of short, ambitious projects to show how different techniques can support different goals.",
    mechanism:
      "Young begins with metalearning, which involves mapping out the skill and how it is usually acquired. Directness puts practice close to intended use, while a drill isolates a difficult part of that performance. Retrieval and feedback then show whether progress survives without reminders and identify where another attempt should focus.",
    example:
      "For a language learner, a real conversation might show frequent trouble with asking for directions. The learner can drill that narrower form and then return to conversation to test the improvement. The approach combines realistic practice with targeted work, using each session to expose what should happen in the next one.",
    takeaway:
      "Practice the task in the setting where you want to use it.",
    quizzes: [
      {
        prompt: "What is metalearning in Young's framework?",
        options: [
          "Studying only vocabulary lists",
          "Practicing without a goal",
          "Mapping the skill and how it is usually learned",
          "Reviewing progress after a project ends",
        ],
        correctIndex: 2,
        explanation: "The summary defines metalearning as planning how a skill is acquired.",
      },
      {
        prompt: "What does directness mean in Ultralearning?",
        options: [
          "Study only from a textbook",
          "Focus only on isolated drills",
          "Avoid applying information",
          "Practice close to the setting where the skill will be used",
        ],
        correctIndex: 3,
        explanation: "Direct practice resembles the intended use of the skill.",
      },
      {
        prompt: "Why combine drills with realistic practice?",
        options: [
          "Both methods only measure memory",
          "Drills replace all real use",
          "Realistic practice prevents feedback",
          "Drills target weak points, while realistic practice tests the skill in context",
        ],
        correctIndex: 3,
        explanation: "The summary presents direct practice and focused drills as complementary techniques.",
      },
      {
        prompt: "A language learner struggles to ask for directions in conversation. What should they do?",
        options: [
          "Drill that form, then test it again in a real conversation",
          "Practice unrelated vocabulary only",
          "Stop speaking until grammar is perfect",
          "Avoid feedback from conversation partners",
        ],
        correctIndex: 0,
        explanation: "The example targets the weak form and returns to realistic use to check improvement.",
      },
      {
        prompt: "What does retrieval help test in the framework?",
        options: [
          "Whether learning works without reminders",
          "Whether the skill can be explained by someone else",
          "Whether the learner has enough books",
          "Whether practice feels enjoyable",
        ],
        correctIndex: 0,
        explanation: "Retrieval reveals whether the learner can use knowledge without prompts.",
      },
      {
        prompt: "What is the key takeaway from Ultralearning?",
        options: [
          "Learn only through passive reading",
          "Avoid targeted drills",
          "Practice the task in the setting where it will be used",
          "Wait until after mastery to seek feedback",
        ],
        correctIndex: 2,
        explanation: "The summary emphasizes direct practice in the intended context.",
      },
    ],
  },
  {
    id: "show-your-work",
    title: "Show Your Work!",
    author: "Austin Kleon",
    category: "Productivity",
    palette: "amber",
    overview:
      "Kleon encourages creative people to share selective parts of their process, influences and learning as work develops. He discusses teaching what one knows, crediting others and making it easier for interested people to discover the work. Sharing is framed as part of participating in a community of practice.",
    mechanism:
      "Kleon suggests sharing manageable pieces of work at a pace that fits the creator's ongoing practice. Sketches, notes, references and short explanations may teach something even before a finished product exists. Giving credit shows where an idea came from and allows readers to find the people and materials that influenced it.",
    example:
      "A designer could post a comparison of two prototypes and describe one adjustment made after testing. If the work draws on a published reference or a collaborator's suggestion, name that contribution and share only material appropriate for the audience. The post documents a decision, provides something useful to readers and gives interested people a way to follow later work.",
    takeaway:
      "Share a useful process insight and acknowledge the people or sources that informed it.",
    quizzes: [
      {
        prompt: "What does Kleon encourage creative people to share?",
        options: [
          "Selective parts of their process, influences and learning",
          "Private information about collaborators",
          "Only polished final products",
          "Every unfinished idea without context",
        ],
        correctIndex: 0,
        explanation: "The summary says sharing can include process and learning as work develops.",
      },
      {
        prompt: "Why does Kleon recommend giving credit?",
        options: [
          "It makes a creative work less original",
          "It acknowledges where ideas came from and helps readers find sources",
          "It guarantees an audience",
          "It replaces the need to explain a process",
        ],
        correctIndex: 1,
        explanation: "Credit recognizes influences and directs readers to the people or materials behind an idea.",
      },
      {
        prompt: "What could a designer share before a final product is complete?",
        options: [
          "A claim that the work is perfect",
          "A comparison of two prototypes and a lesson from testing",
          "A finished product only after all learning ends",
          "A confidential client file",
        ],
        correctIndex: 1,
        explanation: "The example shares a decision and insight from the process.",
      },
      {
        prompt: "Why is it useful to share at a manageable pace?",
        options: [
          "It can fit with ongoing practice without overwhelming the creator",
          "It guarantees that people will follow the project",
          "It replaces the creative work itself",
          "It requires sharing every day regardless of workload",
        ],
        correctIndex: 0,
        explanation: "The summary encourages a pace that fits the creator's process.",
      },
      {
        prompt: "What should a creator consider before sharing material?",
        options: [
          "Whether it avoids all useful detail",
          "Whether it hides the source of ideas",
          "Whether it is appropriate for the audience and whether contributors are credited",
          "Whether it will receive the most attention",
        ],
        correctIndex: 2,
        explanation: "The example says to share suitable material and acknowledge contributions.",
      },
      {
        prompt: "What is the key takeaway from Show Your Work!?",
        options: [
          "Wait until every project is finished",
          "Share a useful process insight and credit people or sources that informed it",
          "Focus only on self-promotion",
          "Share without context or attribution",
        ],
        correctIndex: 1,
        explanation: "The summary emphasizes selective useful sharing and acknowledgement of influences.",
      },
    ],
  },
  {
    id: "the-happiness-project",
    title: "The Happiness Project",
    author: "Gretchen Rubin",
    category: "Philosophy",
    palette: "emerald",
    overview:
      "Rubin recounts a year of experiments with specific resolutions in areas such as energy, relationships, work and leisure. She tracks how those actions fit her existing life and reflects on what she learns. The book presents a personal experiment in how ordinary routines and commitments affect her experience of happiness.",
    mechanism:
      "Rubin organizes her project around recurring themes and resolutions that can fit into ordinary life. A resolution chart makes actions visible and creates a reason to reflect on patterns rather than relying on memory. The examples show how a reader can turn a broad aspiration about relationships or energy into one routinely observable behavior.",
    example:
      "Someone who wants to feel more connected could schedule a regular call with a friend and note whether it happens. After several weeks, they can examine whether the practice fits their lives and adjust the time or format if needed. The inquiry concerns what a particular change adds to an existing life.",
    takeaway:
      "Choose a small resolution you can track and review how it affects your day.",
    quizzes: [
      {
        prompt: "What does Rubin's Happiness Project recount?",
        options: [
          "A scientific comparison of many countries",
          "A guide to investment returns",
          "A year of experiments with specific resolutions",
          "A business startup story",
        ],
        correctIndex: 2,
        explanation: "The summary presents the book as a personal year of experiments with resolutions.",
      },
      {
        prompt: "Which areas appear in Rubin's resolutions?",
        options: [
          "Only income and spending",
          "Product design and marketing",
          "Energy, relationships, work and leisure",
          "Only family and health",
        ],
        correctIndex: 2,
        explanation: "The summary lists these areas as examples of the project themes.",
      },
      {
        prompt: "What is a resolution chart useful for?",
        options: [
          "Comparing one person's life to another's",
          "Guaranteeing a person feels happy",
          "Making actions visible and encouraging reflection on patterns",
          "Replacing daily behavior with a goal",
        ],
        correctIndex: 2,
        explanation: "A chart records actions so the author can reflect rather than rely on memory.",
      },
      {
        prompt: "A person wants more connection and schedules a regular call with a friend. What should they do next?",
        options: [
          "Track whether it happens and review whether the practice fits",
          "Add more calls without evaluating the first",
          "Assume the goal is achieved once planned",
          "Wait until the year ends to reflect",
        ],
        correctIndex: 0,
        explanation: "The example makes the resolution observable and allows later adjustment.",
      },
      {
        prompt: "Why might someone change the time or format of a resolution?",
        options: [
          "To prove the original goal was wrong",
          "To make it fit their actual life and commitments",
          "To make the goal less specific",
          "To avoid tracking it",
        ],
        correctIndex: 1,
        explanation: "The summary says a practice can be adjusted after reviewing how it fits.",
      },
      {
        prompt: "What is the key takeaway from The Happiness Project?",
        options: [
          "Set a broad goal and rely on memory",
          "Assume a resolution works for everyone",
          "Change several routines without observing them",
          "Choose a small resolution, track it and review its effect on the day",
        ],
        correctIndex: 3,
        explanation: "The summary recommends a small observable experiment and reflection.",
      },
    ],
  },
  {
    id: "stumbling-on-happiness",
    title: "Stumbling on Happiness",
    author: "Daniel Gilbert",
    category: "Philosophy",
    palette: "slate",
    overview:
      "Gilbert explores why people struggle to predict how they will feel in future situations. He discusses how imagination fills in missing details and how people may underestimate their ability to adapt. One suggestion is to look at the experience of people already living through a comparable situation.",
    mechanism:
      "Gilbert explains how forecasts of future feelings rely on selective mental pictures. When imagining a promotion, someone may focus on the celebration and overlook routine duties that will fill many days afterward. People may also overlook their ability to adapt or the influence of their current mood on what seems appealing.",
    example:
      "Before accepting a new role, ask people who already do the job to describe a normal week, including inconvenient details. Their answers can inform the forecast while leaving room for differences in circumstances. The idea is to use actual experiences to broaden the picture that imagination supplies on its own.",
    takeaway:
      "Ask people living the situation you are considering what their ordinary days feel like.",
    quizzes: [
      {
        prompt: "Why does Gilbert say people struggle to predict future feelings?",
        options: [
          "Current mood never influences decisions",
          "Future events have no effect on emotions",
          "Imagination fills gaps and people may underestimate adaptation",
          "People remember the future inaccurately",
        ],
        correctIndex: 2,
        explanation: "The summary highlights incomplete mental pictures and neglected ability to adapt.",
      },
      {
        prompt: "What does \u201cimpact bias\u201d broadly relate to in this summary?",
        options: [
          "The difficulty of accurately forecasting how a future situation will feel",
          "A method for predicting sleep stages",
          "The effect of interest rates on wealth",
          "A tendency to ignore all past events",
        ],
        correctIndex: 0,
        explanation: "The book examines errors in imagining future emotional experiences.",
      },
      {
        prompt: "Someone imagines a promotion and focuses on celebration. What might they be overlooking?",
        options: [
          "The routine duties that will fill many ordinary days",
          "The value of asking questions",
          "The possibility that celebrations occur",
          "The fact that the promotion has a new title",
        ],
        correctIndex: 0,
        explanation: "The summary's example says people can overlook day-to-day aspects when imagining a future event.",
      },
      {
        prompt: "How can asking people already in a role improve a forecast?",
        options: [
          "They make personal reflection unnecessary",
          "They can describe ordinary details an imagination may leave out",
          "They remove differences in circumstances",
          "They can guarantee the role will be enjoyable",
        ],
        correctIndex: 1,
        explanation: "The summary recommends learning from people experiencing a comparable situation.",
      },
      {
        prompt: "Why should someone account for the ability to adapt?",
        options: [
          "They may adjust to circumstances more than their initial forecast assumes",
          "People never adapt to change",
          "It removes the need to consider routine details",
          "Adaptation makes every outcome positive",
        ],
        correctIndex: 0,
        explanation: "The summary says people may underestimate their ability to adapt.",
      },
      {
        prompt: "What is the key takeaway from Stumbling on Happiness?",
        options: [
          "Rely only on an imagined best-case scenario",
          "Avoid asking about inconvenient details",
          "Assume current mood predicts the future exactly",
          "Ask people living a situation what their ordinary days feel like",
        ],
        correctIndex: 3,
        explanation: "The summary recommends grounding forecasts in others' lived experience.",
      },
    ],
  },
  {
    id: "why-we-sleep",
    title: "Why We Sleep",
    author: "Matthew Walker",
    category: "Philosophy",
    palette: "terracotta",
    overview:
      "Walker introduces sleep stages, body clocks and changes in sleep across life. The book discusses studies on the relationship between sleep, learning, memory, mood and physical health, alongside discussion of dreaming.",
    mechanism:
      "The book introduces a distinction between non-REM and REM sleep and discusses how the daily body clock helps shape when people feel sleepy or alert. Walker considers sleep before and after learning by discussing readiness to learn new information and the handling of memories after practice.",
    example:
      "For a reader preparing an exam, those are two questions to consider when reviewing a study schedule. One concerns how well a learner can attend to information during practice. The other concerns what happens to material after the session. The book also considers dreaming and changes in sleep across life, connecting several topics through the structure and timing of sleep.",
    takeaway:
      "Treat sleep as a subject to consider alongside studying and other daily activities. Book reference",
    quizzes: [
      {
        prompt: "Which sleep stages does Walker distinguish in the summary?",
        options: [
          "Morning and evening",
          "Light and deep only",
          "Dreaming and waking",
          "Non-REM and REM",
        ],
        correctIndex: 3,
        explanation: "The summary explicitly names non-REM and REM sleep.",
      },
      {
        prompt: "What role does the body clock play in the summary?",
        options: [
          "It determines the content of every dream",
          "It helps shape when people feel sleepy or alert",
          "It affects only older adults",
          "It replaces the need for sleep stages",
        ],
        correctIndex: 1,
        explanation: "The body clock is described as influencing timing of sleepiness and alertness.",
      },
      {
        prompt: "Why discuss sleep before learning?",
        options: [
          "It changes the material being studied",
          "It removes the need for study practice",
          "It relates to readiness to attend to new information",
          "It determines a student's exam score exactly",
        ],
        correctIndex: 2,
        explanation: "The summary says sleep before learning is relevant to readiness for new information.",
      },
      {
        prompt: "Why discuss sleep after learning?",
        options: [
          "To consider how memories are handled after practice",
          "To replace retrieval practice",
          "To guarantee that information is remembered forever",
          "To avoid reviewing the material",
        ],
        correctIndex: 0,
        explanation: "The summary addresses what happens to material after a learning session.",
      },
      {
        prompt: "What should a student consider when planning study time?",
        options: [
          "Only the time of day of an exam",
          "Whether dreaming can replace practice",
          "Only the number of study hours",
          "Both attention during practice and what happens to material afterward",
        ],
        correctIndex: 3,
        explanation: "The summary connects sleep with readiness during learning and memory processes afterward.",
      },
      {
        prompt: "What is the key takeaway from Why We Sleep?",
        options: [
          "Use study time to replace sleep",
          "Treat sleep as unrelated to learning",
          "Consider sleep alongside studying and other daily activities",
          "Assume all sleep stages are the same",
        ],
        correctIndex: 2,
        explanation: "The summary's takeaway is to treat sleep as part of daily learning and well-being.",
      },
    ],
  },
  {
    id: "when-breath-becomes-air",
    title: "When Breath Becomes Air",
    author: "Paul Kalanithi",
    category: "Philosophy",
    palette: "indigo",
    overview:
      "Kalanithi recounts becoming a neurosurgeon and later facing terminal lung cancer as a patient. The memoir examines what gives life meaning when the future becomes uncertain and professional plans change. An epilogue by his wife, Lucy Kalanithi, describes his final period from her perspective.",
    mechanism:
      "Kalanithi's early chapters reflect on language, literature and what he wants his work in medicine to accomplish. Neurosurgery places him near decisions where patients and families must weigh ability, time and uncertainty. After diagnosis, he faces related questions about his own profession, relationships and family.",
    example:
      "The memoir lets earlier convictions meet changed circumstances. Certain professional plans become harder to pursue, while the significance of relationships and chosen responsibilities comes into focus. Lucy Kalanithi's epilogue provides another perspective on his final period. The combination shows what happens when a question that once guided the doctor's advice becomes part of his own daily life.",
    takeaway:
      "Reflect on what still matters when a role or long-term plan changes.",
    quizzes: [
      {
        prompt: "What two roles does Kalanithi describe in When Breath Becomes Air?",
        options: [
          "Therapist and patient",
          "Teacher and student",
          "Business founder and investor",
          "Neurosurgeon and patient with terminal lung cancer",
        ],
        correctIndex: 3,
        explanation: "The memoir follows Kalanithi's path into neurosurgery and later his cancer diagnosis.",
      },
      {
        prompt: "What question does the memoir examine after his diagnosis?",
        options: [
          "How to avoid all uncertainty",
          "How to become a better investor",
          "What gives life meaning when professional plans and the future change",
          "How to return to his earlier life unchanged",
        ],
        correctIndex: 2,
        explanation: "The summary focuses on meaning amid uncertainty and changed professional plans.",
      },
      {
        prompt: "What does the memoir's early discussion of medicine include?",
        options: [
          "Language, literature and what Kalanithi wanted his work to accomplish",
          "Only the technical steps of surgery",
          "A plan to avoid difficult patient decisions",
          "The details of business financing",
        ],
        correctIndex: 0,
        explanation: "The summary says early chapters reflect on literature and the purpose of medical work.",
      },
      {
        prompt: "What does Lucy Kalanithi's epilogue add?",
        options: [
          "A fictional continuation of the memoir",
          "Her perspective on Paul's final period",
          "A second account of his medical training",
          "A study of lung cancer treatment outcomes",
        ],
        correctIndex: 1,
        explanation: "The epilogue is described as providing his wife's perspective on the final period.",
      },
      {
        prompt: "What comes into focus as professional plans become harder to pursue?",
        options: [
          "Relationships and chosen responsibilities",
          "A return to certainty",
          "The importance of avoiding family ties",
          "Public recognition alone",
        ],
        correctIndex: 0,
        explanation: "The summary says relationships and responsibilities gain significance amid changed circumstances.",
      },
      {
        prompt: "What is the key takeaway from When Breath Becomes Air?",
        options: [
          "Assume professional goals define all meaning",
          "Reflect on what matters when a role or long-term plan changes",
          "Avoid thinking about uncertainty",
          "Wait for circumstances to return to normal",
        ],
        correctIndex: 1,
        explanation: "The summary's takeaway concerns what remains important through change.",
      },
    ],
  },
  {
    id: "the-book-of-joy",
    title: "The Book of Joy",
    author: "The Dalai Lama and Desmond Tutu with Douglas Abrams",
    category: "Philosophy",
    palette: "amber",
    overview:
      "Abrams records a series of conversations between the Dalai Lama and Desmond Tutu about joy amid hardship. They discuss perspective, humility, humor, acceptance, forgiveness, gratitude, compassion and generosity. Their reflections draw on personal experience and the distinct spiritual traditions they bring to the conversation.",
    mechanism:
      "The speakers return repeatedly to the idea that grief and joy can coexist. Perspective and humor can alter how hardship is experienced, while acceptance acknowledges what has happened. Compassion and generosity move attention toward relationships and what people can still do for others.",
    example:
      "A reader facing a hard week might acknowledge the difficulty, identify someone who helped and send them a specific word of thanks. This puts gratitude into practice while honoring the situation. The tone of the book comes partly from the friendship between the two men and the ways they bring stories, laughter and different traditions into one conversation.",
    takeaway:
      "Choose one practice, such as gratitude or generosity, and apply it in a difficult week. Book reference",
    quizzes: [
      {
        prompt: "What central subject do the Dalai Lama and Desmond Tutu discuss in The Book of Joy?",
        options: [
          "Negotiation and influence",
          "Joy amid hardship",
          "Wealth and investing",
          "Learning and memory",
        ],
        correctIndex: 1,
        explanation: "The summary describes conversations about joy in the face of hardship.",
      },
      {
        prompt: "Which practices and themes appear in their discussion?",
        options: [
          "Price, value and margin of safety",
          "Routine, reward and habit stacking",
          "Perspective, humility, humor, acceptance, forgiveness, gratitude, compassion and generosity",
          "Competition, status and control",
        ],
        correctIndex: 2,
        explanation: "These ideas are listed among the recurring themes in the summary.",
      },
      {
        prompt: "What does the book say about grief and joy?",
        options: [
          "They can coexist",
          "They are identical emotions",
          "Grief eliminates all meaning",
          "Joy must wait until grief ends",
        ],
        correctIndex: 0,
        explanation: "The summary says the speakers return to the possibility that grief and joy coexist.",
      },
      {
        prompt: "What does acceptance do in the discussion?",
        options: [
          "Prevents people from feeling grief",
          "Makes relationships unnecessary",
          "Acknowledges what has happened",
          "Guarantees that hardship ends",
        ],
        correctIndex: 2,
        explanation: "The summary explains that acceptance recognizes what has occurred.",
      },
      {
        prompt: "A reader faces a hard week. Which action follows the example?",
        options: [
          "Acknowledge the difficulty and thank someone who helped",
          "Pretend nothing difficult happened",
          "Offer help only if it brings a reward",
          "Wait until the week ends to notice others",
        ],
        correctIndex: 0,
        explanation: "The example applies gratitude while still recognizing the difficult situation.",
      },
      {
        prompt: "What is the key takeaway from The Book of Joy?",
        options: [
          "Wait for joy to arrive without action",
          "Focus only on personal achievement",
          "Practice gratitude or generosity during a difficult time",
          "Avoid acknowledging hardship",
        ],
        correctIndex: 2,
        explanation: "The summary encourages putting gratitude or generosity into practice in hardship.",
      },
    ],
  },
];
