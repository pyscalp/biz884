import { Users, Building, Globe, Heart, ShoppingCart, Package, MapPin, Phone, Mail, Clock, Star } from 'lucide-react';

export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export const services = [
  {
    title: 'Seblak Original',
    description: 'Perpaduan kerupuk, makaroni, dan bumbu khas yang pedasnya bikin nagih.',
    price: 'Rp 15.000',
    icon: ShoppingCart,
    features: ['Kerupuk', 'Makaroni', 'Telur', 'Sayuran'],
  },
  {
    title: 'Seblak Ceker',
    description: 'Tambahan ceker ayam empuk yang meresap bumbu pedas, favorit para pecinta seblak.',
    price: 'Rp 20.000',
    icon: Package,
    features: ['Kerupuk', 'Makaroni', 'Telur', 'Ceker Ayam', 'Sayuran'],
  },
  {
    title: 'Seblak Seafood',
    description: 'Nikmati sensasi pedas dengan topping seafood segar seperti udang dan cumi.',
    price: 'Rp 25.000',
    icon: Globe, // Using Globe as a general 'diverse' or 'global' ingredient icon
    features: ['Kerupuk', 'Makaroni', 'Telur', 'Udang', 'Cumi', 'Sayuran'],
  },
  {
    title: 'Seblak Komplit',
    description: 'Semua ada! Kombinasi lengkap isian seblak untuk pengalaman pedas maksimal.',
    price: 'Rp 30.000',
    icon: Star, // Using Star for 'premium' or 'complete'
    features: ['Kerupuk', 'Makaroni', 'Telur', 'Ceker', 'Udang', 'Cumi', 'Sosis', 'Bakso', 'Sayuran'],
  },
];

export const testimonials = [
  {
    name: 'Budi Santoso',
    quote: 'Seblak Sangar memang paling juara! Pedasnya pas, bumbunya medok, bikin ketagihan terus.',
    rating: 5,
  },
  {
    name: 'Siti Aminah',
    quote: 'Setiap kali kangen seblak, pasti ke sini. Rasanya otentik dan porsinya banyak, harga terjangkau!',
    rating: 5,
  },
  {
    name: 'Rina Dewi',
    quote: 'Pelayanannya cepat, tempatnya bersih. Seblak Cekernya recommended banget!',
    rating: 4,
  },
];

export const galleryImages = [
  { src: '/images/gallery-1.svg', alt: 'Seblak Sangar dish 1', category: 'Original' },
  { src: '/images/gallery-2.svg', alt: 'Seblak Sangar dish 2', category: 'Ceker' },
  { src: '/images/gallery-3.svg', alt: 'Seblak Sangar dish 3', category: 'Seafood' },
  { src: '/images/gallery-4.svg', alt: 'Seblak Sangar dish 4', category: 'Komplit' },
  { src: '/images/gallery-5.svg', alt: 'Seblak Sangar dish 5', category: 'Toppings' },
  { src: '/images/gallery-6.svg', alt: 'Seblak Sangar dish 6', category: 'Spicy' },
];

export const contactInfo = [
  { icon: MapPin, text: 'Jl. Pedas Nikmat No. 123, Kota Rasa, Indonesia' },
  { icon: Phone, text: '+62 812 3456 7890' },
  { icon: Mail, text: 'info@seblaksangar.com' },
  { icon: Clock, text: 'Senin - Minggu: 10.00 - 22.00 WIB' },
];

export const socialLinks = [
  { icon: Users, name: 'Facebook', url: '#' }, // Using Users for social media presence
  { icon: Building, name: 'Instagram', url: '#' }, // Using Building for business presence
  { icon: Globe, name: 'Twitter', url: '#' }, // Using Globe for global reach
];

export const teamMembers = [
  { name: 'Chef Budi', role: 'Head Chef', image: '/images/gallery-1.svg', description: 'Pencipta resep rahasia Seblak Sangar.' },
  { name: 'Ibu Ani', role: 'Operations Manager', image: '/images/gallery-2.svg', description: 'Menjaga kualitas dan pelayanan terbaik.' },
  { name: 'Pak Adi', role: 'Marketing Lead', image: '/images/gallery-3.svg', description: 'Membawa Seblak Sangar dikenal luas.' },
];

export const values = [
  { icon: Heart, title: 'Kualitas Terbaik', description: 'Kami hanya menggunakan bahan-bahan segar pilihan.' },
  { icon: Users, title: 'Pelayanan Ramah', description: 'Kepuasan pelanggan adalah prioritas utama kami.' },
  { icon: Globe, title: 'Inovasi Rasa', description: 'Terus berinovasi menciptakan varian seblak baru.' },
];