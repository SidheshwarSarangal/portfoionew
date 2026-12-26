import { motion, useInView } from "motion/react";
import { memo, useRef, useState } from "react";
import {
  Boxes,
  Bug,
  CreditCard,
  Database,
  DatabaseZap,
  FlaskConical,
  HardDrive,
  KeyRound,
  MailOpen,
  Network,
  Paintbrush,
  RadioTower,
  Sparkles,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { usePortfolioContent } from "../content";
import SectionHeading, { sectionShell } from "./SectionHeading";
import { resolveAssetUrl, responsiveImage } from "../lib/assets";

interface JourneyTimelineProps {
  section?: "about" | "experience" | "all";
}

const LINKEDIN_RECOMMENDATIONS_URL = "https://www.linkedin.com/in/sidheshwar-sarangal-0b31482b8/";

const TOOL_SYMBOLS: Array<{
  name: string;
  icon?: string;
  glyph?: LucideIcon;
  color: string;
}> = [
  { name: "Java", icon: "/images/tech/java.svg", color: "#f89820" },
  { name: "Python", icon: "/images/tech/python.svg", color: "#3776ab" },
  { name: "C++", icon: "/images/tech/cpp.svg", color: "#659ad2" },
  { name: "JavaScript", icon: "/images/tech/javascript.svg", color: "#f7df1e" },
  { name: "TypeScript", icon: "/images/tech/typescript.svg", color: "#3178c6" },
  { name: "React", icon: "/images/tech/react.svg", color: "#61dafb" },
  { name: "Angular", icon: "/images/tech/angular.svg", color: "#dd0031" },
  { name: "Next.js", icon: "/images/tech/next-js.svg", color: "#ffffff" },
  { name: "Redux Toolkit", icon: "/images/tech/redux-toolkit.svg", color: "#764abc" },
  { name: "Tailwind CSS", icon: "/images/tech/tailwind-css.svg", color: "#06b6d4" },
  { name: "Vite", icon: "/images/tech/vite.svg", color: "#646cff" },
  { name: "Electron", icon: "/images/tech/electron.svg", color: "#9feaf9" },
  { name: "Canvas", glyph: Paintbrush, color: "#f7df1e" },
  { name: "Chrome Extensions", icon: "/images/tech/chrome-extensions.svg", color: "#4285f4" },
  { name: "Node.js", icon: "/images/tech/node-js.svg", color: "#5fa04e" },
  { name: "Express", icon: "/images/tech/express.svg", color: "#ffffff" },
  { name: "FastAPI", icon: "/images/tech/fastapi.svg", color: "#009688" },
  { name: "Spring Boot", icon: "/images/tech/spring-boot.svg", color: "#6db33f" },
  { name: "REST APIs", glyph: Network, color: "#7aa7ff" },
  { name: "JWT", icon: "/images/tech/jwt.svg", color: "#d8a0d2" },
  { name: "Passport", icon: "/images/tech/passport.svg", color: "#34e27a" },
  { name: "bcrypt", glyph: KeyRound, color: "#f59e0b" },
  { name: "Zod", icon: "/images/tech/zod.svg", color: "#3e67b1" },
  { name: "MongoDB", icon: "/images/tech/mongodb.svg", color: "#47a248" },
  { name: "Mongoose", icon: "/images/tech/mongoose.svg", color: "#880000" },
  { name: "MySQL", icon: "/images/tech/mysql.svg", color: "#4479a1" },
  { name: "Spring Data JPA", glyph: DatabaseZap, color: "#6db33f" },
  { name: "H2", glyph: Database, color: "#1e88e5" },
  { name: "OpenSearch", icon: "/images/tech/opensearch.svg", color: "#005eb8" },
  { name: "Apache Kafka", icon: "/images/tech/apache-kafka.svg", color: "#ffffff" },
  { name: "Socket.IO", icon: "/images/tech/socket-io.svg", color: "#ffffff" },
  { name: "Ollama", icon: "/images/tech/ollama.svg", color: "#ffffff" },
  { name: "Gemma 3", glyph: Sparkles, color: "#7aa7ff" },
  { name: "Groq AI", glyph: Zap, color: "#f55036" },
  { name: "Scrapy", glyph: Bug, color: "#60a839" },
  { name: "Gmail API", icon: "/images/tech/gmail-api.svg", color: "#ea4335" },
  { name: "Cloudinary", icon: "/images/tech/cloudinary.svg", color: "#3448c5" },
  { name: "Cashfree", glyph: CreditCard, color: "#34a853" },
  { name: "MIME Processing", glyph: MailOpen, color: "#a78bfa" },
  { name: "Browser Storage", glyph: HardDrive, color: "#fbbf24" },
  { name: "Docker", icon: "/images/tech/docker.svg", color: "#2496ed" },
  { name: "Kubernetes", icon: "/images/tech/kubernetes.svg", color: "#326ce5" },
  { name: "Kind", glyph: Boxes, color: "#326ce5" },
  { name: "Git", icon: "/images/tech/git.svg", color: "#f05032" },
  { name: "Linux", icon: "/images/tech/linux.svg", color: "#fcc624" },
  { name: "Maven", icon: "/images/tech/maven.svg", color: "#c71a36" },
  { name: "Unit Tests", glyph: FlaskConical, color: "#34a853" },
  { name: "Embedded Kafka", glyph: RadioTower, color: "#e5e7eb" },
];

const TechnologyGallery = memo(function TechnologyGallery() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const isNearViewport = useInView(galleryRef, { margin: "400px 0px" });

  return (
    <div className="min-w-0 scroll-mt-24 pt-10" id="chapter-tech-stack">
      <div
        ref={galleryRef}
        className={`tech-gallery relative overflow-hidden rounded-3xl border border-white/[0.1] bg-white/[0.018] py-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_55px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:py-10 ${isNearViewport ? "" : "tech-gallery-offscreen"}`}
      >
        <div className="tech-gallery-track flex w-max items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-5 pr-5 sm:gap-6 sm:pr-6" aria-hidden={copy === 1}>
              {TOOL_SYMBOLS.map((tool) => (
                <div
                  key={`${copy}-${tool.name}`}
                  role="img"
                  aria-label={copy === 0 ? tool.name : undefined}
                  tabIndex={copy === 0 ? 0 : -1}
                  className="group relative grid h-28 w-28 shrink-0 place-items-center outline-none sm:h-32 sm:w-32"
                >
                  <span className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 scale-90 whitespace-nowrap rounded-full border border-white/20 bg-neutral-950/85 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wide text-white opacity-0 shadow-[0_8px_28px_rgba(0,0,0,0.48)] backdrop-blur-xl transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
                    {tool.name}
                  </span>
                  <span className="relative grid h-full w-full place-items-center overflow-hidden rounded-2xl border border-white/[0.11] bg-black/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] transition-colors duration-300 group-hover:border-white/25 group-focus-visible:border-white/25">
                    <span
                      className="pointer-events-none absolute inset-0 opacity-20 blur-xl transition-opacity duration-300 group-hover:opacity-40 group-focus-visible:opacity-40"
                      style={{ background: `radial-gradient(circle at center, ${tool.color} 0%, transparent 68%)` }}
                    />
                    {tool.icon ? (
                      <img
                        src={resolveAssetUrl(tool.icon)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        width="96"
                        height="96"
                        className="relative h-14 w-14 object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.38)] transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110 sm:h-16 sm:w-16"
                      />
                    ) : tool.glyph ? (
                      <tool.glyph
                        aria-hidden="true"
                        strokeWidth={1.55}
                        className="relative h-14 w-14 drop-shadow-[0_10px_22px_rgba(0,0,0,0.38)] transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110 sm:h-16 sm:w-16"
                        style={{ color: tool.color }}
                      />
                    ) : null}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

export default function JourneyTimeline({ section = "all" }: JourneyTimelineProps) {
  const {
    timeline: TIMELINE,
    capabilities: whatIDo,
    industryAwards,
    teamAwards,
    testimonials: feedback,
  } = usePortfolioContent();
  const showAbout = section !== "experience";
  const showExperience = section !== "about";
  const aboutPortrait = responsiveImage("/images/profile/general-image.png", "427px");
  const [selectedCapabilityIndex, setSelectedCapabilityIndex] = useState(0);
  const selectedCapability = whatIDo[selectedCapabilityIndex] ?? whatIDo[0];
  return (
    <section
      id={section === "experience" ? "experience" : "about"}
      className={`${sectionShell} space-y-16 [container-type:inline-size] sm:space-y-20`}
    >
      {showAbout && (
        <div className="relative" id="chapter-about">
          <SectionHeading eyebrow="Since 2022" title="Inside My Creative Core" />

          <div className="about-track relative grid gap-10 sm:gap-12">
            <div className="min-w-0">
                <div className="max-w-[65ch] space-y-5 font-sidebar text-base leading-7 text-neutral-300">
                  <p className="italic text-neutral-100">Hello,</p>
                  <p>
                    I'm Sidheshwar, a <span className="font-semibold text-amber-300">Software Engineer and Full-Stack Developer</span> pursuing B.Tech at IIT Roorkee. I enjoy understanding how things work, asking the extra question, and staying with a problem until the solution feels both useful and clear.
                  </p>
                  <p>
                    What I love most is the journey from a rough thought to a working product. I like shaping the idea, planning the backend, building the APIs, and then connecting everything to an interface that feels natural to use. That ability to <span className="font-semibold text-amber-300">turn an idea into a complete product</span> is what keeps me excited about engineering.
                  </p>
                  <p>
                    So far, I have worked on AI-assisted platforms, workflow engines, collaborative applications, social products, and transaction-processing systems. My toolkit includes Spring Boot, Python, MERN, Docker, and Kubernetes, but I care more about why a technology is being used than simply adding it to a stack.
                  </p>
                  <p>
                    I try to write code that is <span className="font-semibold text-amber-300">reliable, understandable, and easy to build upon</span>. Performance and maintainability matter to me, but so does the person on the other side of the screen. A system feels complete only when it solves the intended problem without making the experience harder.
                  </p>
                  <p>
                    Outside of building, I share DSA concepts, engineering lessons, and useful opportunities with a growing <span className="font-semibold text-amber-300">family of 9,000+ people on LinkedIn</span>. The conversations there keep me connected to other learners and builders, help me explain technical ideas more clearly, and make learning feel like something we do together.
                  </p>
                  <p>
                    I'm still learning, still experimenting, and still finding better ways to build. If you're working on something meaningful, I'd be happy to hear about it.
                  </p>
                  <p className="pt-1 italic text-neutral-100">Warmly,<br /><span className="font-semibold not-italic text-amber-300">Sidheshwar</span></p>
                </div>
            </div>

            <div className="order-first min-w-0 @min-[640px]:order-none">
                <div
                  className="about-portrait-sticky flex flex-col items-end gap-4"
                >
                  <div className="relative aspect-[4/3] w-full max-w-[420px] @min-[640px]:aspect-[3/4] @min-[640px]:max-w-[320px] overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 shadow-2xl">
                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
                    <img
                      {...aboutPortrait}
                      alt="Sidheshwar Sarangal"
                      width="1254"
                      height="1254"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[55%_30%] @min-[640px]:object-[55%_center] transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                </div>
            </div>
          </div>

          <div className="mt-16 w-full scroll-mt-24 sm:mt-20" id="chapter-what-i-do">
            <SectionHeading as="h3" title="Capabilities" />
            <div className="grid gap-6 md:grid-cols-[minmax(200px,0.7fr)_minmax(0,1.7fr)] md:gap-10">
              <div className="flex flex-wrap gap-2 md:flex-col md:gap-1" role="tablist" aria-label="Capability categories">
                {whatIDo.map((capability, index) => {
                  const isSelected = index === selectedCapabilityIndex;
                  return (
                    <button
                      key={capability.num}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="selected-capability"
                      onClick={() => setSelectedCapabilityIndex(index)}
                      className={`cursor-pointer rounded-lg border px-3 py-2 text-left font-sidebar text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 md:px-4 md:py-2.5 ${
                        isSelected
                          ? "border-amber-300/40 bg-amber-300/10 text-amber-200"
                          : "border-white/10 text-neutral-300 hover:bg-white/5 hover:text-white md:border-transparent"
                      }`}
                    >
                      {capability.title}
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[13rem] min-w-0">
                {selectedCapability && (
                  <motion.div
                    key={selectedCapability.num}
                    id="selected-capability"
                    role="tabpanel"
                    className="h-full rounded-2xl border border-white/10 bg-[#090b0e]/70 p-5 sm:p-7"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="mb-5 font-display text-2xl font-semibold tracking-tight text-white">
                      {selectedCapability.title}
                    </p>
                    <ul className="flex flex-wrap gap-2.5">
                      {selectedCapability.items.map((item) => (
                        <li key={item} className="rounded-lg bg-white/[0.07] px-3 py-2 font-mono text-sm text-neutral-100">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </div>
            </div>
            <TechnologyGallery />
          </div>
        </div>
      )}

      {showExperience && (
        <>
      <div className="scroll-mt-24" id="chapter-history">
        <SectionHeading title="Experience" />
        <ol id="histories-timeline-track">
          {TIMELINE.map((event) => (
            <li
              key={event.id}
              className="group grid min-w-0 sm:grid-cols-[11rem_minmax(0,1fr)]"
              id={`history-node-${event.id}`}
            >
              <p className="hidden whitespace-nowrap pr-6 pt-0.5 text-right font-mono text-[13px] leading-6 text-neutral-400 sm:block">{event.period}</p>
              <div className="relative border-l border-white/15 pb-10 pl-6 group-last:pb-0 sm:pl-8">
                <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-neutral-500 ring-4 ring-black transition-colors group-hover:bg-amber-400" aria-hidden="true" />
                <p className="mb-1 font-mono text-[13px] leading-6 text-neutral-400 sm:hidden">{event.period}</p>
                <h3 className="font-display text-xl font-semibold leading-7 tracking-tight text-white transition-colors group-hover:text-amber-300">
                  {event.role}
                </h3>
                <p className="mt-1 font-sidebar text-[15px] leading-6 text-neutral-400">
                  <span className="font-medium text-neutral-200">{event.organization}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  {event.location}
                </p>
                <p className="mt-3 max-w-[65ch] font-sidebar text-base leading-7 text-neutral-300">{event.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* SECTION 3.6: ACHIEVEMENTS & AWARDS */}
      <div
        className="scroll-mt-24"
        id="chapter-awards"
      >
        <SectionHeading as="h3" title="Achievements" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
          <div className="space-y-3">
            <h4 className="font-display text-lg font-semibold tracking-tight text-amber-400">
              Industry recognition
            </h4>
            <div className="space-y-2">
              {industryAwards.map((item, idx) => (
                <div key={idx} className="group flex items-start justify-between gap-3 border-b border-white/10 py-2.5 text-sm transition-colors hover:border-amber-500/20">
                  <span className="min-w-0 font-sidebar text-[15px] leading-6 text-neutral-200 transition-colors group-hover:text-amber-400">{item.award}</span>
                  <span className="shrink-0 font-mono text-xs leading-6 text-neutral-400 transition-colors group-hover:text-white sm:text-sm">{item.year}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-display text-lg font-semibold tracking-tight text-amber-400">
              Personal &amp; Team recognition
            </h4>
            <div className="space-y-2">
              {teamAwards.map((item, idx) => (
                <div key={idx} className="group flex items-start justify-between gap-3 border-b border-white/10 py-2.5 text-sm transition-colors hover:border-amber-500/20">
                  <span className="min-w-0 font-sidebar text-[15px] leading-6 text-neutral-200 transition-colors group-hover:text-amber-400">{item.award}</span>
                  <span className="shrink-0 font-mono text-xs leading-6 text-neutral-400 transition-colors group-hover:text-white sm:text-sm">{item.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3.7: CLIENT WORDS */}
      <div className="relative scroll-mt-24" id="chapter-testimonials">
        <SectionHeading as="h3" eyebrow="Words matter" title="Feedback That Fuels Me" />
          <div className="grid gap-5 @min-[640px]:grid-cols-2" id="testimonials-list">
            {feedback.map((f, idx) => {
              return (
                <a
                  key={idx}
                  href={LINKEDIN_RECOMMENDATIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${f.author}'s recommendation on LinkedIn`}
                  className="group/recommendation flex cursor-pointer flex-col gap-5 rounded-2xl border border-white/10 bg-[#090b0e]/70 p-5 transition-colors duration-300 hover:border-amber-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:p-6"
                  id={`testimonial-row-${idx}`}
                >
                  <div className="flex items-center gap-4">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/10 bg-neutral-900">
                    {f.avatarCrop ? (
                      <div
                        role="img"
                        aria-label={f.author}
                        className="h-full w-full bg-no-repeat grayscale brightness-[0.85] transition-all duration-300 group-hover/recommendation:grayscale-0 group-hover/recommendation:brightness-100"
                        style={{
                          backgroundImage: `url(${f.avatarUrl})`,
                          backgroundSize: `${(f.avatarCrop.sourceWidth / f.avatarCrop.size) * 100}% ${(f.avatarCrop.sourceHeight / f.avatarCrop.size) * 100}%`,
                          backgroundPosition: `${(f.avatarCrop.x / (f.avatarCrop.sourceWidth - f.avatarCrop.size)) * 100}% ${(f.avatarCrop.y / (f.avatarCrop.sourceHeight - f.avatarCrop.size)) * 100}%`,
                        }}
                      />
                    ) : (
                      <img
                        src={f.avatarUrl}
                        alt={f.author}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover grayscale brightness-[0.85] transition-all duration-300 group-hover/recommendation:grayscale-0 group-hover/recommendation:brightness-100"
                      />
                    )}
                  </div>

                    <p className="min-w-0 font-sidebar text-sm leading-5 text-neutral-400">
                      <span className="block text-base font-semibold text-white">{f.author}</span>
                      {f.role}
                    </p>
                  </div>
                  <p className="font-sidebar text-base leading-7 text-neutral-200">“{f.quote}”</p>
                  <p className="mt-auto flex flex-wrap justify-between gap-3 font-mono text-xs text-neutral-400">
                    <span>{f.date}</span>
                    <span className="text-amber-300">View on LinkedIn →</span>
                  </p>
                </a>
              );
            })}
          </div>
      </div>

        </>
      )}
    </section>
  );
}
