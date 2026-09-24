import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative px-[var(--gutter)] pb-10 pt-6">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-3xl font-semibold uppercase tracking-wide md:text-4xl">
            {profile.name}
            <span className="text-bright-red">.</span>
          </p>
          <p className="label mt-2">Product × Systems × Business</p>
        </div>
        <div className="flex flex-col gap-1 md:items-end">
          <p className="label">{profile.location}</p>
          <p className="label">© 2026</p>
        </div>
      </div>
    </footer>
  );
}
