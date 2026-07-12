import emailjs from "@emailjs/browser";
import { useState, useEffect, useRef } from "react";
import {
  Terminal,
  Shield,
  Cpu,
  Lock,
  Code2,
  Award,
  Mail,
  Download,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

const NAME = "  SHOAIB RAZA";
const ROLE = "Cybersecurity Researcher & Penetration Tester";

const BOOT_LINES = [
  "initializing secure shell...",
  "loading identity profile...",
  "decrypting credentials... OK",
  `welcome, ${NAME.toLowerCase().replace(/\s/g, "_")}`,
];

const SKILLS = [
  { name: "VAPT", level: 92, icon: Shield },
  { name: "Network Security", level: 85, icon: Cpu },
  { name: "Burp Suite / OWASP ZAP", level: 90, icon: Terminal },
  { name: "React & Tailwind CSS", level: 80, icon: Code2 },
  { name: "Linux / Bash Scripting", level: 88, icon: Terminal },
  { name: "Cryptography & PKI", level: 75, icon: Lock },
];

const PROJECTS = [
  {
    title: "Corporate Network VAPT Engagement",
    tag: "vapt",
    summary:
      "Full-scope vulnerability assessment and penetration test across a 200-host internal network — identified 14 critical misconfigurations and chained an unauthenticated SMB flaw into domain admin.",
    stack: ["Nmap", "Metasploit", "BloodHound", "Impacket"],
  },
  {
    title: "Web App Security Audit — E-commerce Platform",
    tag: "webapp",
    summary:
      "Manual + automated testing against OWASP Top 10. Found and reported a stored XSS in the checkout flow and an IDOR exposing other users' order history.",
    stack: ["Burp Suite", "SQLMap", "Postman"],
  },
  {
    title: "Secure Asset Tracker (React + Tailwind)",
    tag: "dev",
    summary:
      "Internal dashboard for tracking asset inventory with role-based access, built with a security-first mindset: input sanitization, JWT auth, and rate-limited endpoints.",
    stack: ["React", "Tailwind CSS", "Node.js", "JWT"],
  },
  {
    title: "Phishing Simulation & Awareness Drill",
    tag: "social",
    summary:
      "Designed and executed a controlled phishing campaign for an organization of 80 employees to measure susceptibility and deliver a targeted awareness session.",
    stack: ["GoPhish", "SMTP Spoofing (Auth)", "Reporting"],
  },
];

const CERTS = [
  { name: "Certified Ethical Hacker (CEH)", year: "—" },
  { name: "CompTIA Security+", year: "—" },
  { name: "eJPT — Junior Penetration Tester", year: "—" },
];

// Matrix-style falling characters background
function MatrixRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width, height, columns, drops;
    const chars =
      "01ABCDEFアイウエオカキクケコサシスセソタチツテト".split("");

    const setup = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      columns = Math.floor(width / 16);
      drops = Array.from({ length: columns }, () =>
        Math.floor((Math.random() * height) / 16)
      );
    };
    setup();

    let frame;
    const draw = () => {
      ctx.fillStyle = "rgba(35, 106, 35, 0.08)";
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "#00ff9f";
      ctx.font = "14px monospace";
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * 16, drops[i] * 16);
        if (drops[i] * 16 > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      frame = requestAnimationFrame(draw);
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!reduceMotion) {
      frame = requestAnimationFrame(draw);
    }

    const onResize = () => setup();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full opacity-[0.12] pointer-events-none"
    />
  );
}

// Scroll-reveal wrapper
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-6"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function useTypewriter(lines, speed = 35, lineDelay = 350) {
  const [output, setOutput] = useState([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let lineIdx = 0;
    let charIdx = 0;
    let current = "";
    let timeoutId;

    const tick = () => {
      if (lineIdx >= lines.length) {
        setDone(true);
        return;
      }
      const line = lines[lineIdx];
      if (charIdx <= line.length) {
        current = line.slice(0, charIdx);
        setOutput((prev) => {
          const next = [...prev];
          next[lineIdx] = current;
          return next;
        });
        charIdx++;
        timeoutId = setTimeout(tick, speed);
      } else {
        lineIdx++;
        charIdx = 0;
        timeoutId = setTimeout(tick, lineDelay);
      }
    };

    timeoutId = setTimeout(tick, 400);
    return () => clearTimeout(timeoutId);
  }, []);

  return { output, done };
}

function SectionLabel({ index, children }) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <span className="font-mono text-xs text-[#00ff9f]/70 tracking-widest">
        [{index}]
      </span>
      <h2 className="font-mono text-2xl sm:text-3xl text-[#e8fff2] tracking-tight">
        {children}
      </h2>
      <div className="flex-1 h-px bg-[#1a2520]" />
    </div>
  );
}

export default function Portfolio() {
  const { output, done } = useTypewriter(BOOT_LINES);
  const [activeTag, setActiveTag] = useState("all");
  const [formStatus, setFormStatus] = useState(null);
  const heroRef = useRef(null);
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [message, setMessage] = useState("");

const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const filteredProjects =
    activeTag === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tag === activeTag);

  const tags = ["all", ...Array.from(new Set(PROJECTS.map((p) => p.tag)))];

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await emailjs.send(
      "service_so6qcmk",
      "template_2zyctvq",
      {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        email: "shoaibraza40017@gmail.com",
      },
      "-nvAuQkkuKXsmv9yN"
    );

    setFormStatus("sent");

    setFormData({
      name: "",
      email: "",
      message: "",
    });

    setTimeout(() => {
      setFormStatus(null);
    }, 4000);
  } catch (err) {
    console.error(err);
    setFormStatus("error");
  }
};

  return (
    <div className="min-h-screen bg-[#0f172a] text-[#cdd8d1] font-sans selection:bg-[#00ff9f] selection:text-[#0a0e0a]">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes glitch-anim-1 {
          0%, 100% { clip-path: inset(0 0 0 0); transform: translate(0); }
          20% { clip-path: inset(20% 0 60% 0); transform: translate(-2px, 1px); }
          40% { clip-path: inset(60% 0 10% 0); transform: translate(2px, -1px); }
          60% { clip-path: inset(40% 0 40% 0); transform: translate(-1px, 1px); }
          80% { clip-path: inset(10% 0 70% 0); transform: translate(1px, -1px); }
        }
        @keyframes glitch-anim-2 {
          0%, 100% { clip-path: inset(0 0 0 0); transform: translate(0); }
          20% { clip-path: inset(70% 0 5% 0); transform: translate(2px, 0); }
          40% { clip-path: inset(15% 0 65% 0); transform: translate(-2px, 0); }
          60% { clip-path: inset(50% 0 25% 0); transform: translate(1px, 0); }
          80% { clip-path: inset(30% 0 50% 0); transform: translate(-1px, 0); }
        }
        .glitch-text {
          animation: none;
        }
        .glitch-text::before,
        .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          opacity: 0;
        }
        .glitch-text:hover::before {
          opacity: 0.8;
          color: #ff5f56;
          animation: glitch-anim-1 0.4s steps(2, end) infinite;
        }
        .glitch-text:hover::after {
          opacity: 0.8;
          color: #00ff9f;
          animation: glitch-anim-2 0.4s steps(2, end) infinite;
        }
        @keyframes float-up {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .skill-bar-fill {
          animation: grow-bar 1s ease-out forwards;
          width: 0%;
        }
        @keyframes grow-bar {
          to { width: var(--target-width); }
        }
        @media (prefers-reduced-motion: reduce) {
          .glitch-text:hover::before,
          .glitch-text:hover::after { animation: none; opacity: 0; }
          .skill-bar-fill { animation: none; }
        }
      `}</style>
      {/* Scanline / grid overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.04] z-50"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #00ff9f 0px, transparent 1px, transparent 2px, #00ff9f 3px)",
        }}
      />

      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#0a0e0a]/80 border-b border-[#1a2520]">
        <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <a
            href="#top"
            className="font-mono text-sm text-[#00ff9f] tracking-widest flex items-center gap-2 hover:scale-105 transition-transform duration-200"
          >
            <Terminal className="w-4 h-4" aria-hidden="true" />
            root@portfolio
          </a>
          <div className="hidden sm:flex gap-6 font-mono text-sm">
            <a href="#about" className="relative hover:text-[#00ff9f] transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#00ff9f] after:transition-all after:duration-300 hover:after:w-full">
              about
            </a>
            <a href="#skills" className="relative hover:text-[#00ff9f] transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#00ff9f] after:transition-all after:duration-300 hover:after:w-full">
              skills
            </a>
            <a href="#projects" className="relative hover:text-[#00ff9f] transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#00ff9f] after:transition-all after:duration-300 hover:after:w-full">
              projects
            </a>
            <a href="#certs" className="relative hover:text-[#00ff9f] transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#00ff9f] after:transition-all after:duration-300 hover:after:w-full">
              certs
            </a>
            <a href="#contact" className="relative hover:text-[#00ff9f] transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#00ff9f] after:transition-all after:duration-300 hover:after:w-full">
              contact
            </a>
          </div>
        </nav>
      </header>

      {/* Hero / boot sequence */}
      <section
        id="top"
        ref={heroRef}
        className="relative max-w-5xl mx-auto px-6 pt-20 pb-24 sm:pt-28 sm:pb-32"
      >
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <MatrixRain />
        </div>
        <div className="relative border border-[#1a2520] rounded-lg bg-[#0d1410]/90 shadow-[0_0_40px_rgba(0,255,159,0.04)] overflow-hidden backdrop-blur-sm">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#1a2520] bg-[#101813]">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            <span className="ml-2 font-mono text-xs text-[#6b7a70]">
              session — securetty
            </span>
          </div>
          <div className="p-6 sm:p-10 font-mono text-sm sm:text-base min-h-[220px]">
            {output.map((line, i) => (
              <div key={i} className="text-[#6b7a70] mb-1">
                <span className="text-[#00ff9f]">$ </span>
                {line}
              </div>
            ))}
            {done && (
              <div className="mt-6 sm:mt-8 animate-[fadeIn_0.6s_ease-out]">
                <h1
                  data-text={NAME}
                  className="text-3xl sm:text-5xl font-bold text-[#e8fff2] tracking-tight glitch-text relative cursor-default"
                >
                  {NAME}
                </h1>
                <p className="mt-3 text-base sm:text-lg text-[#00ff9f]">
                  {ROLE}
                </p>
                <p className="mt-4 max-w-xl text-[#8fa39a] leading-relaxed">
                  Breaking systems to make them stronger. I specialize in
                  vulnerability assessment & penetration testing (VAPT), and
                  build clean, secure web tooling with React and Tailwind CSS
                  on the side.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#00ff9f] text-[#0a0e0a] font-mono text-sm font-medium hover:bg-[#5dffc1] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,255,159,0.3)] transition-all duration-200 group"
                  >
                    view projects
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[#2a3a32] text-[#cdd8d1] font-mono text-sm hover:border-[#00ff9f] hover:text-[#00ff9f] hover:scale-105 transition-all duration-200"
                  >
                    get in touch
                  </a>
                </div>
              </div>
            )}
            {!done && (
              <span
                className="inline-block w-2 h-4 bg-[#00ff9f] animate-pulse"
                aria-hidden="true"
              />
            )}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-20">
        <Reveal>
          <SectionLabel index="01">whoami</SectionLabel>
        </Reveal>
        <Reveal delay={100}>
        <div className="grid sm:grid-cols-3 gap-8">
          <div className="sm:col-span-2 space-y-4 text-[#8fa39a] leading-relaxed">
            <p>
              I'm a security-focused engineer who spends most days thinking
              like an attacker so defenders don't have to find out the hard
              way. My core focus is{" "}
              <span className="text-[#00ff9f]">
                Vulnerability Assessment and Penetration Testing (VAPT)
              </span>{" "}
              — scoping engagements, mapping attack surfaces, exploiting
              real-world weaknesses, and writing reports that developers can
              actually act on.
            </p>
            <p>
              Outside of offensive security, I build practical tools and
              dashboards with{" "}
              <span className="text-[#00ff9f]">React and Tailwind CSS</span>,
              which keeps me sharp on the defender's side of the fence —
              understanding how the apps I test are actually built helps me
              find the bugs that matter.
            </p>
            <p>
              Currently open to freelance VAPT engagements, bug bounty
              collaborations, and security-minded frontend work.
            </p>
          </div>
          <div className="space-y-3">
            {[
              ["Location", "India"],
              ["Focus", "Offensive Security"],
              ["Status", "Open to work"],
              ["Stack", "React / Tailwind"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex justify-between border-b border-[#1a2520] pb-2 font-mono text-sm hover:border-[#00ff9f]/50 transition-colors"
              >
                <span className="text-[#6b7a70]">{k}</span>
                <span className="text-[#cdd8d1]">{v}</span>
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-5xl mx-auto px-6 py-20">
        <Reveal>
          <SectionLabel index="02">toolkit</SectionLabel>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-5">
          {SKILLS.map(({ name, level, icon: Icon }, i) => (
            <Reveal key={name} delay={i * 80}>
            <div
              className="border border-[#1a2520] rounded-lg p-5 bg-[#0d1410] hover:border-[#00ff9f]/40 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,255,159,0.08)] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-[#00ff9f]" aria-hidden="true" />
                  <span className="font-mono text-sm text-[#e8fff2]">
                    {name}
                  </span>
                </div>
                <span className="font-mono text-xs text-[#6b7a70]">
                  {level}%
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-[#1a2520] overflow-hidden">
                <div
                  className="skill-bar-fill h-full bg-[#00ff9f] rounded-full"
                  style={{ "--target-width": `${level}%`, animationDelay: `${i * 80 + 200}ms` }}
                />
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-20">
        <Reveal>
          <SectionLabel index="03">exploits.log</SectionLabel>
        </Reveal>

        <Reveal delay={100}>
        <div className="flex flex-wrap gap-2 mb-8">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`font-mono text-xs px-3 py-1.5 rounded border transition-all duration-200 ${
                activeTag === tag
                  ? "border-[#00ff9f] text-[#00ff9f] bg-[#00ff9f]/10 shadow-[0_0_12px_rgba(0,255,159,0.15)]"
                  : "border-[#1a2520] text-[#6b7a70] hover:border-[#2a3a32] hover:text-[#cdd8d1] hover:scale-105"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
        </Reveal>

        <div className="space-y-5">
          {filteredProjects.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
            <div
              className="border border-[#1a2520] rounded-lg p-6 bg-[#0d1410] hover:border-[#00ff9f]/40 hover:translate-x-1 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="font-mono text-base sm:text-lg text-[#e8fff2]">
                  {p.title}
                </h3>
                <ExternalLink
                  className="w-4 h-4 text-[#6b7a70] group-hover:text-[#00ff9f] group-hover:rotate-45 transition-all duration-300 flex-shrink-0 mt-1"
                  aria-hidden="true"
                />
              </div>
              <p className="text-sm text-[#8fa39a] leading-relaxed mb-4">
                {p.summary}
              </p>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-xs px-2 py-1 rounded bg-[#101813] border border-[#1a2520] text-[#6b7a70] group-hover:border-[#00ff9f]/30 transition-colors duration-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section id="certs" className="max-w-5xl mx-auto px-6 py-20">
        <Reveal>
          <SectionLabel index="04">credentials</SectionLabel>
        </Reveal>
        <div className="grid sm:grid-cols-3 gap-5">
          {CERTS.map((c, i) => (
            <Reveal key={c.name} delay={i * 100}>
            <div
              className="border border-[#1a2520] rounded-lg p-5 bg-[#0d1410] flex items-start gap-3 hover:border-[#00ff9f]/40 hover:-translate-y-1 transition-all duration-300"
            >
              <Award
                className="w-5 h-5 text-[#00ff9f] flex-shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-sm text-[#e8fff2]">{c.name}</p>
                <p className="font-mono text-xs text-[#6b7a70] mt-1">
                  {c.year}
                </p>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 font-mono text-xs text-[#6b7a70]">
          // edit cert names/years in PROJECTS data above to match yours
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-20">
        <Reveal>
          <SectionLabel index="05">connect</SectionLabel>
        </Reveal>
        <Reveal delay={100}>
        <div className="grid sm:grid-cols-2 gap-10">
          <div>
            <p className="text-[#8fa39a] leading-relaxed mb-6">
              Have a security assessment in mind, or want to collaborate on a
              project? Send a message — I typically respond within a day.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:shoaibraza40017@gmail.com"
                className="flex items-center gap-3 font-mono text-sm text-[#cdd8d1] hover:text-[#00ff9f] hover:translate-x-1 transition-all duration-200 w-fit"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                shoaibraza40017@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/shoaib-raza-64b85931b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                className="flex items-center gap-3 font-mono text-sm text-[#cdd8d1] hover:text-[#00ff9f] hover:translate-x-1 transition-all duration-200 w-fit"
              >
                <Code2 className="w-4 h-4" aria-hidden="true" />
                github.com/yourhandle
              </a>
              <a
          
          href="https://www.linkedin.com/in/shoaib-raza-64b85931b?utm_source=share_via&utm_content=profile&utm_medium=member_android"

  className="flex items-center gap-3 font-mono text-sm text-[#cdd8d1] hover:text-[#00ff9f] hover:translate-x-1 transition-all duration-200 w-fit"
>
  <Code2 className="w-4 h-4" aria-hidden="true" />
  linkedin.com/in/yourhandle
</a>
              <a
  href="/Shoaib_Raza_Resume.pdf"
  download="Shoaib_Raza_Resume.pdf"
  className="flex items-center gap-3 font-mono text-sm text-[#cdd8d1] hover:text-[#00ff9f] hover:translate-x-1 transition-all duration-200 w-fit"
>
  <Download className="w-4 h-4" aria-hidden="true" />
  download resume (.pdf)
</a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
  <div>
    <label
      htmlFor="name"
      className="block font-mono text-xs text-[#6b7a70] mb-1.5"
    >
      name
    </label>

    <input
      id="name"
      type="text"
      required
      value={formData.name}
      onChange={(e) =>
        setFormData({
          ...formData,
          name: e.target.value,
        })
      }
      className="w-full bg-[#0d1410] border border-[#1a2520] rounded px-3 py-2.5 text-sm text-[#cdd8d1] focus:outline-none focus:border-[#00ff9f] transition-colors"
      placeholder="jane doe"
    />
  </div>

  <div>
    <label
      htmlFor="email"
      className="block font-mono text-xs text-[#6b7a70] mb-1.5"
    >
      email
    </label>

    <input
      id="email"
      type="email"
      required
      value={formData.email}
      onChange={(e) =>
        setFormData({
          ...formData,
          email: e.target.value,
        })
      }
      className="w-full bg-[#0d1410] border border-[#1a2520] rounded px-3 py-2.5 text-sm text-[#cdd8d1] focus:outline-none focus:border-[#00ff9f] transition-colors"
      placeholder="jane@example.com"
    />
  </div>

  <div>
    <label
      htmlFor="message"
      className="block font-mono text-xs text-[#6b7a70] mb-1.5"
    >
      message
    </label>

    <textarea
      id="message"
      rows={4}
      required
      value={formData.message}
      onChange={(e) =>
        setFormData({
          ...formData,
          message: e.target.value,
        })
      }
      className="w-full bg-[#0d1410] border border-[#1a2520] rounded px-3 py-2.5 text-sm text-[#cdd8d1] focus:outline-none focus:border-[#00ff9f] transition-colors resize-none"
      placeholder="let's talk about..."
    />
  </div>

  <button
    type="submit"
    className="w-full px-5 py-2.5 rounded bg-[#00ff9f] text-[#0a0e0a] font-mono text-sm font-medium hover:bg-[#5dffc1] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
  >
    {formStatus === "sent"
      ? "message sent ✓"
      : formStatus === "error"
      ? "failed ✗"
      : "send message"}
  </button>
</form>
        </div>
        </Reveal>
      </section>

      <footer className="max-w-5xl mx-auto px-6 py-10 border-t border-[#1a2520]">
        <p className="font-mono text-xs text-[#6b7a70] text-center">
          © {new Date().getFullYear()} {NAME} — built with React & Tailwind CSS
        </p>
      </footer>
    </div>
  );
}
