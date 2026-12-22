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

/** Administration enquiries go to the admin mailbox; everything else to general enquiries. */
export function enquiryEmail(subject?: string) {
  return subject && /administrat/i.test(subject) ? school.emails.admin : school.emails.info;
}

function mailtoHref(draft?: EnquiryDraft) {
  const subject = draft?.subject ? `Website enquiry: ${draft.subject}` : "Enquiry from the website";
  const lines: string[] = [];
  if (draft?.name) lines.push(`Name: ${draft.name}`);
  if (draft?.phone) lines.push(`Phone: ${draft.phone}`);
  if (draft?.email) lines.push(`Email: ${draft.email}`);
  if (draft?.message) lines.push("", draft.message);
  const body = lines.length ? `&body=${encodeURIComponent(lines.join("\n"))}` : "";
  return `mailto:${enquiryEmail(draft?.subject)}?subject=${encodeURIComponent(subject)}${body}`;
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
          <dt className="text-xs uppercase tracking-wider text-ivory-100/50">Principal (telephone)</dt>
          <dd className="mt-0.5 flex flex-wrap gap-x-2">
            {school.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/[^\d+]/g, "")}`} className="font-semibold text-ivory-100 hover:text-gold-500">
                {p}
              </a>
            ))}
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-ivory-100/50">School Administrator (WhatsApp)</dt>
          <dd className="mt-0.5">
            <a
              href={`https://wa.me/${school.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ivory-100 hover:text-gold-500"
            >
              Chat with School Administrator
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-ivory-100/50">Email</dt>
          <dd className="mt-0.5 space-y-0.5">
            <a href={`mailto:${school.emails.info}`} className="block break-all font-semibold text-ivory-100 hover:text-gold-500">
              {school.emails.info}
            </a>
            <a href={`mailto:${school.emails.admin}`} className="block break-all font-semibold text-ivory-100 hover:text-gold-500">
              {school.emails.admin}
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
