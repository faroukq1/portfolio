import Link from "next/link";
import { Container } from "@/components/ui/container";
import { navLinks, site, socialLinks } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-accent text-white">
      <Container>
        <div className="grid grid-cols-1 gap-8 pt-12 pb-7 sm:grid-cols-3 lg:pt-14">
          <div>
            <p className="mb-2.5 font-serif text-[21px]">{site.name}</p>
            <p className="text-[14.5px] leading-relaxed text-white/72">
              Full-stack developer based in {site.location},
              <br />
              working with clients everywhere.
            </p>
          </div>

          <FooterColumn title="Pages">
            {navLinks.map((link) => (
              <FooterLink key={link.href} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Elsewhere">
            {socialLinks.map((link) => (
              <FooterLink key={link.href} href={link.href} external>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>
        </div>

        <div className="border-t border-white/18 pt-5 pb-8 text-[13px] text-white/60">
          © {new Date().getFullYear()} {site.name}
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-3.5 text-xs tracking-[0.18em] text-white/62 uppercase">
        {title}
      </p>
      <div className="flex flex-col gap-2.5 text-[14.5px]">{children}</div>
    </div>
  );
}

function FooterLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="w-fit text-white/86 transition-colors duration-200 hover:text-white"
    >
      {children}
    </Link>
  );
}
