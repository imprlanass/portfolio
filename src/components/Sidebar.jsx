import { ArrowUpRight } from "lucide-react";
import photo from "../assets/me.jpeg";

// active: true = green dot (still using it), false = grey dot
const SKILLS = [
  { name: "React", active: true },
  { name: "Tailwind", active: true },
  { name: "JavaScript", active: true },
  { name: "HTML", active: true },
  { name: "CSS", active: true },
  { name: "Git", active: true },
  { name: "PHP", active: false },
];

// put your real links here
const LINKS = [
  { label: "GitHub", href: "https://github.com/YOUR_USERNAME" },
  { label: "LinkedIn", href: "https://linkedin.com/in/YOUR_USERNAME" },
  { label: "Email", href: "mailto:you@example.com" },
];

function Heading({ children }) {
  return (
    <h3 className="mb-3 text-xs uppercase tracking-widest text-gray-400">
      {children}
    </h3>
  );
}

export default function Sidebar() {
  return (
    <aside className="mt-24 flex flex-col divide-y divide-white/10 border-y border-white/10 bg-white/5 backdrop-blur-xl lg:fixed lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-96 lg:overflow-y-auto lg:border-y-0 lg:border-l lg:pt-24">
      <div className="flex items-center gap-5 p-6">
        <img
          src={photo}
          alt="Anass Azouz"
          className="h-28 w-28 shrink-0 rounded-full border border-[#2ee676] object-cover"
        />
        <div>
          <h2 className="text-3xl font-medium uppercase leading-none tracking-tighter">
            Anass Azouz
          </h2>
          <p className="mt-2 text-sm text-[#2ee676]">Web developer</p>
        </div>
      </div>

      <div className="p-6">
        <Heading>About me</Heading>
        <p className="text-sm leading-relaxed text-gray-300">
          I build clean, fast websites. Replace this with two or three lines
          about you.
        </p>
      </div>

      <div className="p-6">
        <Heading>Tech stack</Heading>
        <ul className="flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <li
              key={skill.name}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm"
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${skill.active ? "bg-[#2ee676] shadow-[0_0_8px_#2ee676]" : "bg-gray-500"}`}
              />
              {skill.name}
              <span className="sr-only">
                {skill.active ? "(using now)" : "(not using now)"}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-gray-400">
          Green: using it now. Grey: not at the moment.
        </p>
      </div>

      <div className="mt-auto divide-y divide-white/10">
        {LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="flex justify-between px-6 py-4 uppercase transition-colors hover:bg-[#2ee676] hover:text-black"
          >
            {link.label}
            <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
          </a>
        ))}
      </div>
    </aside>
  );
}
