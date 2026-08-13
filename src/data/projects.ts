import { Project } from '@/types';
import { imageSrc } from '@/lib/images';

export const projects: Project[] = [
  {
    title: 'Yamaha R15',
    slug: 'yamaha-r15-blue-galaxy',
    category: 'motor',
    description: 'Custom Blue Galaxy',
    thumbnail: imageSrc('motor1.png'),
    gallery: [
      imageSrc('motor1.png'),
      imageSrc('motor2.png'),
      imageSrc('motor3.png'),
    ],
  },
  {
    title: 'Kawasaki Ninja 250',
    slug: 'kawasaki-ninja-250-tribal',
    category: 'motor',
    description: 'Tribal Edition',
    thumbnail: imageSrc('motor2.png'),
    gallery: [
      imageSrc('motor2.png'),
      imageSrc('motor3.png'),
      imageSrc('motor1.png'),
    ],
  },
  {
    title: 'Honda Civic',
    slug: 'honda-civic-racing-stripe',
    category: 'mobil',
    description: 'Blue Racing Stripe',
    thumbnail: imageSrc('motor3.png'),
    gallery: [
      imageSrc('motor3.png'),
      imageSrc('motor1.png'),
      imageSrc('motor2.png'),
    ],
  },
  {
    title: 'Toyota Hilux',
    slug: 'toyota-hilux-army',
    category: 'mobil',
    description: 'Camouflage Army',
    thumbnail: imageSrc('motor1.png'),
    gallery: [
      imageSrc('motor1.png'),
      imageSrc('motor2.png'),
      imageSrc('motor3.png'),
    ],
  },
  {
    title: 'Hino 500',
    slug: 'hino-500-airbrush',
    category: 'truck',
    description: 'Full Airbrush Concept',
    thumbnail: imageSrc('motor2.png'),
    gallery: [
      imageSrc('motor2.png'),
      imageSrc('motor3.png'),
      imageSrc('motor1.png'),
    ],
  },
  {
    title: 'Mitsubishi Fuso',
    slug: 'mitsubishi-fuso-red-black',
    category: 'truck',
    description: 'Red Black Edition',
    thumbnail: imageSrc('motor3.png'),
    gallery: [
      imageSrc('motor3.png'),
      imageSrc('motor1.png'),
      imageSrc('motor2.png'),
    ],
  },
];
