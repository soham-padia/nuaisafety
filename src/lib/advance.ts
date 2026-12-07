/**
 * AI safety deadlines from advance.to, for /resources. Runs at build time; the
 * site rebuilds every morning (deploy.yml), so the list is at most a day old.
 *
 * advance.to's embed feed has no topic filter, so this joins two of its public
 * files: the AI safety topic page, whose structured data (JSON-LD ItemList)
 * says which opportunities count as safety, and the all-deadlines calendar,
 * which has each one's name, organiser and closing date.
 *
 * If either fetch fails the list is empty and the page shows only its link to
 * advance.to. A build never fails because of this.
 */

const TOPIC = 'https://advance.to/topics/ai-safety/';
const CALENDAR = 'https://advance.to/calendar/all.ics';

export type Deadline = {
  name: string;
  org: string;
  /** closing date, YYYY-MM-DD */
  deadline: string;
  url: string;
};

/** The opportunity URLs on the AI safety topic page. */
function safetyUrls(html: string): Set<string> {
  const urls = new Set<string>();
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      for (const node of data['@graph'] ?? [data]) {
        if (node['@type'] !== 'ItemList') continue;
        for (const item of node.itemListElement ?? []) if (item.url) urls.add(item.url);
      }
    } catch {
      // one bad block should not hide the others
    }
  }
  return urls;
}

/** iCalendar text value: undo its escaping. */
const unescape = (s: string) => s.replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1');

/** Every open deadline in the calendar. */
function calendar(ics: string): Deadline[] {
  // lines that start with a space continue the line before
  const text = ics.replace(/\r\n/g, '\n').replace(/\n[ \t]/g, '');
  const out: Deadline[] = [];
  for (const [, ev] of text.matchAll(/BEGIN:VEVENT\n([\s\S]*?)END:VEVENT/g)) {
    const field = (k: string) => ev.match(new RegExp(`^${k}[^:\\n]*:(.*)$`, 'm'))?.[1];
    const summary = unescape(field('SUMMARY') ?? '');
    const date = field('DTSTART')?.match(/^(\d{4})(\d{2})(\d{2})/);
    const url = field('URL');
    // "Closed: ..." events are past deadlines
    if (!summary.startsWith('Deadline: ') || !date || !url?.startsWith('https://')) continue;
    const name = summary.slice('Deadline: '.length);
    // the description's first line is "Name (Organiser)"
    const first = unescape(field('DESCRIPTION') ?? '').split('\n')[0];
    const org = first.startsWith(name) ? first.slice(name.length).trim().replace(/^\((.*)\)$/, '$1') : '';
    out.push({ name, org, deadline: `${date[1]}-${date[2]}-${date[3]}`, url });
  }
  return out;
}

export async function safetyDeadlines(limit = 8): Promise<Deadline[]> {
  try {
    const [topic, ics] = await Promise.all(
      [TOPIC, CALENDAR].map(async (u) => {
        const r = await fetch(u, { signal: AbortSignal.timeout(15_000) });
        if (!r.ok) throw new Error(`${u}: ${r.status}`);
        return r.text();
      }),
    );
    const safety = safetyUrls(topic);
    // today in Boston, as YYYY-MM-DD
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
    return calendar(ics)
      .filter((d) => safety.has(d.url) && d.deadline >= today)
      .sort((a, b) => a.deadline.localeCompare(b.deadline))
      .slice(0, limit);
  } catch (err) {
    console.warn(`[advance.to] no deadlines this build: ${err}`);
    return [];
  }
}
