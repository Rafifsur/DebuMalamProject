import { Service } from '@/types';
import { imageSrc } from '@/lib/images';

export const services: Service[] = [
  {
    title: 'Motor Custom',
    slug: 'motor-custom',
    description: 'Custom paint motor dengan detail presisi dan finishing premium.',
    features: ['Sport Bike', 'Matic / Cub', 'Cafe Racer', 'Trail & Adventure'],
    image: imageSrc('motor1.png'),
  },
  {
    title: 'Mobil Custom',
    slug: 'mobil-custom',
    description: 'Warna & desain custom untuk mobil sesuai keinginan Anda.',
    features: ['Sedan', 'SUV & MPV', 'City Car', 'Sports Car'],
    image: imageSrc('motor2.png'),
  },
  {
    title: 'Truck Custom',
    slug: 'truck-custom',
    description: 'Cat custom untuk truck dengan hasil tahan lama dan berkualitas.',
    features: ['Box Truck', 'Dump Truck', 'Pickup', 'Trailer'],
    image: imageSrc('motor3.png'),
  },
];
