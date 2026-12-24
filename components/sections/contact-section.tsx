import EmailButton from "@/components/email-button"
import { contact, links } from "@/data/profile"

export default function ContactSection() {
  const { email, github, githubUser, blog } = links
  return (
    <section
      id="contact"
      className="scroll-mt-[72px] border-t border-[var(--pf-border)] bg-[var(--pf-bg-2)] pb-16 pt-[72px]"
    >
      <div data-reveal className="pf-wrap">
        <h2 className="text-[15px] font-semibold text-[var(--pf-fg)] xl:text-lg">{contact.headline}</h2>
        <p className="mt-2 text-base leading-[1.7] text-[var(--pf-fg-dim)] xl:text-lg">{contact.message}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={`mailto:${email}`} className="pf-mail">
            {email}
          </a>
          <EmailButton email={email} label="주소 복사" plain />
        </div>
        <p className="mt-2 flex flex-wrap gap-x-7">
          <TextLink href={github}>GitHub @{githubUser}</TextLink>
          <TextLink href={blog}>Blog {new URL(blog).host}</TextLink>
        </p>
      </div>
    </section>
  )
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="pf-text-link text-[15px] text-[var(--pf-fg)] xl:text-base"
    >
      {children}
    </a>
  )
}
