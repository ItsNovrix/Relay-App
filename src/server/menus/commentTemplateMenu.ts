import type { Context } from 'hono';
import { reddit, settings } from "@devvit/web/server";
import { parseCommentTemplates } from "../utils/helpers.js";

export const handleCommentTemplateMenu = async (c: Context) => {
  const event = await c.req.json();
  const subreddit = await reddit.getCurrentSubreddit();
  const appUser = await reddit.getCurrentUser();
  const perms = await appUser?.getModPermissionsForSubreddit(subreddit.name);

  if (!(perms?.includes("posts") || perms?.includes("all"))) {
    return c.json({ showToast: { text: "You don't have the necessary permissions." } });
  }

  const targetId = (event.targetId || event.post?.id || event.comment?.id) as string | undefined;
  if (!targetId) {
    return c.json({ showToast: { text: "Error: Could not identify target for comment." } });
  }

  const rawTemplates = (await settings.get("commentTemplates")) as string | undefined;
  const templates = parseCommentTemplates(rawTemplates);

  if (templates.length === 0) {
    return c.json({
      showToast: {
        text: "No comment templates configured yet. Add them in App Settings under Comment Templates.",
      },
    });
  }

  const isPost = targetId.startsWith("t3_");

  return c.json({
    showForm: {
      name: "submitCommentTemplateForm",
      data: { targetId },
      form: {
        title: "Use a comment template",
        acceptLabel: "Publish",
        cancelLabel: "Cancel",
        fields: [
          {
            name: "targetId",
            label: "Target ID",
            type: "string",
            defaultValue: targetId,
            disabled: true,
          },
          {
            name: "templateIndex",
            label: "Select a template",
            type: "select",
            required: true,
            options: templates.map((t, index) => ({
              label: t.title,
              value: String(index),
            })),
          },
          {
            name: "mybDist",
            label: "Distinguish?",
            type: "boolean",
            defaultValue: true,
            helpText: "All content created by the app is distinguished, so users clearly see they come from the mod team.",
            disabled: true,
          },
          ...(isPost
            ? [{ name: "iSticky", label: "Pin comment?", type: "boolean", defaultValue: false }]
            : []),
          {
            name: "iLock",
            label: "Lock comment?",
            type: "boolean",
            defaultValue: false,
          },
        ],
      },
    },
  });
};
