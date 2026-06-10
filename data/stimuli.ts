export type Stimulus = {
  slug: string;
  title: string;
  trigger: string;
  intensity: number;
  copy: string;
  visual: StimulusVisualKind;
};

export type StimulusVisualKind =
  | "brain"
  | "pill-bottle"
  | "kiss-banana"
  | "intimate-contact"
  | "cigarette"
  | "runner"
  | "sugar-cubes"
  | "phone"
  | "slot-machine"
  | "trophy"
  | "spark-eye";

export const stimuli: Stimulus[] = [
  {
    slug: "sex",
    title: "SEX",
    trigger: "BIOLOGICAL DRIVE",
    intensity: 82,
    copy: "Ancient reward circuitry turns contact, anticipation, and novelty into a hard bright signal.",
    visual: "intimate-contact"
  },
  {
    slug: "exercise",
    title: "EXERCISE",
    trigger: "EFFORT / RELIEF",
    intensity: 61,
    copy: "Stress, movement, and recovery create a cleaner pulse, but the loop still remembers the lift.",
    visual: "runner"
  },
  {
    slug: "nicotine",
    title: "NICOTINE",
    trigger: "FAST UPTAKE",
    intensity: 74,
    copy: "A short spike with a narrow half-life. The hand returns before the mind writes the reason.",
    visual: "cigarette"
  },
  {
    slug: "drugs",
    title: "DRUGS",
    trigger: "CHEMICAL OVERRIDE",
    intensity: 96,
    copy: "Direct force on the reward pathway can teach the system a false emergency.",
    visual: "pill-bottle"
  },
  {
    slug: "sugar",
    title: "SUGAR",
    trigger: "PALATABLE HIT",
    intensity: 67,
    copy: "Sweetness, texture, and availability compress hunger into a repeatable cue.",
    visual: "sugar-cubes"
  },
  {
    slug: "social",
    title: "SOCIAL MEDIA",
    trigger: "VARIABLE REWARD",
    intensity: 88,
    copy: "Notifications arrive on an unstable schedule, which makes the next check feel diagnostic.",
    visual: "phone"
  },
  {
    slug: "gambling",
    title: "GAMBLING",
    trigger: "NEAR MISS",
    intensity: 93,
    copy: "Loss, hope, and random reinforcement are folded into one bright mechanical promise.",
    visual: "slot-machine"
  },
  {
    slug: "achievement",
    title: "ACHIEVEMENT",
    trigger: "STATUS CONFIRM",
    intensity: 70,
    copy: "The badge, the score, the public proof. A useful signal can become the entire map.",
    visual: "trophy"
  },
  {
    slug: "novelty",
    title: "NOVELTY",
    trigger: "UNKNOWN INPUT",
    intensity: 79,
    copy: "The brain leans toward the new before it knows whether the new is worth keeping.",
    visual: "spark-eye"
  }
];
