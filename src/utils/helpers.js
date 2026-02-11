const MIN_BID_ETH = 0.5;
const MAX_BID_ETH = 5.5;
const MAX_HOURS_AHEAD = 48;
const MS_IN_SECOND = 1000;
const MS_IN_MINUTE = MS_IN_SECOND * 60;
const MS_IN_HOUR = MS_IN_MINUTE * 60;

const NFT_IMAGES = [
  'https://picsum.photos/seed/nft1/400/400',
  'https://picsum.photos/seed/nft2/400/400',
  'https://picsum.photos/seed/nft3/400/400',
  'https://picsum.photos/seed/nft4/400/400',
  'https://picsum.photos/seed/nft5/400/400',
  'https://picsum.photos/seed/nft6/400/400',
  'https://picsum.photos/seed/nft7/400/400',
  'https://picsum.photos/seed/nft8/400/400',
];

export const FALLBACK_NFT_NAMES = [
  'CryptoPunks',
  'Bored Ape Yacht Club',
  'Mutant Ape Yacht Club',
  'Azuki',
  'CloneX',
  'Doodles',
  'Moonbirds',
  'Art Blocks',
  'Pudgy Penguins',
  'World of Women',
  'Cool Cats',
  'Meebits',
];

export function getRandomImage() {
  return NFT_IMAGES[Math.floor(Math.random() * NFT_IMAGES.length)];
}

export function generateRandomBid() {
  return (Math.random() * (MAX_BID_ETH - MIN_BID_ETH) + MIN_BID_ETH).toFixed(2);
}

export function generateRandomEndDate() {
  const hoursAhead = Math.floor(Math.random() * MAX_HOURS_AHEAD) + 1;
  return Date.now() + hoursAhead * MS_IN_HOUR;
}

export function getTimeRemaining(endDate) {
  const total = endDate - Date.now();

  if (total <= 0) {
    return { hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    hours: Math.floor(total / MS_IN_HOUR),
    minutes: Math.floor((total / MS_IN_MINUTE) % 60),
    seconds: Math.floor((total / MS_IN_SECOND) % 60),
  };
}

export function padZero(num) {
  return String(num).padStart(2, '0');
}
