import { school } from "@/content/siteContent";

/**
 * Shown when a public form cannot be saved — usually because the database is
 * not connected yet. The enquiry must still reach the office, so the typed
 * details are offered as a pre-filled email and the phone, WhatsApp and
 * address are always visible.
 */
export type EnquiryDraft = {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
};

function mailtoHref(draft?: EnquiryDraft) {
  const subject = draft?.subject ? `Website enquiry: ${draft.subject}` : "Enquiry from the website";
  const lines: string[] = [];
  if (draft?.name) lines.push(`Name: ${draft.name}`);
  if (draft?.phone) lines.push(`Phone: ${draft.phone}`);
  if (draft?.email) lines.push(`Email: ${draft.email}`);
  if (draft?.message) lines.push("", draft.message);
  const body = lines.length ? `&body=${encodeURIComponent(lines.join("\n"))}` : "";
  return `mailto:${school.email}?subject=${encodeURIComponent(subject)}${body}`;
}

export function ContactFallback({ draft }: { draft?: EnquiryDraft }) {
  return (
    <div className="rounded-2xl border border-gold-500/30 bg-navy-800/60 p-5">
      <h2 className="font-serif text-lg text-gold-500">Send it to us directly</h2>
      <p className="mt-1 text-sm text-ivory-100/70">
        We couldn&apos;t save this on the website, so please reach the school office one of these ways — nothing is lost.
      </p>

      <a
        href={mailtoHref(draft)}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950"
      >
        Email this to the office
      </a>

      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="text-xs uppercase tracking-wider text-ivory-100/50">Phone / WhatsApp</dt>
          <dd className="mt-0.5">
            <a href={`tel:${school.phone.replace(/[^+\d]/g, "")}`} className="font-semibold text-ivory-100 hover:text-gold-500">
              {school.phone}
            </a>
            <span className="text-ivory-100/50"> · </span>
            <a
              href={`https://wa.me/${school.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ivory-100 hover:text-gold-500"
            >
              WhatsApp
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-ivory-100/50">Email</dt>
          <dd className="mt-0.5">
            <a href={`mailto:${school.email}`} className="font-semibold text-ivory-100 hover:text-gold-500">
              {school.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-ivory-100/50">Address</dt>
          <dd className="mt-0.5 font-semibold">{school.address}</dd>
        </div>
      </dl>
    </div>
  );
}
