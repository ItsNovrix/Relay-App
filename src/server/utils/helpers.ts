import { reddit, redis, settings } from "@devvit/web/server";

export async function getCommentAuthor(commentId: string): Promise<string> {
  const cachedAuthor = await redis.get(`author:${commentId}`);
  if (cachedAuthor) return cachedAuthor;
  try {
    const comment = await reddit.getCommentById(`t1_${commentId.replace(/^t1_/, '')}` as `t1_${string}`);
    return comment.authorName ?? "[deleted]";
  } catch {
    return "[deleted]";
  }
}

export async function isModerator(username: string): Promise<boolean> {
  const subreddit = await reddit.getCurrentSubreddit();
  const subredditName = subreddit.name;
  if (username === `${subredditName}-ModTeam` || username === "AutoModerator") return true;
  try {
    const moderators = await reddit.getModerators({ subredditName, username }).all();
    return moderators.length > 0;
  } catch {
    return false;
  }
}

export function getNextMonthlyRunAt(
  monthDay: number,
  hour: number,
  minute: number,
  now: Date = new Date(),
  forceNextMonth: boolean = false
): Date {
  const safeMonthDay = Math.min(31, Math.max(1, Math.floor(monthDay || 1)));
  const safeHour = Math.min(23, Math.max(0, Math.floor(hour || 0)));
  const safeMinute = Math.min(59, Math.max(0, Math.floor(minute || 0)));

  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();

  const buildForMonth = (targetMonth: number): Date => {
    const daysInMonth = new Date(Date.UTC(year, targetMonth + 1, 0)).getUTCDate();
    const day = Math.min(safeMonthDay, daysInMonth);
    return new Date(Date.UTC(year, targetMonth, day, safeHour, safeMinute, 0, 0));
  };

  if (forceNextMonth) {
    return buildForMonth(month + 1);
  }

  const candidate = buildForMonth(month);
  if (candidate.getTime() <= now.getTime()) {
    return buildForMonth(month + 1);
  }

  return candidate;
}

export function getYearlyCron(month: number, monthDay: number, hour: number, minute: number): string {
  if (month < 1) month = 1;
  if (month > 12) month = 12;
  if (monthDay < 1) monthDay = 1;
  if (monthDay > 31) monthDay = 31;

  const daysInMonth = new Date(Date.UTC(2025, month, 0)).getUTCDate();
  const day = Math.min(monthDay, daysInMonth);

  return `${minute} ${hour} ${day} ${month} *`;
}

export function getNextOneTimeRunAt(
  weeklyDay: string | number,
  hour: number,
  minute: number,
  now: Date = new Date()
): Date {
  const parsedDay = Number(weeklyDay);
  const targetDay = Number.isNaN(parsedDay) ? 1 : ((parsedDay % 7) + 7) % 7;

  const candidate = new Date(
    Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate(),
      hour,
      minute,
      0,
      0
    )
  );

  const daysUntil = (targetDay - now.getUTCDay() + 7) % 7;
  candidate.setUTCDate(candidate.getUTCDate() + daysUntil);

  if (candidate.getTime() <= now.getTime()) {
    candidate.setUTCDate(candidate.getUTCDate() + 7);
  }

  return candidate;
}

export async function getVariableTimezone(): Promise<string> {
  const raw = await settings.get("variableTimezone");
  const tz = (Array.isArray(raw) ? raw[0] : raw) as string;
  return tz || "UTC";
}

export function applyDynamicVariables(
  text: string | undefined,
  subreddit: { name: string; numberOfSubscribers?: number },
  timezone: string = "UTC"
): string {
  if (!text) return "";

  const now = new Date();
  let safeTz = timezone || "UTC";
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: safeTz }).format(now);
  } catch {
    safeTz = "UTC";
  }

  const fmt = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-US", { timeZone: safeTz, ...options }).format(now);

  const tzShort =
    new Intl.DateTimeFormat("en-US", { timeZone: safeTz, timeZoneName: "short" })
      .formatToParts(now)
      .find((part) => part.type === "timeZoneName")?.value ?? safeTz;

  const variables: Record<string, string> = {
    subreddit: subreddit.name,
    subscribers:
      typeof subreddit.numberOfSubscribers === "number"
        ? subreddit.numberOfSubscribers.toLocaleString("en-US")
        : "0",
    date: fmt({ month: "long", day: "numeric", year: "numeric" }),
    shortdate: fmt({ month: "2-digit", day: "2-digit", year: "numeric" }),
    weekday: fmt({ weekday: "long" }),
    month: fmt({ month: "long" }),
    day: fmt({ day: "numeric" }),
    year: fmt({ year: "numeric" }),
    time: fmt({ hour: "numeric", minute: "2-digit", hour12: true }),
    time24: fmt({ hour: "2-digit", minute: "2-digit", hourCycle: "h23" }),
    timezone: tzShort,
  };

  return text.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, key) => {
    const replacement = variables[key.toLowerCase()];
    return replacement !== undefined ? replacement : match;
  });
}

export async function getPostFlairOptions(
  subredditName?: string
): Promise<{ label: string; value: string }[]> {
  try {
    const targetSub = subredditName || (await reddit.getCurrentSubreddit()).name;
    const templates = await reddit.getPostFlairTemplates(targetSub);
    if (!templates || templates.length === 0) return [];

    return [
      { label: "None", value: "none" },
      ...templates.map((t) => {
        const baseLabel = t.text?.trim() || "(Untitled Flair)";
        return {
          label: t.modOnly ? `${baseLabel} (Mod Only)` : baseLabel,
          value: t.id,
        };
      }),
    ];
  } catch (err) {
    console.warn("[Flair Helper] Could not fetch post flair templates:", err);
    return [];
  }
}

export function extractFlairId(raw: unknown): string {
  const val = ((Array.isArray(raw) ? raw[0] : raw) as string || "").trim();
  return val === "none" ? "" : val;
}

export interface CommentTemplate {
  title: string;
  body: string;
}

export function parseCommentTemplates(raw: string | undefined): CommentTemplate[] {
  if (!raw || !raw.trim()) return [];

  const normalized = raw.replace(/\r\n?/g, "\n");
  const blocks = normalized.split(/^[ \t]*-{4,}[ \t]*$/m);
  const templates: CommentTemplate[] = [];

  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;

    const lines = trimmed.split("\n");
    const firstLine = lines[0]?.replace(/\u00A0/g, " ").trim() ?? "";
    const titleMatch = firstLine.match(/^##\s*title\s*:\s*(.+)$/i);
    if (!titleMatch) continue;

    const title = titleMatch[1]?.trim() ?? "";
    const body = lines.slice(1).join("\n").trim();

    if (title && body) {
      templates.push({ title, body });
    }
  }

  return templates;
}
