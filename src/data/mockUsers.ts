import {User} from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sakshi',
    email: 'sakshi@gmail.com',
    password: 'password123',
  },
];

export const storedUsers: User[] = [...mockUsers];
