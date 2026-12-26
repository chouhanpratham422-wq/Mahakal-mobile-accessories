import { BatteryCharging, Cable, Gem, Headphones, Headset, ScanSearch, ShieldCheck, Smartphone, Speaker, TabletSmartphone, Wallet, Wrench } from 'lucide-react';

export const products = [
  { key: 'covers', title: 'Mobile Covers', text: 'Everyday protection with a look that suits you. Tell us your phone model and ask about covers.', icon: Smartphone },
  { key: 'glass', title: 'Tempered Glass', text: 'Help guard your screen against scratches and daily wear. Enquire for your handset model.', icon: ShieldCheck },
  { key: 'audio', title: 'Earphones & Headphones', text: 'Listen to music and take calls your way, with wired and wireless styles to ask about.', icon: Headphones },
  { key: 'chargers', title: 'Chargers & Charging Cables', text: 'Keep your devices powered. Ask us which charger or cable matches your phone.', icon: Cable },
  { key: 'speakers', title: 'Speakers', text: 'Bring more sound to your room or your trip with portable speaker options.', icon: Speaker },
  { key: 'stands', title: 'Mobile Stands', text: 'Comfortable, hands-free viewing for your desk, study table or counter.', icon: TabletSmartphone }
];

export const repairServices = [
  { title: 'Mobile repair assistance', text: 'Bring your phone in and talk through the problem with us.', icon: Wrench },
  { title: 'Screen enquiries', text: 'Cracked, blank or unresponsive display? Ask what can be done.', icon: Smartphone },
  { title: 'Charging & battery enquiries', text: 'Slow charging, fast drain or a loose port: share the symptoms.', icon: BatteryCharging },
  { title: 'General troubleshooting', text: 'Sound, network or software trouble: we can help you work out the next step.', icon: ScanSearch }
];

export const features = [
  { title: 'Quality Accessories', text: 'A focus on useful accessories chosen for everyday use.', icon: Gem },
  { title: 'Helpful Customer Support', text: 'Friendly guidance to match an accessory to your phone and needs.', icon: Headset },
  { title: 'Affordable Options', text: 'Tell us your budget and ask about the choices that fit it.', icon: Wallet },
  { title: 'Mobile Repair Assistance', text: 'Accessories and repair enquiries handled at one local shop.', icon: Wrench }
];
