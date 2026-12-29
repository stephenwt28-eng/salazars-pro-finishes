import CopyrightYear from "@/components/CopyrightYear";
import { site } from "@/data/site";

export default function Footer() {
  const { availability } = site;

  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <h2 className="font-display text-2xl">Contact</h2>
          <p className="mt-4">
            <a href={site.phoneHref} className="hover:underline">
              {site.phone}
            </a>
          </p>
          <p className="mt-1">
            <a href={`mailto:${site.email}`} className="hover:underline">
              {site.email}
            </a>
          </p>
          <p className="mt-1">
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              WhatsApp
            </a>
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl">Availability</h2>
          <p className="mt-4">
            {availability.days}, starting {availability.start}
          </p>
          <p className="mt-1 text-sm text-steel">{availability.note}</p>
        </div>
        <div>
          <h2 className="font-display text-2xl">Service area</h2>
          <p className="mt-4">{site.area}</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-steel">
        &copy; <CopyrightYear /> {site.name}
      </div>
    </footer>
  );
}
