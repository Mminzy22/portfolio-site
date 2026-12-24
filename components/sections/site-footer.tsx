import { profile } from "@/data/profile"

export default function SiteFooter() {
  return (
    <footer className="border-t border-[var(--pf-border)] py-6">
      <div className="pf-wrap flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm text-[var(--pf-fg-mute)]">
        <span>
          © {profile.copyrightYear} {profile.name}
        </span>
        <span>{profile.role}</span>
      </div>
    </footer>
  )
}
