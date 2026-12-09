import type { Context } from 'hono';
import { reddit, redis, settings, scheduler } from "@devvit/web/server";
import { getNextMonthlyRunAt, getVariableTimezone, applyDynamicVariables } from "../utils/helpers.js";

export const handleScheduledPostJob = async (c: Context) => {
  const event = await c.req.json();
  const { templateNumber } = event.data || {};
  console.log(`[Scheduler] Woke up for Template ${templateNumber}`);
  
  if (!templateNumber) return c.json({ success: true });

  const subreddit = await reddit.getCurrentSubreddit();
  const appAccount = await reddit.getAppUser();
    
  const timezone = await getVariableTimezone();
  const title = applyDynamicVariables((await settings.get(`postTemplate${templateNumber}title`)) as string, subreddit, timezone);
  const body = applyDynamicVariables((await settings.get(`postTemplate${templateNumber}body`)) as string, subreddit, timezone);
  const rawType = await settings.get(`postTemplate${templateNumber}Type`);
  const postType = ((Array.isArray(rawType) ? rawType[0] : rawType) as string) || "text";
  const targetUrl = ((await settings.get(`postTemplate${templateNumber}Url`) as string) || "").trim();
  const flairId = ((await settings.get(`postTemplate${templateNumber}FlairId`) as string) || "").trim();

  const rawActions = await settings.get(`postTemplate${templateNumber}Actions`);
  const actions = Array.isArray(rawActions) ? (rawActions as string[]) : [];
  const sticky = actions.includes("sticky");
  const lock = actions.includes("lock");
  const autoUnsticky = actions.includes("autoUnsticky");
  const autoLock = actions.includes("autoLock");

  if (!title) return c.json({ success: true });

  if ((postType === "link" || postType === "media") && !targetUrl) {
    console.warn(`Scheduled Template ${templateNumber} skipped: Missing URL for ${postType} post.`);
    return c.json({ success: true });
  }

  const redisKey = `last_post_id_template_${templateNumber}`;
  const lastPostId = await redis.get(redisKey);

  if (lastPostId && (autoUnsticky || autoLock)) {
    try {
      const oldPost = await reddit.getPostById(`t3_${lastPostId.replace(/^t3_/, '')}` as `t3_${string}`);
      if (autoUnsticky) await oldPost.unsticky();
      if (autoLock) await oldPost.lock();
      console.log(`Cleaned up previous post ${lastPostId} for Template ${templateNumber}`);
    } catch (e) {
      console.log(`Cleanup skipped: Previous post ${lastPostId} not found or already handled.`);
    }
  }

  const enableDefaultFlair = (await settings.get("enableDefaultFlair")) ?? true;

  if (enableDefaultFlair) {
    await reddit.setUserFlair({
      subredditName: subreddit.name,
      username: appAccount!.username, 
      text: "Mod Team 🛡️",
      textColor: "light",
      backgroundColor: "#2200ff",
    });
  }

  let post;

  console.log(`[Scheduler] Attempting Template ${templateNumber}. Type: ${postType}, URL: ${targetUrl}`);

  try {
    if (postType === "link" || postType === "media") {
      post = await reddit.submitPost({
        subredditName: subreddit.name,
        title: title,
        url: targetUrl,
      });

      if (body) {
        try {
          await post.edit({ text: body });
        } catch (e) {
          const fallbackComment = await post.addComment({ text: body });
          await fallbackComment.distinguish();
          if (postType === "media") {
            try { await (fallbackComment as any).sticky(); } catch (err) {}
          }
        }
      }
    } else {
      post = await reddit.submitPost({
        subredditName: subreddit.name,
        title: title,
        text: body,
      });
    }
  } catch (error) {
    console.error(`[Scheduler] CRASH on Template ${templateNumber}. API rejected the ${postType} submission:`, error);
    return c.json({ success: false, error: String(error) });
  }

  await redis.set(redisKey, post.id);

  await post.distinguish();
  if (sticky) await post.sticky();
  if (lock) await post.lock();

  if (flairId) {
    try {
      await reddit.setPostFlair({
        subredditName: subreddit.name,
        postId: post.id,
        flairTemplateId: flairId,
      });
    } catch (err) {
      console.warn(`[Scheduler] Could not apply post flair "${flairId}" to Template ${templateNumber}:`, err);
    }
  }

  console.log(`Scheduled Template ${templateNumber} posted successfully!`);

  const rawFreq = await settings.get(`postTemplate${templateNumber}Frequency`);
  const frequency = ((Array.isArray(rawFreq) ? rawFreq[0] : rawFreq) as string) || "disabled";
  const monthDay = (await settings.get(`postTemplate${templateNumber}MonthDay`) as number) ?? 1;
  const hour = (await settings.get(`postTemplate${templateNumber}Hour`) as number) ?? 0;
  const minute = (await settings.get(`postTemplate${templateNumber}Minute`) as number) ?? 0;

  if (frequency === "monthly") {
    const nextRunAt = getNextMonthlyRunAt(monthDay, hour, minute, new Date(), true);

    await scheduler.runJob({
      name: 'scheduled_post_job',
      runAt: nextRunAt,
      data: { templateNumber },
    });

    console.log(`Monthly Template ${templateNumber} rescheduled for ${nextRunAt.toISOString()}.`);
  }

  return c.json({ success: true });
};