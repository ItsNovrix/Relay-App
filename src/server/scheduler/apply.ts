import type { Context } from 'hono';
import { settings, scheduler } from "@devvit/web/server";
import { getNextMonthlyRunAt, getYearlyCron, getNextOneTimeRunAt } from "../utils/helpers.js";

export const handleApplySchedules = async (c: Context) => {
  const currentJobs = await scheduler.listJobs();
  await Promise.all(
    currentJobs
      .filter((job) => job.name === 'scheduled_post_job')
      .map((job) => scheduler.cancelJob(job.id))
  );

  for (const i of [1, 2, 3, 4, 5]) {
    const rawFreq = await settings.get(`postTemplate${i}Frequency`);
    const frequency = ((Array.isArray(rawFreq) ? rawFreq[0] : rawFreq) as string) || "disabled";

    if (frequency === "disabled") {
      console.log(`[Apply] Template ${i}: skipped (disabled)`);
      continue;
    }

    const rawDay = await settings.get(`postTemplate${i}Day`);
    const weeklyDay = ((Array.isArray(rawDay) ? rawDay[0] : rawDay) as string) || "1";
    const rawMonth = await settings.get(`postTemplate${i}Month`);
    const month = Number((Array.isArray(rawMonth) ? rawMonth[0] : rawMonth) || "1");
    const monthDay = (await settings.get(`postTemplate${i}MonthDay`) as number) ?? 1;
    const rawHour = Number(await settings.get(`postTemplate${i}Hour`)) || 0;
    const rawMinute = Number(await settings.get(`postTemplate${i}Minute`)) || 0;
    const hour = Math.min(23, Math.max(0, Math.floor(rawHour)));
    const minute = Math.min(59, Math.max(0, Math.floor(rawMinute)));

    if (frequency === "once") {
      const runAt = getNextOneTimeRunAt(weeklyDay, hour, minute);
      console.log(`[Apply] Template ${i}: runAt="${runAt.toISOString()}" (frequency=once, day=${weeklyDay})`);

      await scheduler.runJob({
        name: 'scheduled_post_job',
        runAt,
        data: { templateNumber: i },
      });
      continue;
    }

    if (frequency === "monthly") {
      const runAt = getNextMonthlyRunAt(monthDay, hour, minute);
      console.log(`[Apply] Template ${i}: runAt="${runAt.toISOString()}" (frequency=monthly, monthDay=${monthDay})`);

      await scheduler.runJob({
        name: 'scheduled_post_job',
        runAt,
        data: { templateNumber: i },
      });
      continue;
    }

    let cron = "";

    if (frequency === "daily") {
      cron = `${minute} ${hour} * * *`;
    } else if (frequency === "weekly") {
      cron = `${minute} ${hour} * * ${weeklyDay}`;
    } else if (frequency === "yearly") {
      cron = getYearlyCron(month, monthDay, hour, minute);
    }

    console.log(`[Apply] Template ${i}: cron="${cron}" (frequency=${frequency}, day=${weeklyDay}, month=${month}, monthDay=${monthDay})`);

    await scheduler.runJob({
      name: 'scheduled_post_job',
      cron,
      data: { templateNumber: i },
    });
  }

  return c.json({
    showToast: { text: "Scheduled posts updated successfully!", appearance: "success" }
  });
};