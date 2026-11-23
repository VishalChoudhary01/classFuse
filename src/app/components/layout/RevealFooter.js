import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { LuLinkedin } from "react-icons/lu";

import logo from "../../../../public/images/classfuze-logo.png";

const productLinks = [
  { label: "Open formatter", href: "/tool" },
  { label: "How it works", href: "/#workflow" },
  { label: "Capabilities", href: "/#capabilities" },
];

const exploreLinks = [
  { label: "Component demo", href: "/#component-demo" },
  { label: "Source preservation", href: "/#preservation" },
  { label: "FAQ", href: "/#faq" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/VishalChoudhary01",
    Icon: FiGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vishal-kumar-choudhary-frontend-developer/",
    Icon: LuLinkedin,
  },
];

export default function RevealFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="relative isolate overflow-hidden border-t border-[#202820] bg-[#0B0D0A] text-white"
    >
      <FooterBackground />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-6 pt-12 sm:px-8 sm:pb-7 sm:pt-14 lg:px-10 lg:pt-16 xl:px-14 2xl:px-16">
        <div className="grid grid-cols-2 gap-x-7 gap-y-10 sm:gap-x-10 lg:grid-cols-[1.45fr_0.7fr_0.8fr_0.7fr] lg:gap-12">
          <div className="col-span-2 max-w-[440px] lg:col-span-1">
            <Link
              href="/"
              aria-label="ClassFuse home"
              className="group inline-flex items-center gap-3 rounded-[3px] outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B0D0A]"
            >
              <Image
                src={logo}
                alt=""
                width={40}
                height={40}
                className="size-9 object-contain"
              />
              <span className="text-[17px] font-semibold tracking-[-0.03em] text-white">
                ClassFuse
              </span>
            </Link>

            <p className="mt-5 max-w-[370px] text-[13px] leading-[1.85] text-white/55 sm:text-[14px]">
              Complete JSX and TSX component formatting, with Tailwind-aware
              cleanup for the class values inside your source.
            </p>

            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.13em] text-white/30">
              Format the source. Keep the behavior.
            </p>
          </div>

          <FooterLinkGroup title="Product" links={productLinks} />
          <FooterLinkGroup title="Explore" links={exploreLinks} />

          <div>
            <h2 className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-white/35">
              Elsewhere
            </h2>

            <nav aria-label="Social profiles" className="mt-4 flex flex-col items-start gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-7 items-center gap-2 rounded-[3px] text-[12px] font-medium text-white/55 outline-none transition-colors duration-200 hover:text-white focus-visible:ring-2 focus-visible:ring-brand-lime"
                >
                  <Icon
                    aria-hidden="true"
                    className="text-[14px] text-white/35 transition-colors duration-200 group-hover:text-brand-lime"
                  />
                  <span>{label}</span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="text-[10px] text-white/25 transition-colors duration-200 group-hover:text-brand-lime"
                  />
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.09] pt-5 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] leading-5 tracking-[0.04em] text-white/35 sm:text-[10px]">
            © {year} ClassFuse. Built for component workflows.
          </p>

          <p className="font-mono text-[9px] leading-5 tracking-[0.08em] text-white/35 sm:text-[10px]">
            JSX <span className="px-1 text-brand-lime/60">/</span> TSX
            <span className="px-1 text-brand-lime/60">/</span> TAILWIND-AWARE
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({ title, links }) {
  return (
    <div>
      <h2 className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-white/35">
        {title}
      </h2>

      <nav aria-label={title} className="mt-4 flex flex-col items-start gap-3">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="group inline-flex min-h-7 items-center gap-1 rounded-[3px] text-[12px] font-medium text-white/55 outline-none transition-colors duration-200 hover:text-white focus-visible:ring-2 focus-visible:ring-brand-lime"
          >
            <span>{link.label}</span>
            <FiArrowUpRight
              aria-hidden="true"
              className="text-[10px] text-white/0 transition-colors duration-200 group-hover:text-brand-lime"
            />
          </Link>
        ))}
      </nav>
    </div>
  );
}

function FooterBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.018] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:64px_64px] text-white" />
      <div className="absolute -left-[12%] bottom-[-65%] size-[440px] rounded-full bg-brand-lime/[0.045] blur-[150px]" />
      <div className="absolute -right-[12%] top-[-70%] size-[400px] rounded-full bg-brand-green/[0.035] blur-[145px]" />
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-lime/20 to-transparent" />
    </div>
  );
}
