import type { Context } from 'hono';
import { reddit, settings } from "@devvit/web/server";
import {
  getVariableTimezone,
  applyDynamicVariables,
  parseCommentTemplates,
} from "../utils/helpers.js";

export const handleSubmitCommentTemplateForm = async (c: Context) => {
  const event = await c.req.json();
  const subreddit = await reddit.getCurrentSubreddit();
  const appAccount = await reddit.getAppUser();
  const currentUser = await reddit.getCurrentUser();

  const originalPostOrCommentId = (event.targetId || event.values?.targetId) as string | undefined;
  if (
    !originalPostOrCommentId ||
    (!originalPostOrCommentId.startsWith("t1_") && !originalPostOrCommentId.startsWith("t3_"))
  ) {
    return c.json({ showToast: { text: "Error: Could not identify target for comment." } });
  }

  const rawSelection = event.templateIndex ?? event.values?.templateIndex;
  const selectedValue = Array.isArray(rawSelection) ? rawSelection[0] : rawSelection;
  const templateIndex = Number(selectedValue);

  const rawTemplates = (await settings.get("commentTemplates")) as string | undefined;
  const templates = parseCommentTemplates(rawTemplates);
  const selectedTemplate =
    Number.isInteger(templateIndex) && templateIndex >= 0 && templateIndex < templates.length
      ? templates[templateIndex]
      : undefined;

  if (!selectedTemplate) {
    return c.json({
      showToast: { text: "Selected comment template could not be found. Please try again." },
    });
  }

  const timezone = await getVariableTimezone();
  const commentBody = applyDynamicVariables(selectedTemplate.body, subreddit, timezone);

  const distinguishComment = (event.mybDist ?? event.values?.mybDist) ?? true;
  const stickyComment = Boolean(event.iSticky ?? event.values?.iSticky);
  const lockComment = Boolean(event.iLock ?? event.values?.iLock);
  const isPost = originalPostOrCommentId.startsWith("t3_");

  const enableDefaultFlair = (await settings.get("enableDefaultFlair")) ?? true;
  if (enableDefaultFlair && appAccount) {
    await reddit.setUserFlair({
      subredditName: subreddit.name,
      username: appAccount.username,
      text: "Mod Team 🛡️",
      textColor: "light",
      backgroundColor: "#2200ff",
    });
  }

  const newComment = await reddit.submitComment({
    id: originalPostOrCommentId as `t1_${string}` | `t3_${string}`,
    text: commentBody,
  });

  if (stickyComment && isPost) {
    await newComment.distinguish(true);
  } else if (distinguishComment) {
    await newComment.distinguish();
  }

  if (lockComment) {
    await newComment.lock();
  }

  if (appAccount) {
    await reddit.addModNote({
      subreddit: subreddit.name,
      user: appAccount.username,
      label: "SOLID_CONTRIBUTOR",
      redditId: newComment.id,
      note: `${currentUser?.username} posted comment template "${selectedTemplate.title}".`,
    });
  }

  const setRelayAppPostFlair = (await settings.get("setFlairAfterCommenting")) as boolean;
  const relayAppFlairText = (await settings.get("relayAppCommentPostFlairText")) as string;

  if (setRelayAppPostFlair && relayAppFlairText) {
    await reddit.setPostFlair({
      subredditName: subreddit.name,
      postId: newComment.postId,
      text: relayAppFlairText,
    });
  }

  return c.json({ showToast: { text: "Comment template posted!", appearance: "success" } });
};
