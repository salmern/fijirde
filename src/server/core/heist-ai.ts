import type { HeistTarget, HeistEvent, PlayerRole } from '../../shared/types/api';

// Predefined heist targets with Reddit flavor
const HEIST_TARGETS: Omit<HeistTarget, 'votes'>[] = [
  {
    id: 'karma-vault',
    name: 'The Great Karma Vault',
    description: 'Steal all the upvotes from r/funny. Millions of fake internet points await!',
    difficulty: 3,
  },
  {
    id: 'snoo-statue',
    name: 'The Golden Snoo Statue',
    description:
      "Heist the legendary golden Snoo from Reddit HQ. It's probably just painted plastic.",
    difficulty: 4,
  },
  {
    id: 'mod-powers',
    name: 'Moderator Superpowers',
    description: 'Temporarily gain mod powers in r/all. The ultimate Reddit flex.',
    difficulty: 5,
  },
  {
    id: 'secret-algorithm',
    name: 'The Secret Algorithm',
    description:
      "Steal Reddit's mysterious post-ranking algorithm. Finally understand why your memes don't get upvotes.",
    difficulty: 4,
  },
  {
    id: 'award-treasury',
    name: 'The Award Treasury',
    description:
      "Break into Reddit's award vault and redistribute all the gold, silver, and wholesome awards.",
    difficulty: 2,
  },
  {
    id: 'deleted-comments',
    name: 'The Deleted Comments Archive',
    description:
      'Recover all the [deleted] comments from Reddit history. Some secrets are meant to stay buried...',
    difficulty: 5,
  },
  {
    id: 'cake-day-calendar',
    name: 'The Master Cake Day Calendar',
    description: "Steal the calendar that tracks everyone's cake day. Chaos will ensue.",
    difficulty: 2,
  },
  {
    id: 'rickroll-database',
    name: 'The Ultimate Rickroll Database',
    description:
      'Access the secret database of every rickroll ever posted. Never gonna give this up!',
    difficulty: 3,
  },
];

// Event templates for different scenarios
const EVENT_TEMPLATES = {
  success: [
    'The {role} successfully {action}! The plan is working perfectly.',
    '{role} pulls off an incredible move: {action}',
    'Brilliant work by the {role}! {action}',
    "The {role}'s expertise shines through as they {action}",
    'Flawless execution! The {role} manages to {action}',
  ],
  failure: [
    'Oh no! The {role} failed to {action}. This complicates things...',
    "Disaster strikes! The {role}'s attempt to {action} goes horribly wrong.",
    'The {role} messes up big time while trying to {action}',
    "Critical failure! The {role}'s {action} attempt backfires spectacularly.",
    'Things go sideways when the {role} tries to {action}',
  ],
  complication: [
    'Unexpected complication: {situation}. The {role} needs to adapt quickly!',
    "Plot twist! {situation} - the {role} didn't see this coming.",
    'The {role} encounters an obstacle: {situation}',
    'Uh oh... {situation}. The {role} needs a new plan.',
    'Complication alert! {situation} throws a wrench in the works.',
  ],
  twist: [
    'PLOT TWIST: {twist}! Everything changes now.',
    'Nobody saw this coming: {twist}!',
    'The heist takes an unexpected turn: {twist}',
    'Shocking revelation: {twist}!',
    'Game changer: {twist}',
  ],
};

const ROLE_ACTIONS = {
  mastermind: [
    'coordinates the team flawlessly',
    'adapts the plan on the fly',
    'predicts security patterns',
    'orchestrates a brilliant diversion',
    'keeps everyone focused under pressure',
  ],
  hacker: [
    'bypasses the firewall',
    'disables the security cameras',
    'cracks the encryption',
    'loops the surveillance footage',
    'gains admin access to the mainframe',
  ],
  distraction: [
    'creates the perfect diversion',
    'starts an impromptu flash mob',
    "convinces security they're a celebrity",
    'stages a dramatic argument',
    'performs an amazing street magic trick',
  ],
  getaway: [
    'finds the perfect escape route',
    'outmaneuvers pursuing security',
    'executes a Hollywood-worthy chase scene',
    'navigates through heavy traffic',
    'pulls off an impossible parking maneuver',
  ],
  'inside-person': [
    'provides crucial intel',
    'disables the alarm system from within',
    'creates a window of opportunity',
    'feeds false information to security',
    'opens the locked door at the perfect moment',
  ],
  lookout: [
    'spots incoming security',
    'identifies the perfect timing',
    'warns the team of danger',
    'tracks guard patrol patterns',
    'notices a crucial detail others missed',
  ],
};

const COMPLICATIONS = [
  'A security guard decides to take an unscheduled break right in the wrong place',
  "The building's Wi-Fi goes down, disrupting the hacker's connection",
  'A group of tourists shows up for an unexpected photo opportunity',
  'The target location is hosting a surprise birthday party',
  'A food truck parks right outside, attracting a crowd',
  'The elevator breaks down at the worst possible moment',
  "A fire drill is announced over the building's PA system",
  'The janitor decides to clean the exact area you need to access',
  'A news crew arrives to film a completely unrelated story',
  "The building's motion sensors are more sensitive than expected",
];

const PLOT_TWISTS = [
  'The target was a decoy! The real prize is hidden somewhere else',
  'One of the security guards is actually an undercover Redditor who recognizes the crew',
  "The building's AI system has become sentient and is trying to help",
  'The target location is actually a front for an even bigger heist operation',
  'A rival crew of TikTokers is attempting the same heist simultaneously',
  'The "security system" is just a bunch of cardboard cutouts',
  "The target turns out to be worthless, but there's something much better nearby",
  "The building owner is live-streaming the whole thing thinking it's performance art",
  'The crew discovers the target is actually a time capsule from 2005',
  "Plot twist: this was all an elaborate job interview for Reddit's security team",
];

export async function generateHeistTargets(): Promise<HeistTarget[]> {
  // Shuffle and select 4-6 random targets
  const shuffled = [...HEIST_TARGETS].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 4 + Math.floor(Math.random() * 3));

  return selected.map((target) => ({
    ...target,
    votes: 0,
  }));
}

export async function generateHeistEvent(
  _target: HeistTarget,
  crew: PlayerRole[],
  previousEvents: HeistEvent[]
): Promise<HeistEvent> {
  // Safety check for empty crew
  if (crew.length === 0) {
    return {
      id: `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'complication',
      message: 'The heist continues with mysterious circumstances... where is everyone?',
      timestamp: Date.now(),
      aiGenerated: true,
    };
  }

  const eventTypes = ['success', 'failure', 'complication', 'twist'] as const;

  // Bias towards success early on, more complications later
  const eventCount = previousEvents.length;
  let weights = [0.4, 0.2, 0.3, 0.1]; // success, failure, complication, twist

  if (eventCount > 3) {
    weights = [0.3, 0.3, 0.3, 0.1]; // More balanced later
  }
  if (eventCount > 6) {
    weights = [0.2, 0.4, 0.2, 0.2]; // More dramatic towards the end
  }

  // Select event type based on weights
  const random = Math.random();
  let cumulative = 0;
  let selectedType: (typeof eventTypes)[number] = eventTypes[0];

  for (let i = 0; i < eventTypes.length; i++) {
    cumulative += weights[i]!;
    if (random <= cumulative) {
      selectedType = eventTypes[i]!;
      break;
    }
  }

  // Generate the event message
  let message = '';
  const randomCrew = crew[Math.floor(Math.random() * crew.length)];

  if (!randomCrew) {
    // Fallback if no crew members
    message = 'The heist continues with mysterious circumstances...';
  } else {
    switch (selectedType) {
      case 'success': {
        const template =
          EVENT_TEMPLATES.success[Math.floor(Math.random() * EVENT_TEMPLATES.success.length)]!;
        const action =
          ROLE_ACTIONS[randomCrew.role][
            Math.floor(Math.random() * ROLE_ACTIONS[randomCrew.role].length)
          ]!;
        message = template.replace('{role}', randomCrew.username).replace('{action}', action);
        break;
      }
      case 'failure': {
        const template =
          EVENT_TEMPLATES.failure[Math.floor(Math.random() * EVENT_TEMPLATES.failure.length)]!;
        const action =
          ROLE_ACTIONS[randomCrew.role][
            Math.floor(Math.random() * ROLE_ACTIONS[randomCrew.role].length)
          ]!;
        message = template.replace('{role}', randomCrew.username).replace('{action}', action);
        break;
      }
      case 'complication': {
        const template =
          EVENT_TEMPLATES.complication[
            Math.floor(Math.random() * EVENT_TEMPLATES.complication.length)
          ]!;
        const situation = COMPLICATIONS[Math.floor(Math.random() * COMPLICATIONS.length)]!;
        message = template.replace('{situation}', situation).replace('{role}', randomCrew.username);
        break;
      }
      case 'twist': {
        const template =
          EVENT_TEMPLATES.twist[Math.floor(Math.random() * EVENT_TEMPLATES.twist.length)]!;
        const twist = PLOT_TWISTS[Math.floor(Math.random() * PLOT_TWISTS.length)]!;
        message = template.replace('{twist}', twist);
        break;
      }
    }
  }

  return {
    id: `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type: selectedType,
    message,
    timestamp: Date.now(),
    aiGenerated: true,
  };
}
