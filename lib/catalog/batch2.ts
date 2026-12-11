import type { CatalogBookEntry } from "./builder";

export const BATCH_2_ENTRIES: CatalogBookEntry[] = [
  {
    id: "essentialism",
    title: "Essentialism",
    author: "Greg McKeown",
    category: "Productivity",
    palette: "slate",
    overview:
      "McKeown describes a way to identify the commitments that contribute most to a goal and make room for them. The book treats trade-offs as unavoidable and recommends deliberate decisions about what to decline.",
    mechanism:
      "McKeown asks readers to explore options, use a demanding selection standard and eliminate commitments that do little for their priorities. Saying no or renegotiating a commitment in time can protect high-value work.",
    example:
      "Declining a recurring low-priority meeting frees an hour, but the project gains that hour only if it receives a protected slot. Buffers, clear agreements and routines make important work easier to finish.",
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
        explanation: "The project benefits only if the freed time is deliberately assigned to it.",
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
      "The authors recommend finding the action that will make other work easier or unnecessary. They apply this focusing question at different timescales and suggest blocking time for the answer.",
    mechanism:
      "Keller and Papasan use the image of a lead domino to show how one choice can create a productive sequence if it removes a bottleneck. Their approach connects a broad goal to a concrete next priority on the calendar.",
    example:
      "A team that wants faster turnaround might find that repeated errors in input data create most of its delays. A standard intake checklist could offer more leverage than trying to work faster on every subsequent step.",
    takeaway:
      "Ask which action would simplify the largest share of your remaining work.",
    quizzes: [
      {
        prompt: "What is the 'one thing' question intended to identify?",
        options: [
          "The action that makes other work easier or unnecessary",
          "The most urgent request",
          "The task with the shortest duration",
          "The activity with the fewest dependencies",
        ],
        correctIndex: 0,
        explanation: "The authors seek a high-leverage action that simplifies or removes other work.",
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
        explanation: "The question can narrow from long-term goals to daily priorities.",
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
        explanation: "A checklist removes the bottleneck and simplifies later work.",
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
        explanation: "This captures the focusing question about the action that makes other work easier or unnecessary.",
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
      "The authors suggest choosing a daily Highlight that deserves special attention, limiting distractions, supporting energy and reflecting on what worked.",
    mechanism:
      "The book uses a daily cycle of Highlight, Laser, Energize and Reflect. Choosing a Highlight identifies what deserves attention; Laser tactics reduce distractions; Energize tactics sustain focus; Reflect evaluates what worked.",
    example:
      "A Highlight might be finishing a draft or having a relaxed meal with a friend. Give it a time and try one new tactic instead of changing the whole day, then note whether you made time for it.",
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
        explanation: "The daily cycle is Highlight, Laser, Energize and Reflect.",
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
        explanation: "Energize tactics support the energy needed for sustained attention.",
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
        explanation: "Testing one tactic at a time makes it easier to see which changes fit.",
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
      "Moran and Lennington organize execution around a 12-week cycle to bring deadlines and feedback closer. They recommend defining a small set of goals, translating them into weekly actions and monitoring completion.",
    mechanism:
      "Begin with a result you want by the end of the cycle, then identify weekly tactics likely to move it forward. A weekly scorecard compares scheduled tactics with the actions actually completed.",
    example:
      "A team aiming to gain two clients can schedule specific outreach and follow-up work. A low execution score suggests examining barriers; strong execution with weak results suggests testing whether the tactic is effective.",
    takeaway:
      "Translate a short-term goal into weekly commitments and measure their execution.",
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
        explanation: "A shorter cycle makes deadlines and feedback more immediate.",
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
        explanation: "Result measures record outcomes; action measures track controllable work.",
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
        explanation: "Strong execution with weak results suggests the tactic may need testing.",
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
        explanation: "The takeaway links a 12-week outcome to weekly commitments and execution tracking.",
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
      "Fogg presents behavior as the meeting of motivation, ability and a prompt. His method pairs a very small behavior with an existing routine and uses a brief celebration to reinforce it.",
    mechanism:
      "If motivation varies from day to day, shrink the action until it remains easy on a difficult day. If you keep forgetting, choose a more reliable anchor, and connect the action and celebration closely.",
    example:
      "A person who wants to stretch might start by touching their toes once after putting the kettle on, then acknowledge the completed action. If the kettle routine is irregular, brushing teeth may provide a steadier prompt.",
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
        explanation: "Behavior occurs when motivation, ability and a prompt converge.",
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
        explanation: "Reducing the action makes it achievable even on low-motivation days.",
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
        explanation: "Use a dependable anchor when forgetting is the problem.",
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
        explanation: "An existing routine provides a cue that helps you remember the tiny behavior.",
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
        explanation: "Celebration makes the repetition feel complete.",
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
        explanation: "Switch to a more dependable daily activity when an anchor is unreliable.",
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
      "Acuff explores how perfectionism makes people abandon goals once the early excitement wears off or a day goes badly. He suggests shrinking overly ambitious targets and introducing enjoyment.",
    mechanism:
      "Rigid goals create an excuse to stop after the first mistake. Reducing goals or extending timelines, deciding which commitments can receive less attention, and noticing what makes work enjoyable keeps progress alive.",
    example:
      "A runner who repeatedly misses a daily training target can set a number of sessions per week and keep the next session on the calendar after a missed day.",
    takeaway:
      "Set a target that still feels possible after an imperfect day.",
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
        explanation: "Perfectionism makes people abandon goals when progress is imperfect.",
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
        explanation: "Tracking completed sessions helps recognize progress over time.",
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
        explanation: "Adjusting other commitments keeps an imperfect plan workable.",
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
        explanation: "Emphasize a goal that can continue after an imperfect day.",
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
      "Fiore approaches procrastination as a pattern fed by stress, perfectionism and negative self-talk. His Unschedule leaves room for recreation and records focused work in manageable sessions.",
    mechanism:
      "Pressure can make starting feel threatening when a task is tied to judgments about personal ability. A defined starting session gives the person one action to take when the whole assignment feels overwhelming.",
    example:
      "For a thesis draft, first protect existing commitments and guilt-free recreation, then commit to a short writing session and record it after completing it.",
    takeaway:
      "Plan guilt-free breaks and commit to a small, defined period of work.",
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
        explanation: "Stress, perfectionism and negative self-talk contribute to procrastination.",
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
        explanation: "A manageable session gives one concrete action when the whole assignment feels overwhelming.",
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
        explanation: "Capture a hard decision for later while completing the defined work period.",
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
        explanation: "Guilt-free breaks and a manageable session lower the threat of starting.",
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
      "Eyal divides behaviors into traction toward chosen intentions and distraction away from them. He recommends identifying uncomfortable internal triggers, making time for chosen activities and using precommitments.",
    mechanism:
      "A calendar gives meaning to traction because replying to email supports your intention during a communication block, while interrupting a writing block. Naming feelings like boredom or uncertainty helps address internal triggers.",
    example:
      "Someone who drifts into apps can turn off low-value alerts and use a temporary blocker during a chosen study session, while still asking what feeling led them to reach for a distraction.",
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
        explanation: "Email can support a communication block but interrupt a writing block.",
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
        explanation: "Identifying internal triggers such as boredom or uncertainty is key.",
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
        explanation: "Reducing unnecessary external prompts lowers distraction.",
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
];
