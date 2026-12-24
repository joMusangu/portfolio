export interface Channel {
  number: number;
  path: string;
  label: string;
  program: string;
  accent: string;
}

export const CHANNELS: Channel[] = [
  {
    number: 1,
    path: '/',
    label: 'Home',
    program: 'Tshisau Musangu · Software engineer',
    accent: '#f5b942',
  },
  {
    number: 2,
    path: '/projects',
    label: 'Projects',
    program: 'Full-stack apps, ML models & tools',
    accent: '#4cc9f0',
  },
  {
    number: 3,
    path: '/contact',
    label: 'Contact',
    program: "Let's build something together",
    accent: '#f472b6',
  },
];

export const channelForPath = (path: string): Channel =>
  CHANNELS.find(channel => channel.path === path) ?? CHANNELS[0];

export const formatChannelNumber = (number: number): string =>
  number.toString().padStart(2, '0');
