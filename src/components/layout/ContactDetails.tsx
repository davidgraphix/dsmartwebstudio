import { SITE, WHATSAPP_NUMBERS } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

/** Email first: it suits every time zone. WhatsApp is there for those who use it. */
export function ContactDetails() {
  return (
    <dl className="space-y-6 text-white">
      <div>
        <dt className="text-[14px] text-white/75">Email</dt>
        <dd className="mt-1">
          <a
            href={`mailto:${SITE.email}`}
            className="inline-block py-1 text-lg font-semibold break-all hover:text-gold"
          >
            {SITE.email}
          </a>
        </dd>
      </div>
      <div>
        <dt className="text-[14px] text-white/75">WhatsApp</dt>
        {WHATSAPP_NUMBERS.map((number) => (
          <dd key={number.e164} className="mt-1">
            <a
              href={whatsappLink(undefined, number.e164)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 text-lg font-semibold hover:text-gold"
            >
              {number.label}
            </a>
          </dd>
        ))}
      </div>
      <div>
        <dt className="text-[14px] text-white/75">Where we work</dt>
        <dd className="mt-1 text-[15px] leading-relaxed text-white/90">
          Remotely, for businesses in the US, the UK, Canada, Australia and beyond.
        </dd>
      </div>
    </dl>
  );
}
