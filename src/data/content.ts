// All editable site copy lives here.

export const couple = {
  first: 'Isaac',
  second: 'Kaitlyn',
  date: 'November 18',
  rsvpBy: 'May 18',
};

export interface StoryChapter {
  year: string;
  title: string;
  body: string;
}

export const story: StoryChapter[] = [
  {
    year: '2015',
    title: 'Where it began',
    body: 'We met in eighth-grade English class. Long before anything else, we were friends — and we stayed friends through the years that followed.',
  },
  {
    year: '2019',
    title: 'A skateboarding date',
    body: 'Junior year of high school, a skateboarding date turned our friendship into something more. We’ve been together ever since.',
  },
  {
    year: 'Seven years later',
    title: 'The proposal',
    body: 'In Oregon, Isaac asked Kaitlyn to marry him, and told her he wanted to spend eternity with her.',
  },
];

// Optional: drop a photo in /public and set e.g. '/our-photo.jpg'
export const storyPhoto: string | null = '/our-story.jpg';
export const stSpyridonIcon = '/saint_spyridon_icon.jpg'

export interface Venue {
  label: string;
  name: string;
  address: string;
  mapsQuery: string;
  icon?: { src: string; alt: string };
}

export interface ScheduleEvent {
  time: string;
  title: string;
  detail: string;
}

export interface ScheduleSegment {
  venue: Venue;
  events: ScheduleEvent[];
}

// The schedule is still being finalized — times here are a first draft.
export const schedule: ScheduleSegment[] = [
  {
    venue: {
      label: 'The Ceremony',
      name: 'St. Spyridon Orthodox Christian Church',
      address: 'Upland, California',
      mapsQuery: 'St. Spyridon Orthodox Church, Upland, CA',
      icon: { src: '/saint_spyridon_icon.jpg', alt: 'Icon of St. Spyridon' },
    },
    events: [
      { time: '3:00 PM', title: 'Ceremony', detail: 'An Orthodox Christian wedding · until 4:30 PM' },
    ],
  },
  {
    venue: {
      label: 'The Reception',
      name: '3568 Autumn Avenue',
      address: 'Chino Hills, California',
      mapsQuery: '3568 Autumn Avenue, Chino Hills, CA',
    },
    events: [
      { time: '5:00 PM', title: 'Cocktail Hour', detail: 'Drinks & bites' },
      { time: '6:00 PM', title: 'Dinner', detail: 'A seated dinner with toasts' },
      { time: '7:30 PM', title: 'First Dance', detail: 'Then the dance floor opens' },
      { time: '8:30 PM', title: 'Cake Cutting', detail: 'Something sweet' },
      { time: 'Till late', title: 'Dancing', detail: 'The party goes on until the night ends' },
    ],
  },
];
