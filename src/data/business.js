// All business details live here. Edit once, updates everywhere.
const address = '48 Subhash Marg, Nalcha Darwaja, Dhar, Madhya Pradesh, India';

export const business = {
  name: 'MAHAKAL MOBILE ACCESSORIES',
  tagline: 'Accessories that fit your style.',
  address,
  phoneDisplay: '+91 95161 80166',
  phoneHref: 'tel:+919516180166',
  whatsappNumber: '919516180166',
  hours: '10 AM – 9 PM',
  instagram: 'https://www.instagram.com/mahakalmobileaccessories123?fqnt=MTQzZXB1MDQ5YjZ1eA==',
  mapsUrl: 'https://maps.app.goo.gl/g9z8R5S43T7fwun49',
  // LOGO: put your logo file at public/images/logo.png, then change null to 'images/logo.png'
  logo: 'images/logo.png'
};

export const whatsappLink = (message = 'Hello Mahakal Mobile Accessories, I have an enquiry.') =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'repair', label: 'Repairing' },
  { id: 'why', label: 'Why Us' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' }
];
