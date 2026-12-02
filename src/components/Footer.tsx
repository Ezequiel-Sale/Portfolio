import { profile } from "@/data/dataProfile";

const Footer = () => (
  <footer className="border-t border-line">
    <div className="container flex flex-wrap items-center justify-between gap-3 py-7 text-sm text-subtle">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <div className="flex gap-5">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
          LinkedIn
        </a>
        <a href={`mailto:${profile.email}`} className="hover:text-ink">
          Email
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
