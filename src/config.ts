/**
 * Site-wide constants. Everything a non-developer might need to change lives here.
 *
 * SIGNUP_URL: the Airtable form that collects mailing-list signups.
 *   Until it is set, every "Join the mailing list" CTA routes to /join, and /join
 *   falls back to emailing the group address. Nothing ships broken either way.
 *   To switch it on: paste the form's share link below. That is the only edit needed.
 */
export const SIGNUP_URL: string | null = 'https://airtable.com/appTpg6JO93Aqr1xs/pagh3n1xdPrxEB8nk/form';

/**
 * EXEC_URL - the form for executive core applications.
 *   Same pattern as SIGNUP_URL: while it is null, the CTA falls back to email,
 *   so the button is never broken. Paste the form link to switch it on.
 */
export const EXEC_URL: string | null =
  'https://airtable.com/appTpg6JO93Aqr1xs/pagJpuw954bZSuywr/form';

/**
 * FELLOWSHIP_URL - the fellowship application form.
 *   nuaisafety.com/fellows redirects here, the same way /slack does, so the
 *   short link can go on flyers and stay the same if the form changes. With
 *   no form set, it goes to the Fellowships section of the home page.
 *   Set it to null while applications are closed: the Apply button goes,
 *   step 1 says applications are closed, and the banner cannot show.
 *   The January 2027 form, closed on 20 December 2026, was
 *   https://airtable.com/appTpg6JO93Aqr1xs/pagUYAXCfKq81aZik/form
 */
export const FELLOWSHIP_URL: string | null = null;

/**
 * FELLOWSHIP_BANNER - the strip across the top of every page saying that
 *   fellowship applications are open, linking to FELLOWSHIP_URL. Set it to
 *   false when applications close. There is room for one strip, so while an
 *   event is coming up the next-event strip takes its place, and this one
 *   comes back once the event is over.
 */
export const FELLOWSHIP_BANNER = false;
/** The banner's look: 'pale', the Fellowships section's pale teal, or 'ink', near-black. */
export const FELLOWSHIP_BANNER_LOOK: 'pale' | 'ink' = 'pale';

/**
 * LINKTREE_URL - the group's Linktree, every link in one place.
 *   nuaisafety.com/linktree redirects here, the same way /slack and /fellows
 *   do, so the short link can go in bios and on flyers and stay the same if
 *   the Linktree moves. With none set, it goes to the home page.
 */
export const LINKTREE_URL: string | null = 'https://linktr.ee/nuaisafety';

/**
 * LUMA_CALENDAR_ID - the Luma calendar shown in the Events section on the home page.
 *   It starts with "cal-". Find it in Luma under the calendar's Settings → Embed.
 *   Set it to null to hide the Events section entirely.
 */
export const LUMA_CALENDAR_ID: string | null = 'cal-ttsDYte35jjI4Od';

/** The calendar's public Luma page, where the "Subscribe on Luma" button goes. */
export const LUMA_CALENDAR_URL = 'https://luma.com/nuaisafety';

/**
 * SLACK_URL - the invite link for the group's Slack. Joining the Slack is how
 *   someone becomes a member. Same pattern as SIGNUP_URL: while it is null, the
 *   "Join our Slack" button falls back to emailing the group, so it is never
 *   broken. Paste the invite link to switch it on.
 *
 *   Printed flyers link to nuaisafety.com/slack, which shows the Honor Code and
 *   then links here, so a new invite link reaches every flyer already up. Set
 *   it to never expire.
 */
export const SLACK_URL: string | null =
  'https://join.slack.com/t/nuaisafety/shared_invite/zt-4bwdf0z1w-DnPKeS6kprWA~7e1_BPCQw';

/**
 * EMAIL - the group's address for general inquiries, shown in the footer and
 *   under the FAQ. Set it to null to take it down: the footer drops its line
 *   and every email fallback routes elsewhere, so nothing renders a dead mailto.
 */
export const EMAIL: string | null = 'aisafety@northeastern.edu';

/** A mailto for the group, or null when there is no address to publish. */
export const mailtoHref = (subject?: string): string | null =>
  EMAIL === null
    ? null
    : `mailto:${EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

export const SITE = {
  name: 'NU AI Safety',
  tagline: 'AI Safety at Northeastern',
  /**
   * "Khoury" appears here deliberately. Khoury's student club brand guidelines
   * require the name in the site's title or description, and this is the
   * description half of that. One constant feeds the meta description, the
   * Open Graph card and the Discord preview, so it only has to be said once.
   */
  description:
    'A student-led AI safety and interpretability club at Khoury College, ' +
    'Northeastern University. Fellowships, guest talks, and ' +
    'support for members’ own research. Open to every discipline, no prerequisites.',
};

/** Where a signup CTA should point right now. */
export const signupHref = SIGNUP_URL ?? '/join';
/** Where a "Join the Slack" link goes: /slack, which shows the Honor Code
    before the invite, or an email to the group while there is no invite. */
export const slackHref = SLACK_URL ? '/slack' : mailtoHref('Joining the Slack');
export const execHref = EXEC_URL ?? '/join';

/**
 * Social. Add Instagram here once the account exists; the footer renders only
 * what is present, so an empty entry never leaves a dead link.
 */
export const SOCIAL = [
  { href: 'https://www.linkedin.com/company/nu-ai-safety/', label: 'LinkedIn' },
];

/* Sections of the one long home page. The header highlights whichever one is
   on screen. On a phone these fold into a menu button. */
export const NAV = [
  // the sections of the home page first, then the pages of their own
  { href: '/#top', label: 'Home' },
  { href: '/events', label: 'Events' },
  { href: '/#fellowships', label: 'Fellowships' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/team', label: 'Team' },
  { href: '/resources', label: 'Resources' },
];

/** The one call to action in the header, set apart as a button. */
export const NAV_CTA = { href: '/#join', label: 'Join' };

/** The group's page in Khoury's clubs directory, linked in the footer. */
export const KHOURY_CLUB_URL = 'https://www.khoury.northeastern.edu/clubs_and_orgs/nu-ai-safety/';

/* -------------------------------------------------------------------------
   Research by members, shown on the home page as a list: title, authors, and
   an optional one or two line summary. The section stays hidden while this is
   empty. Add only published or posted work by members, with a real link.

   { title: '...', authors: 'A. Person, B. Person', url: 'https://...',
     venue: 'NeurIPS 2026', summary: 'One or two plain sentences.' }
   ------------------------------------------------------------------------- */
export type Paper = { title: string; authors: string; url: string; venue?: string; summary?: string };
export const RESEARCH: Paper[] = [];

/* -------------------------------------------------------------------------
   Events, rendered by /events.

   Add one entry per event. That is the whole job: the page, the RSVP button,
   the "Add to calendar" file and the subscribable feed at /events.ics are all
   built from this list. Order does not matter; the page sorts by date.

   An event stays under "Upcoming" until it ends, then moves to "Past". The site
   rebuilds itself every morning, so that happens without anyone editing it.

   date    'YYYY-MM-DD'.
   start   24-hour Boston time, e.g. '18:00'. Daylight saving is handled for you.
   end     Same format.
   place   As people should read it, e.g. 'Shillman Hall, Room 135'.
   address What a maps app should search for. Defaults to the place plus
           "Northeastern University, Boston, MA", so only set it off campus.
   summary One or two sentences.
   agenda  Optional. Each item is { time: '18:00', item: 'Talk' }.
   rsvp    The RSVP link, usually the event's Luma page. Without one the event
           shows no RSVP button.
   slides  Optional. A PDF of the slides, saved in public/events/ and written
           here as '/events/<file>.pdf'. Linked next to the event under "Past".
   ------------------------------------------------------------------------- */

export type GroupEvent = {
  title: string;
  date: string;
  start: string;
  end: string;
  place: string;
  address?: string;
  summary: string;
  agenda?: { time: string; item: string }[];
  rsvp?: string;
  slides?: string;
};

export const EVENTS: GroupEvent[] = [
  {
    title: 'Kickoff',
    date: '2026-11-02',
    start: '18:00',
    end: '19:30',
    place: 'Shillman Hall, Room 135',
    summary:
      'Our first event. We will cover our mission, what we plan to offer this year, ' +
      'and how to get involved. Food and drink provided.',
    agenda: [
      { time: '18:00', item: 'Information session' },
      { time: '18:30', item: 'Questions' },
      { time: '18:40', item: 'Social hour: meet the team and other attendees' },
    ],
    rsvp: 'https://luma.com/qqepuujt',
    slides: '/events/2026-11-02-kickoff-slides.pdf',
  },
  {
    title: 'Meet & Greet Open House',
    date: '2026-11-23',
    start: '18:00',
    end: '20:00',
    place: 'Shillman Hall, Room 135',
    summary:
      'A relaxed, drop-in open house: meet other students and the executive board, ask about ' +
      'the fellowship, and find people to start projects with. Open to all years and majors, ' +
      'and friends from neighboring universities are welcome.',
    rsvp: 'https://luma.com/9u33jhyh',
  },
];

/* -------------------------------------------------------------------------
   The exec board, rendered by /team.

   People appear on /team in the order listed. Anyone without a `title` is
   shown as a Board Member.

   Only `name` is required. Every other field renders only when it is filled
   in, so the page never shows an empty label or a half-finished card.

   linkedin  Their LinkedIn profile URL. Shown as an icon, and the source of
          their photo: `npm run photos` fetches the LinkedIn photo of anyone
          who has a `linkedin` and no photo yet, into `public/team/`.
   photo  Picked up automatically from `public/team/<first-last>.jpg` (the
          file `npm run photos` writes). Set it only to use some other file.
          Without a photo the tile falls back to an initials plate, which
          reserves exactly the same space, so adding one shifts nothing.
   level    'Undergraduate', 'Master’s' or 'PhD'.
   title    Overrides the default title, e.g. 'President'.
   website  A personal site, with https://. Shown as a globe icon, next to
            the email and LinkedIn icons.
   now      Past organizers only: where they went next, e.g. 'PhD at MIT'.
            Shown as "Now: ..." under the title. Leave it out until you know.
   ------------------------------------------------------------------------- */

export type Person = {
  name: string;
  title?: string;
  photo?: string;
  program?: string;
  level?: string;
  bio?: string;
  email?: string;
  linkedin?: string;
  website?: string;
  now?: string;
};

/** The file name a person's photo is saved under: "Max Eng" -> "max-eng". */
export const photoSlug = (name: string) =>
  name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** The default title, for anyone on the board without their own `title`. */
export const BOARD_TITLE = 'Board Member';

/** Intrinsic size of a headshot file, used for the img width/height so the
    tile reserves its space before the image loads and CLS stays at zero. */
export const PHOTO_PX = 960;

export const TEAM: Person[] = [
  {
    name: 'Elaine Ly',
    title: 'President',
    email: 'ly.el@northeastern.edu',
    linkedin: 'https://www.linkedin.com/in/thisiselaine/',
    website: 'https://thisiselaine.github.io',
  },
  {
    name: 'Soham Padia',
    title: 'President',
    email: 'padia.so@northeastern.edu',
    linkedin: 'https://www.linkedin.com/in/soham-padia/',
    website: 'https://soham-padia.github.io',
  },
  {
    name: 'Rohan Kathuria',
    email: 'kathuria.r@northeastern.edu',
    linkedin: 'https://www.linkedin.com/in/rohanekathuria/',
    website: 'https://rkathuria.com',
  },
  { name: 'Julia Rowniewski', linkedin: 'https://www.linkedin.com/in/julia-rowniewski-b54a8b240/' },
  {
    name: 'Ryan Baylon',
    email: 'baylon.r@northeastern.edu',
    linkedin: 'https://www.linkedin.com/in/ryan-f-baylon/',
    website: 'https://ryanbaylon.com',
  },
  { name: 'Max Eng', linkedin: 'https://www.linkedin.com/in/maxethaneng/' },
  {
    name: 'Asher Olgeirson',
    linkedin: 'https://www.linkedin.com/in/asher-olgeirson/',
    website: 'https://olgeirson.com',
  },
  {
    name: 'Nick Usich',
    linkedin: 'https://www.linkedin.com/in/nick-usich/',
    website: 'https://nickusich.me',
  },
  { name: 'Max Jovanovich', linkedin: 'https://www.linkedin.com/in/max-jovanovich-980786350/' },
];

/* The group's faculty advisor, shown on /team under the exec board. Same
   fields as the board; the section is hidden while this is empty. */
export const ADVISORS: Person[] = [
  {
    name: 'Chenyan Jia',
    title: 'Faculty Advisor',
    website: 'https://camd.northeastern.edu/people/chenyan-jia/',
  },
];

/** Title shown under each past organizer's name on /team. */
export const PAST_TITLE = 'Organizer Emeritus';

/* People who helped run the group and have stepped back, shown on /team in a
   "Past organizers" dropdown under everyone else, in the order listed. Same
   fields as the board, plus `now`: where they went next, once you know it.
   The dropdown is hidden while this is empty. */
export const PAST_ORGANIZERS: Person[] = [
  { name: 'Eric Shi', linkedin: 'https://www.linkedin.com/in/ericshi2/' },
  { name: 'Jacob Chen', linkedin: 'https://www.linkedin.com/in/jjacobchen/' },
];

/** Title shown under each fellow's name on /team. */
export const FELLOW_TITLE = 'Fellow';

/* Fellows shown on /team. The section is hidden while this is empty. Add one
   entry per fellow, e.g. { name: 'Jane Doe' }, once someone has completed a
   fellowship. */
export const FELLOWS: Person[] = [];
