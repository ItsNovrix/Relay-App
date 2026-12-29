# Relay App

Do you moderate a subreddit where the team regularly needs to publish official announcements, rule updates, AMAs, or monthly stickies, but you don’t want to rely on a shared mod account or endless copy-paste?

**Relay App** is a tool that lets moderators publish official moderator posts/comments in a fast and consistent manner while keeping their individual moderator accounts private!

---

## ✅ What Relay App can do

- **Publish Official Mod Posts** (text only) — With one-click **Sticky** and **Lock** options.
- **Publish Official Mod Comments** (text only) — With one-click **Sticky** and **Lock** options.
- **Native Link Posting** — Seamlessly publish native link posts with optional body text.
- **Native Media Posting** — Seamlessly publish native media posts with optional body text.
- **Post Templates** — Create up to **5 reusable post templates** that can quickly be deployed as needed.
- **Post Scheduling** — Automate up to **5 posts** (text, link, or media) with custom times on a one-time, daily, weekly, monthly, or yearly schedule.
- **Dynamic Variables** — Automatically populate dates, times, timezone labels, subreddit name, and subscriber counts in manual posts/comments and scheduled posts.
- **Automatic Distinguishing** — Clearly identify posts and comments as mod team communications.
- **Automatic Internal Mod Note** — Shows user who posted/commented via Relay App and links directly to the post/comment.
- **Audit Trail** — All actions performed using Relay App are logged in the mod log for transparency and a clear audit trail.
- **Modmail Notifications (default OFF)** — Modmail notifications for submitting/editing posts/comments.
- **Reply notifications (default OFF)** — Modmail notifications for replies to posts/comments made by Relay App or other specified mod apps.
- **Discord Notifications (optional)** — Receive notifications in a Discord server on submit **and** on edit of a mod post via webhook URL.
- **Post Flair Selection (optional)** — Choose from your subreddit's post flairs when submitting/editing a mod post, or pre-assign a post flair ID to post templates.
- **Auto-Flair (optional)** — Apply a chosen post flair after submitting a post, or automatically change post flair after replying to a post.
- **Permanent Delete** — Posts/comments created via Relay App can be permantently deleted (not just marked as "removed").

---

## 🛠️ Getting Started

Relay App is quick and easy to set up in your subreddit! Follow these steps to get it running:

### Install & Configure

1. **Install Relay App**
	- Go to the [Relay App](https://developers.reddit.com/apps/relay-app) developer page and click **Add to community**.
	- Select the subreddit where you want install Relay App.
2. **Grant Permissions**
	- Approve the requested permissions when prompted.
3. **Configure your settings**
	- In the settings panel, configure the settings for modmail notifications, Discord notifications, post flairs, and templates. See the sections below for more details on configuration.
4. (Optional) In Relay App settings, add a **Discord webhook** if you want Discord alerts.
5. (Optional) Configure **Auto-flair**:
   - _Enable auto-flair after posting_ → pick label (e.g., _Mod Post_).
   - _Enable auto-flair after commenting_ → pick label (e.g., _Mods Replied_).

### Publish a mod post

1. Using the main subreddit menu (on desktop and mobile), open **Relay App → New Post**.
2. Start from scratch **or** click **Use template** (see Templates below).
3. Optionally select a **Post Flair** from your subreddit's live flair list.
4. Toggle **Sticky** / **Lock** as needed.
5. **Publish.**
   - An **internal mod note** is added automatically (actor + direct link).
   - A **modmail** message is sent **by default** (on submit and on later edits).

### Publish a mod link post

1. Using the main subreddit menu (on desktop and mobile), open **Relay App → Submit mod link post**.
2. Enter the post title.
3. Add the link URL you want to share.
4. Add optional body text
5. Optionally select a **Post Flair** from your subreddit's live flair list.
6. Toggle **Sticky** / **Lock** as needed.
7. **Publish.**
   - An **internal mod note** is added automatically (actor + direct link).
   - A **modmail** message is sent **by default** (on submit and on later edits).

### Publish a mod media post

1. Using the main subreddit menu (on desktop and mobile), open **Relay App → Submit mod media post**.
2. Enter the post title.
3. Add a direct image link (e.g., ending in .jpg or .png) or video link (YouTube, Vimeo).
4. Add optional body text
5. Optionally select a **Post Flair** from your subreddit's live flair list.
6. Toggle **Sticky** / **Lock** as needed.
7. **Publish.**
   - An **internal mod note** is added automatically (actor + direct link).
   - A **modmail** message is sent **by default** (on submit and on later edits).

### Publish a mod comment

1. Using the mod actions menu (on desktop) or the post menu (on mobile), open **Relay App → New Comment**.
2. Write the comment, toggle **Sticky** / **Lock** as needed, then **Publish**.
3. If "auto-flair after commenting" is enabled, the post flair updates automatically.

### Respond with a mod comment

1. 1. Using the mod actions menu (on desktop) or the comment menu (on mobile) for the comment you wish to reply to, open **Relay App → New Comment**.
2. Write the comment, toggle **Sticky** / **Lock** as needed, then **Publish**.
3. If "auto-flair after commenting" is enabled, the post flair updates automatically.

### Delete content created by the app

- Use **Relay App → Delete** to **permanently delete** the app’s post/comment.

  > This is irreversible, so use it carefully!

---

## 🎨 Post Templates

- Add/edit post templates in app settings:
  `https://developers.reddit.com/r/YOUR_SUBREDDIT/apps/relay-app`
- You can store **up to 5** templates per subreddit, supporting **Text**, **Link**, and **Media (Image/Video)** post types.
- In the Relay App menu choose **Use template** to prefill **Post Type**, **Title**, **Link/Media URL**, **Body**, and **Post Flair**. This can be edited before publishing.
- Works with **any language/locale** (great for AMA announcements, rules changes, monthly stickies, etc.).
- Optional post template features include:
  - Choose between **Text**, **Link**, or **Media** post types per template (with optional body text on link and media posts).
  - Add a **Post Flair ID** in template settings to pre-select that flair when posting manually or apply it automatically on scheduled posts.
  - Schedule post templates to be submitted ahead of time (once).
  - Schedule post templates to repeat at **daily**, **weekly**, or **monthly** intervals.
  - Automatically sticky and/or lock posts upon posting.
  - Automatically unsticky and/or lock previous stickied post templates.

---

## Comment Templates

Comment Templates let moderators save reusable, pre-formatted Markdown replies (such as FAQ answers, resource links, or standard mod notices) and submit them quickly from a single searchable dropdown on any post or comment.

### Setup

1. Open the **App Settings** for Relay App in your subreddit.
  - `https://developers.reddit.com/r/YOUR_SUBREDDIT/apps/relay-app`
2. Scroll to the **Comment Templates** section, expand it, and locate the **Comment Templates Configuration** text box.
3. Add your templates using the following format:
   - Start each template with `##title: Template Name` on its own line.
   - Write your Markdown reply directly underneath.
   - Separate multiple templates with `----` (**four** dashes) on its own line. Standard three-dash `---` Markdown horizontal rules remain safe to use inside your comment bodies.

**Example Configuration:**

```markdown
##title: Welcome & Resources
Welcome to r/{subreddit}! Before posting, please check out our community wiki and FAQ.

---

*If you have any questions, feel free to send us a Modmail.*
----
##title: Megathread Redirect
Thanks for your post! To keep the feed organized, please share this in our pinned megathread instead.
----
##title: Rule Reminder
Please remember to keep discussions civil and follow our community rules. Updated as of {date}.
```

### Usage

1. Open the moderator menu (`...` or shield icon) on any **post** or **comment** and select **`[Relay App] - Comment template`**.
2. Search for and pick your template from the dropdown menu.
3. Choose any optional actions:
   * **Pin comment?**: Available automatically when replying to a post (hidden on comment replies, since Reddit only allows pinning top-level comments).
   * **Lock comment?**: Locks the published comment to prevent replies.
4. Click **Publish**.

### Notes & Compatibility

* **Permissions:** Requires `posts` or `all` moderator permissions.
* **Dynamic Variables:** Supports all Relay App variables (`{subreddit}`, `{subscribers}`, `{date}`, `{shortdate}`, `{weekday}`, `{month}`, `{day}`, `{year}`, `{time}`, `{time24}`, `{timezone}`), formatted using your configured **Dynamic Variable Timezone**.
* **Consistent Mod Behavior:** Comments are automatically distinguished, respect your default `Mod Team 🛡️` user flair toggle and **Auto-Flair Comments** setting, log a Mod Note with the template name and moderator username, and trigger your configured Reply Notifications.

---

## 📅 Post Scheduling

Relay App features a custom-built scheduling system designed with mod teams in mind to overcome the limitations of Reddit's native post scheduler. Working alongside the post template system, it lets you automate **up to 5** distinct post templates (supporting **Text**, **Link**, and **Media** posts with optional **Post Flair IDs**). Scheduled posts can be stickied, locked, or both, and previously stickied posts can be automatically unstickied, locked, or both.

Because Relay App bypasses Reddit's native 2-sticky scheduling cap, you can automate **up to 5 stickied posts** at once. Templates are intentionally capped at 5 slots to leave one of Reddit's 6 Community Highlights slots permanently open, ensuring your mod team always has room to manually sticky an emergency announcement, breaking news thread, or a Devvit app interface without Relay App overwriting it.

### Using the Scheduling System

The scheduling system works in conjunction with the **Post Template system** to automate subreddit posts. All scheduled post times use **24-hour UTC**. Follow these steps to use the scheduling system:

1. **Create Post Templates** – Set up your post templates in the app settings (select Text, Link, or Media post type and optionally add a Post Flair ID).

2. **Choose Schedule Frequency** – Use the **Schedule Frequency** dropdown to pick how often the template should post:
   - **Disabled (Manual Template Only)** – Default; template is only available manually via **Use template**.
   - **One-Time (Next Scheduled Time)** – Posts once at the next matching day and time, then stops.
   - **Daily** – Posts every day at the set UTC hour and minute.
   - **Weekly** – Posts every week on the selected day of the week and UTC time.
   - **Monthly** – Posts every month on the selected day of the month and UTC time.
   - **Yearly** – Posts once per year on the selected month, day of the month, and UTC time.

3. **Set Your Schedule Fields** – Fill in only the timing fields used by your chosen frequency (all other date fields are ignored automatically):

| Schedule Frequency | Hour & Minute (UTC) | Day of the Week | Day of Month (1–31) | Month |
| :--- | :---: | :---: | :---: | :---: |
| **Daily** | Required | Ignored | Ignored | Ignored |
| **Weekly** | Required | Required | Ignored | Ignored |
| **One-Time** | Required | Required | Ignored | Ignored |
| **Monthly** | Required | Ignored | Required | Ignored |
| **Yearly** | Required | Ignored | Required | Required |

> **Short-Month & Leap-Year Note:** For **Monthly** schedules, if a month has fewer days than your chosen Day of Month (e.g., Day `31` in February or April), the post publishes on the last day of that month. For **Yearly** schedules set to February `29`–`31`, the date automatically clamps to **February 28** so the post fires every year instead of only on leap years.

4. **Select Scheduled Post Actions (Optional)** – Use the **Scheduled Post Actions** multi-select dropdown to choose any combination of:
   - **Auto-Sticky New Post**
   - **Auto-Lock New Post**
   - **Auto-Unsticky Previous Post**
   - **Auto-Lock Previous Post**

   > **Note:** If nothing is selected here, posts previously stickied by Relay App will remain in the highlights bar and unlocked as new ones come in.

5. **Save Settings** – Save your changes before leaving the Relay App settings page.

6. **Activate Scheduled Posts** – In the Subreddit Moderator Context Menu, select **Apply Scheduled Posts** to apply all enabled schedules.

---

## 🧩 Dynamic Variables

You can use dynamic variables in post **titles** and **bodies** for both manual posts/comments, post templates, and scheduled post templates. Variables are case-insensitive and are replaced automatically at the moment a post/comment is published.

| Variable | Description | Example Output (`America/New_York`) |
| :--- | :--- | :--- |
| `{subreddit}` | Current subreddit name (without `r/`) | `NovrixApps` |
| `{subscribers}` | Current formatted subscriber count | `12,450` |
| `{date}` | Full formatted date | `November 30, 2026` |
| `{shortdate}` | Numeric date (`MM/DD/YYYY`) | `11/30/2026` |
| `{weekday}` | Full day of the week | `Monday` |
| `{month}` | Full month name | `November` |
| `{day}` | Day of the month | `30` |
| `{year}` | 4-digit year | `2026` |
| `{time}` | 12-hour time | `2:21 PM` |
| `{time24}` | 24-hour time | `14:21` |
| `{timezone}` | Short timezone label (auto-adjusts for DST) | `EST` |

**Combining time variables:** Pair `{time}` or `{time24}` with `{timezone}` to format timestamps however your community prefers. For example, `{time} {timezone}` outputs `2:21 PM EST`, and `{time24} {timezone}` outputs `14:21 EST`.

> **Timezone Setting:** Configure **Dynamic Variable Timezone** at the top of Relay App's settings to control which timezone is used for date and time variables (defaults to **UTC**). This setting only formats variable text—scheduled post trigger times still use UTC.

---

## 🔁 Clone Post (quick reuse)

Need to refresh a monthly sticky or re-run an AMA post? Use **Clone** to copy any existing post into a new draft and update only what changed.

**How it works**

1. Open **Relay App → Posts** (or the post’s context in the app) and click **Clone** on the post you want to reuse.
2. That's it. App has created a new post with the same title, body, and options (sticky, distinguish, etc.). The internal **mod note** and **modmail** include a link back to the original post and a short change summary.

---

## 🔔 Notifications & Logs

- **Modmail notifications (default OFF):** sent on **submit** and on **edit** for mod posts. Keeps a durable copy for the team.
  – Useful for long announcements: if someone accidentally removes/overwrites content, you’ll still have the copy in modmail.
- **Reply notifications (default OFF):** sent when a user replies to a Relay App post or comment. Useful to keep up with responses to Relay App posts/comments.
  - Optional toggle to ignore replies from mod accounts.
  - Optional functionality to notify for additional specified users (e.g., AutoModerator and -ModTeam accounts).
- **Discord (optional):** posts to your configured webhook (subject to Discord limits).
  - **Note:** Very long posts can hit Discord payload limits and may fail to deliver!
- **Internal mod notes:** created automatically after publishing, with the actor and direct link.

---

## 🔒 Mods Only

- Manage Relay App options in **Devvit Settings** (templates, auto-flair, Discord webhook, defaults).
- All content remains subject to your subreddit’s rules and Reddit policies.

---

## Fetch Domains

Relay App requests outbound HTTP fetch access to the following domain:

* **`discord.com`**
  * **Purpose:** Sends optional webhook notifications to a moderator-configured Discord channel whenever a post is published or edited through Relay App.
  * **Opt-In:** Disabled by default. Requests are only made if a subreddit moderator enables **Send Relay App Notifications to Discord?** in App Settings and provides a valid `https://discord.com/api/webhooks/` URL.
  * **Data Transmitted:** Public mod-post details (post title, permalink, and body), the Reddit username of the moderator who published or edited the post, and an optional Discord role ID to ping. No regular subscriber data or private user information is sent.

---

## 📚 Resources

- [Terms & Conditions](https://www.reddit.com/r/NovrixApps/wiki/relay-app/terms-and-conditions)
- [Privacy Policy](https://www.reddit.com/r/NovrixApps/wiki/relay-app/privacy-policy/)

---

## 🧾 Source & License

The source code for Relay App is available on [GitHub](https://github.com/ItsNovrix/Relay-App).

This project is licensed under the [BSD-3-Clause License](https://opensource.org/licenses/BSD-3-Clause).
This app was developed in compliance with [Reddit's Developer Terms](https://www.redditinc.com/policies/developer-terms) and adheres to the guidelines for the Devvit platform.

---

## 🆘 Feedback & Support

If you have any feedback/suggestions or need support, visit [r/NovrixApps](https://www.reddit.com/r/NovrixApps).

---

## 📋 App Development

Track upcoming features, planned updates, and known issues for all my Devvit apps on the [Novrix Labs Trello Board](https://trello.com/b/1TdocvRg/novrix-labs).

---

## 🚀 Changelog

**Latest Version:** v1.3.0

* **Comment Templates:** Added new comment templates feature with searchable dropdown for quick, reusable mod replies.
* **Comment Templates Configuration:** Added a **Comment Templates** section to Relay App's app settings page to support new comment templates feature.
* **Discord Webhook Permissions:** Declared `discord.com` in `devvit.json` and documented it in the README so Discord notifications execute reliably.
* **Devvit Version Update:** Updated app to latest Devvit version (0.15.9).

For the full changelog, please visit the Relay App [GitHub](https://github.com/ItsNovrix/Relay-App).

---

Thanks for using **Relay App**!
