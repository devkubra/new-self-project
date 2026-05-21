import { toast } from "sonner";

const COMPLIANCE_FOOTER = `—
For information purposes only. Not personalised advice.
SSIT Finserv Pvt. Ltd. | SEBI RA INH000025832`;

export function buildShareText(categoryName: string, fileName: string, url: string): string {
  return `${categoryName} — ${fileName}\n\n📎 ${url}\n\n${COMPLIANCE_FOOTER}`;
}

export function buildTalkingPointsText(categoryName: string, points: string[]): string {
  const numbered = points.map((p, i) => `${i + 1}. ${p}`).join("\n");
  return `Key talking points — ${categoryName}\n\n${numbered}\n\n${COMPLIANCE_FOOTER}`;
}

export async function copyAndToast(text: string, description?: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard — ready to paste in WhatsApp ✓", { description });
  } catch {
    toast.error("Couldn't copy — select the text manually.");
  }
}
