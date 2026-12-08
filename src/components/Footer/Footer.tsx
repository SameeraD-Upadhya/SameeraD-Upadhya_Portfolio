import { PROFILE } from '../../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#242D3A]/80 bg-[#090B10] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left lg:px-10">
        <div>
          <p className="font-display text-sm font-semibold text-[#F3F5F8]">
            {PROFILE.fullName}
          </p>
          <p className="mt-0.5 font-mono text-xs text-[#64748B]">
            {PROFILE.tagline}
          </p>
        </div>

        <p className="font-mono text-xs text-[#64748B]">
          © {year} {PROFILE.fullName}. Built with React, TypeScript &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
