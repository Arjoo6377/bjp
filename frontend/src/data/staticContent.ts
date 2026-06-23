import { images } from './images'

export const profile = {
  name: 'Rajeev Jaitly',
  designation: 'National Spokesperson',
  constituency: 'Bharatiya Janata Party (BJP)',
  party: 'Bharatiya Janata Party',
  tagline: 'Voice of the Nation · Committed to Viksit Bharat',
  photo: images.profile,
  intro:
    'A trusted voice of the BJP across regional and national platforms — communicating policy perspectives, addressing public issues, and championing the vision of a developed, inclusive India.',
  email: 'Jaitly.rajeev@gmail.com',
  phone: '',
  address: 'BJP Headquarters, New Delhi',
  social: {
    facebook: 'https://www.facebook.com/share/1BJiaQktuu/',
    twitter: 'https://x.com/RajeevJaitly',
    instagram: 'https://instagram.com/rajeevjaitly',
    youtube: '',
    linkedin: 'https://in.linkedin.com/in/rajeevjaitlybjp',
  },
}

export const mainNavLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

export const mediaDropdown = [
  { label: 'Media Coverage', path: '/media' },
  { label: 'Photo Gallery', path: '/gallery' },
  { label: 'Video Gallery', path: '/videos' },
]

export const navLinks = [
  ...mainNavLinks.filter((l) => l.path !== '/'),
  ...mediaDropdown,
]

export const aboutContent = {
  introduction:
    'Rajeev Jaitly is a prominent political leader and respected public figure in India, playing a significant role in the Bharatiya Janata Party\'s (BJP) national media and communication framework. As a National Spokesperson of the BJP, he serves as a trusted voice of the party across regional and national platforms, effectively communicating policy perspectives, addressing important public issues, and engaging in meaningful political discourse.',
  politicalBackground:
    'Through his articulate representation of the party\'s vision, he actively contributes towards the mission of Viksit Bharat (Developed India) — a nation driven by inclusive growth, innovation, good governance, and sustainable development.',
  publicService: '',
  vision:
    'Building a Viksit Bharat through inclusive growth, innovation, good governance, and sustainable development — empowering every citizen to participate in the nation\'s progress.',
  ideology: '',
  achievements: [] as string[],
  responsibilities: [] as string[],
}

export type KeyHighlight = {
  title: string
  image: string
  description: string
  /** Use contain for tall/portrait photos so nothing is cropped. */
  imageFit?: 'cover' | 'contain'
}

export const keyHighlights: KeyHighlight[] = [
  {
    title: 'National Spokesperson',
    image: images.highlights.spokesperson,
    imageFit: 'contain',
    description: 'Bharatiya Janata Party (BJP) — the trusted voice of the party on national and regional platforms.',
  },
  {
    title: 'Political Communication & Public Engagement',
    image: images.highlights.communication,
    description: 'Effectively communicating policy perspectives and engaging citizens in meaningful political discourse.',
  },
  {
    title: 'Media Representation & Public Affairs',
    image: images.highlights.media,
    description: 'Representing the BJP across television debates, interviews, press conferences, and media interactions.',
  },
  {
    title: 'Leadership & Nation Building Initiatives',
    image: images.highlights.leadership,
    description: 'Contributing to the mission of Viksit Bharat through leadership, governance advocacy, and public service.',
  },
]

export const homeHighlights = keyHighlights

export const publicWork = keyHighlights.map((item) => ({
  title: item.title,
  category: 'Leadership',
  image: item.image,
  description: item.description,
  impact: 'BJP · Viksit Bharat',
}))

export const mediaCoverageIntro =
  'Featured appearances across leading news and media platforms, showcasing political discussions, public engagement, interviews, and national conversations.'

export const featuredChannels = [
  {
    name: 'ABP News',
    description: 'Political discussions, current affairs analysis, and media appearances.',
    videoUrl: 'https://youtu.be/GY-0ODTVZds',
  },
  {
    name: 'Zee News',
    description: 'Television debates and public policy conversations.',
    videoUrl: 'https://youtu.be/X8jQ1Oyr7i4',
  },
  {
    name: 'News India',
    description: 'Media interaction and public discourse coverage.',
    videoUrl: 'https://youtu.be/CVWgJySqM-Y',
  },
  {
    name: 'Zee Salaam',
    description: 'Public affairs discussions and media engagement.',
    videoUrl: 'https://youtu.be/f6jSgt5fnQk',
  },
]

export const mediaCoverageFooter =
  'Stay updated with the latest television appearances, debates, interviews, and media interactions.'

export type VideoPlatform = 'instagram' | 'facebook'
export type VideoCategory = 'tv-debate' | 'interview' | 'public-speech'

export type VideoItem = {
  id: string
  title: string
  sourceUrl: string
  thumbnail: string
  category: VideoCategory
  date: string
  platform: VideoPlatform
  /** Facebook only: paste href from Facebook → Embed (watch?v=… or /videos/… URL). */
  embedHref?: string
}

export const videos: VideoItem[] = [
  {
    id: '1',
    title: 'Media Reel',
    sourceUrl: 'https://www.instagram.com/reel/DYXaec3IOr3/',
    thumbnail: images.media.interview,
    category: 'interview',
    date: '2026-05-08',
    platform: 'instagram',
  },
  {
    id: '2',
    title: 'Featured Reel',
    sourceUrl: 'https://www.instagram.com/reel/DQHcdBqinD1/',
    thumbnail: images.media.news1,
    category: 'tv-debate',
    date: '2026-05-18',
    platform: 'instagram',
  },
  {
    id: '3',
    title: 'Featured Reel',
    sourceUrl: 'https://www.instagram.com/reel/DGXjwZvPJXo/',
    thumbnail: images.media.debate,
    category: 'tv-debate',
    date: '2026-05-16',
    platform: 'instagram',
  },
  {
    id: '4',
    title: 'Media Reel',
    sourceUrl: 'https://www.instagram.com/reel/DYZ7tKrlDLZ/',
    thumbnail: images.media.interview,
    category: 'interview',
    date: '2026-05-06',
    platform: 'instagram',
  },
  {
    id: '5',
    title: 'Featured Reel',
    sourceUrl: 'https://www.instagram.com/reel/DFj9-5hpJUn/',
    thumbnail: images.media.debate,
    category: 'tv-debate',
    date: '2026-05-12',
    platform: 'instagram',
  },
  {
    id: '6',
    title: 'Media Reel',
    sourceUrl: 'https://www.instagram.com/reel/DYJ0jqqlZrb/',
    thumbnail: images.media.interview,
    category: 'interview',
    date: '2026-05-10',
    platform: 'instagram',
  },
  {
    id: '7',
    title: 'Featured Reel',
    sourceUrl: 'https://www.instagram.com/reel/C4f1cSvvMSH/',
    thumbnail: images.media.debate,
    category: 'tv-debate',
    date: '2026-05-20',
    platform: 'instagram',
  },
  {
    id: '8',
    title: 'Featured Reel',
    sourceUrl: 'https://www.instagram.com/reel/DGN1vVpsc6t/',
    thumbnail: images.media.news1,
    category: 'tv-debate',
    date: '2026-05-14',
    platform: 'instagram',
  },
  {
    id: '9',
    title: 'Media Reel',
    sourceUrl: 'https://www.instagram.com/reel/DOvhZVoDPvf/',
    thumbnail: images.media.interview,
    category: 'interview',
    date: '2026-05-04',
    platform: 'instagram',
  },
  {
    id: '10',
    title: 'Public Address',
    sourceUrl: 'https://www.instagram.com/reel/DTIpHF-EaUc/',
    thumbnail: images.media.press,
    category: 'public-speech',
    date: '2026-05-02',
    platform: 'instagram',
  },
  {
    id: '11',
    title: 'Public Address',
    sourceUrl: 'https://www.instagram.com/reel/DPROLT1kx-i/',
    thumbnail: images.media.press,
    category: 'public-speech',
    date: '2026-04-30',
    platform: 'instagram',
  },
  {
    id: '12',
    title: 'Featured Video',
    sourceUrl: 'https://www.facebook.com/reel/2102450540291649',
    embedHref: 'https://www.facebook.com/reel/2102450540291649',
    thumbnail: images.media.debate,
    category: 'tv-debate',
    date: '2026-05-22',
    platform: 'facebook',
  },
  {
    id: '13',
    title: 'Featured Video',
    sourceUrl: 'https://www.facebook.com/reel/750759570764864',
    embedHref: 'https://www.facebook.com/reel/750759570764864',
    thumbnail: images.media.news1,
    category: 'tv-debate',
    date: '2026-05-21',
    platform: 'facebook',
  },
  {
    id: '14',
    title: 'Featured Video',
    sourceUrl: 'https://www.facebook.com/reel/784514824076962',
    embedHref: 'https://www.facebook.com/reel/784514824076962',
    thumbnail: images.media.interview,
    category: 'interview',
    date: '2026-05-20',
    platform: 'facebook',
  },
  {
    id: '15',
    title: 'Featured Video',
    sourceUrl: 'https://www.facebook.com/reel/1273200591285343',
    embedHref: 'https://www.facebook.com/reel/1273200591285343',
    thumbnail: images.media.press,
    category: 'public-speech',
    date: '2026-05-19',
    platform: 'facebook',
  },
  {
    id: '16',
    title: 'Featured Video',
    sourceUrl: 'https://www.facebook.com/reel/1248539920733208',
    embedHref: 'https://www.facebook.com/reel/1248539920733208',
    thumbnail: images.media.debate,
    category: 'tv-debate',
    date: '2026-05-18',
    platform: 'facebook',
  },
]

export const featuredVideos: VideoItem[] = [
  ...videos.filter((video) => video.platform === 'instagram').slice(0, 6),
  ...videos.filter((video) => video.platform === 'facebook'),
]
