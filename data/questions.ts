export type Question = {
  id: number;
  question: string;
  options: string[];
};

export const questions: Question[] = [
  {
    id: 0,
    question: "If we go on a trip together, I would most likely:",
    options: [
      "Plan everything",
      "Take photos",
      "Focus on food",
      "Just vibes"
    ]
  },
  {
    id: 1,
    question: "In our friend group, I am usually the:",
    options: [
      "Funny one",
      "Quiet one",
      "Responsible one",
      "Listener"
    ]
  },
  {
    id: 2,
    question: "My favorite type of movies are:",
    options: [
      "Action",
      "Romantic",
      "Comedy",
      "Horror"
    ]
  },
  {
    id: 3,
    question: "If I had to eat one thing forever:",
    options: [
      "Pizza",
      "Biryani",
      "Karahi",
      "Pulao"
    ]
  },
  {
    id: 4,
    question: "When I’m upset, I usually:",
    options: [
      "Talk to someone",
      "Stay alone",
      "Distract myself",
      "Overthink"
    ]
  },
  {
    id: 5,
    question: "I value most in friendship:",
    options: [
      "Loyalty",
      "Honesty",
      "Fun & laughter",
      "Support in hard times"
    ]
  },
  {
    id: 6,
    question: "My ideal weekend looks like:",
    options: [
      "Family time",
      "Watching movies/series",
      "Gaming all day",
      "Sleeping peacefully"
    ]
  },
  {
    id: 7,
    question: "If I become rich one day, I would:",
    options: [
      "Travel the world",
      "Start a business",
      "Suppport family first",
      "Donate to charity",
    ]
  },
  {
    id: 8,
    question: "Our friendship is strongest because:",
    options: [
      "We understand each other",
      "We support each other",
      "We know secrets of each other",
      "We’ve been through tough times"
    ]
  },
  {
    id: 9,
    question: "If I had a superpower, I’d choose:",
    options: [
      "Teleportation",
      "Mind reading",
      "Time travel",
      "Invisibility"
    ]
  }
];
