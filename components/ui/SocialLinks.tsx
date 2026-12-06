import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const items = [
  { key: "facebook", label: "Facebook", Icon: FaFacebookF },
  { key: "instagram", label: "Instagram", Icon: FaInstagram },
  { key: "youtube", label: "YouTube", Icon: FaYoutube },
  { key: "linkedin", label: "LinkedIn", Icon: FaLinkedinIn },
  { key: "x", label: "X (Twitter)", Icon: FaXTwitter },
] as const;

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {items
        .filter(({ key }) => siteConfig.socials[key])
        .map(({ key, label, Icon }) => (
          <li key={key}>
            <a
              href={siteConfig.socials[key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${siteConfig.name} on ${label}`}
              className="grid size-10 place-items-center rounded-full border border-tertiary bg-white text-secondary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-white"
            >
              <Icon className="size-[15px]" />
            </a>
          </li>
        ))}
    </ul>
  );
}
