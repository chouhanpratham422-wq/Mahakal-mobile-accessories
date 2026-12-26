// Representative free-licence photos from Unsplash.
// To use your own shop photo: copy it to public/images/ and replace the value
// with its path, e.g.  covers: { src: 'images/covers.jpg', alt: '...' }
const u = id => `https://images.unsplash.com/photo-${id}`;

export const images = {
  about: { src: u('1639776738932-956082f0b704'), alt: 'Gloved hands holding a mobile phone' },
  covers: { src: u('1535157412991-2ef801c1748b'), alt: 'Four mobile covers in different colours' },
  glass: { src: u('1695973056909-67189edc1c9e'), alt: 'Smartphone with a clear, flat display' },
  audio: { src: u('1546435770-a3e426bf472b'), alt: 'Black wireless headphones on a desk' },
  chargers: { src: u('1583863788434-e58a36330cf0'), alt: 'White charging adapter on a table' },
  speakers: { src: u('1589003077984-894e133dabab'), alt: 'Black and silver portable speaker' },
  stands: { src: u('1793689217870-868ae2db7baa'), alt: 'Desk with a phone stand, laptop and keyboard' },
  repairMain: { src: u('1550041473-d296a3a8a18a'), alt: 'Technician repairing an Android smartphone' },
  repairTools: { src: u('1746005718004-1f992c399428'), alt: 'Opened smartphone and repair tools on a mat' }
};

export const gallery = [
  { src: u('1606220588913-b3aacb4d2f46'), alt: 'Wireless earbuds', category: 'Accessories' },
  { src: u('1746005514011-ea00280f3b6e'), alt: 'Phone parts laid out on a repair mat', category: 'Repairing' },
  { src: u('1623393884989-cb3663e431c5'), alt: 'Mobile cover on a wooden table', category: 'Accessories' },
  { src: u('1539331586018-346b53b2aaa4'), alt: 'Person fixing a phone', category: 'Repairing' },
  { src: u('1624978960894-bed9218acd39'), alt: 'Headphones on a black surface', category: 'Accessories' },
  { src: u('1746006084492-24a8fd02710a'), alt: 'Smartphone with a broken screen', category: 'Repairing' },
  { src: u('1603539444875-76e7684265f6'), alt: 'White USB charging cable', category: 'Accessories' },
  { src: u('1582978571763-2d039e56f0c3'), alt: 'Portable speaker on a wooden table', category: 'Accessories' }
];
