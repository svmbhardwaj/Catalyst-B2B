import { FOOTER_COLUMNS, FOOTER } from "@/constants";
import Container from "../ui/Container";
import Logo from "../ui/Logo";
import Divider from "../ui/Divider";

export default function Footer() {
  return (
    <footer className="border-t border-editorial-clay/40 bg-editorial-ivory" role="contentinfo">
      <Container className="py-20">
        <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-editorial-stone">
              {FOOTER.description}
            </p>
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="mb-5 text-xs font-medium tracking-widest text-editorial-charcoal uppercase">
                {column.title}
              </h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-editorial-stone transition-colors duration-200 hover:text-editorial-charcoal"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Divider className="my-12" />

        <p className="text-center text-xs text-editorial-stone/70">{FOOTER.copyright}</p>
      </Container>
    </footer>
  );
}
