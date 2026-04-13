import { DanceClass } from './types';
import { format } from 'date-fns';

const today = format(new Date(), 'yyyy-MM-dd');

export const INITIAL_CLASSES: DanceClass[] = [
  {
    id: '1',
    name: 'Hiphop Foundation',
    style: 'Choreography',
    teacher: 'Kyo',
    startTime: '19:30',
    endTime: '21:00',
    location: '5KM Studio',
    studio: 'Main Hall',
    privacy: 'buddies',
    date: today,
    musicLink: 'https://music.163.com/song?id=12345',
    videoLink: 'https://www.youtube.com/watch?v=12345',
  },
  {
    id: '2',
    name: 'Jazz Advance',
    style: 'Jazz',
    teacher: 'Elena',
    startTime: '18:00',
    endTime: '19:30',
    location: '5KM Studio',
    studio: 'Room B',
    privacy: 'public',
    date: today,
  }
];
