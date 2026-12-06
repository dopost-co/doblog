import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { aiErrorHint } from "@/lib/autopilot/ai-errors";

type Item = { status: string; title: string | null; primaryKeyword: string; lastError: string | null; scheduledFor: Date | null };

/**
 * Scheduled articles that could not be written, shown above every tab: a
 * failure listed only on its idea in the Ideas tab went unnoticed for days.
 */
export function WritingFailures({ items, ideasHref }: { items: Item[]; ideasHref: string }) {
  const failed = items
    .filter((item) => item.status === "failed")
    .sort((a, b) => (b.scheduledFor?.getTime() ?? 0) - (a.scheduledFor?.getTime() ?? 0));
  if (!failed.length) return null;
  const latest = failed[0];
  const hint = aiErrorHint(latest.lastError);
  return (
    <div className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/5 px-3 py-2 text-sm text-red-700 dark:text-red-300">
      <AlertTriangle className="mt-0.5 size-4 shrink-0" />
      <div className="space-y-1">
        <p className="font-medium">
          {failed.length === 1 ? "1 scheduled article could not be written" : `${failed.length} scheduled articles could not be written`}
          {latest.scheduledFor && <> · latest {latest.scheduledFor.toLocaleDateString("en", { day: "numeric", month: "short" })}</>}
        </p>
        <p>{hint ?? latest.lastError ?? "Unknown error"}</p>
        <p><Link href={ideasHref} className="underline underline-offset-4">Review and retry them in Ideas</Link></p>
      </div>
    </div>
  );
}
