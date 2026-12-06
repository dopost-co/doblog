/**
 * A plain explanation for AI provider errors that need someone to act, such as
 * an OpenAI account without credits; null when the raw message is clear enough.
 */
export function aiErrorHint(error: string | null | undefined): string | null {
  if (!error) return null;
  if (/no credits remaining|insufficient_quota|exceeded your current quota|billing/i.test(error)) {
    return "The OpenAI account has run out of credits, so nothing can be written until credits are added in OpenAI billing.";
  }
  if (/incorrect api key|invalid api key|401/i.test(error)) {
    return "The OpenAI API key was rejected. Check the key in Settings → Providers.";
  }
  return null;
}

/** Errors that will fail again on every retry until someone acts. */
export function needsAction(error: string | null | undefined) {
  return aiErrorHint(error) !== null;
}
