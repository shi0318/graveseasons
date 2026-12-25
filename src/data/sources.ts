export type SourceStatus = 'official' | 'platform' | 'official-media' | 'interview';

export interface SourceRef {
  label: string;
  url: string;
  publisher: string;
  status: SourceStatus;
  lastChecked: string;
  note: string;
}

export const LAST_CHECKED = '2026-08-14';

export const SOURCES = {
  steam: {
    label: 'Steam store page',
    url: 'https://store.steampowered.com/app/3255110/Grave_Seasons/',
    publisher: 'Valve / Steam',
    status: 'platform',
    lastChecked: '2026-11-09',
    note: 'App id 3255110, developer, publisher, the March 9, 2027 release date, price and demo status (none shown), features (Single-player, Steam Achievements, Family Sharing), screenshots, and Steam description.',
  },
  blumhouse: {
    label: 'Blumhouse official game page',
    url: 'https://blumhouse.com/games/grave-seasons',
    publisher: 'Blumhouse Games',
    status: 'official',
    lastChecked: LAST_CHECKED,
    note: 'Official Grave Seasons page: platform links, developer, summary, and image gallery. Its release wording reflected the Fall 2026 window when last checked; the current date comes from the Steam sources.',
  },
  playstation: {
    label: 'PlayStation Store concept page',
    url: 'https://store.playstation.com/en-us/concept/10014259',
    publisher: 'Sony Interactive Entertainment',
    status: 'platform',
    lastChecked: LAST_CHECKED,
    note: 'Official PlayStation store listing for Grave Seasons.',
  },
  xbox: {
    label: 'Microsoft Store page',
    url: 'https://www.microsoft.com/store/productid/9n36kgdxkm0s',
    publisher: 'Microsoft',
    status: 'platform',
    lastChecked: LAST_CHECKED,
    note: 'Official Microsoft Store product page linked from Blumhouse.',
  },
  blumhouseMedia: {
    label: 'Blumhouse official media gallery',
    url: 'https://blumhouse.com/games/grave-seasons',
    publisher: 'Blumhouse Games',
    status: 'official-media',
    lastChecked: LAST_CHECKED,
    note: 'Official screenshots and alt text, including Yuto, Hari, town at night, monster attack, and farm harvest images.',
  },
  physicalEdition: {
    label: 'Blumhouse Games: Grave Seasons physical edition and gameplay trailer',
    url: 'https://www.capsulecomputers.com.au/2026/12/blumhouse-games-shares-new-gameplay-of-horror-meets-farming-sim-grave-seasons-alongside-debut-of-physical-edition-now-available-for-pre-order',
    publisher: 'Blumhouse Games / Perfect Garbage (press release, December 3, 2026)',
    status: 'official',
    lastChecked: '2026-12-13',
    note: 'December 3, 2026 gameplay trailer and iam8bit physical edition; 750k Steam wishlists; Retail Edition and iam8bit Exclusive Edition at $34.99 shipping May 14, 2027; digital launch stays March 9, 2027 on PC, PlayStation, Xbox and Nintendo Switch.',
  },
  officialUpdatesIndex: {
    label: 'Grave Seasons news and updates index',
    url: 'https://graveseasons.org/updates',
    publisher: 'Perfect Garbage official posts (indexed)',
    status: 'official-media',
    lastChecked: '2026-12-13',
    note: 'December 10, 2026 official video end card lists Xbox Game Pass, Xbox Play Anywhere and Xbox Cloud; December 11 early Althea concept art with romance status unconfirmed; public demo remains cancelled with no new date.',
  },
  steamDevlog: {
    label: 'Official Steam devlogs (Perfect Garbage)',
    url: 'https://store.steampowered.com/news/app/3255110',
    publisher: 'Perfect Garbage / Blumhouse Games',
    status: 'official',
    lastChecked: '2026-11-09',
    note: 'First-party developer blogs and announcements on the Steam news hub for App 3255110, including SGF Trailer & Release Year! (2025-06-09), The Music of Grave Seasons (2025-09-10), Summer 2026! (2026-03-03), the release-date and platform announcement (2026-03-26), Release News + Dev Log Updates (2026-06-05), Day & Night Cycle (2026-06-17), the March 9, 2027 launch-date post (2026-09-30), and Devlog: The Mines! (2026-11-04) - covering release dates, platforms, the demo, the soundtrack, the 24-hour cycle, the map of Ashenridge, character customization, and the mines.',
  },
  developerInterview: {
    label: 'ComicBook.com interview with Emmett Nahil and Son M',
    url: 'https://comicbook.com/gaming/feature/grave-seasons-developer-interview',
    publisher: 'Perfect Garbage developers (interview)',
    status: 'interview',
    lastChecked: '2026-12-25',
    note: 'Developer statements on breaking and entering as a core roguish mechanic, the ex-con premise, avoiding a surprise law-enforcement system, multiple monsters, and balancing horror and farming audiences.',
  },
} satisfies Record<string, SourceRef>;

export const CORE_SOURCES = [
  SOURCES.steam,
  SOURCES.blumhouse,
  SOURCES.playstation,
  SOURCES.xbox,
] as const;
