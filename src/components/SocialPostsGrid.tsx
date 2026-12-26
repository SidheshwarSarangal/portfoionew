import { ArrowUpRight } from "lucide-react";
import { usePortfolioContent } from "../content";
import SectionHeading, { sectionShell } from "./SectionHeading";

export default function SocialPostsGrid() {
  const { socialPosts } = usePortfolioContent();

  return (
    <section className={sectionShell}>
      <SectionHeading
        as="h1"
        title="Posts & updates"
        description="Notes, articles, releases, and updates from across my social profiles."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {socialPosts.map((post) => {
          return (
            <article
              key={post.id}
              className="social-grid-item grid min-w-0"
            >
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[200px] cursor-pointer flex-col justify-between rounded-2xl border border-white/[0.1] bg-white/[0.015] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/25 hover:bg-white/[0.04] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.11),0_20px_55px_rgba(0,0,0,0.22)] sm:min-h-[230px] sm:p-6"
              >
                <div className="flex items-center justify-between gap-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-neutral-300 transition-colors group-hover:text-amber-400">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    <span>{post.publishedAt}</span>
                  </span>
                  <span className="text-[10px] text-neutral-500 transition-colors group-hover:text-amber-400 sm:text-xs">
                    {post.platform}
                  </span>
                </div>

                <div className="my-5 flex-1 space-y-3">
                  <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight text-balance text-white transition-colors group-hover:text-amber-400">
                    {post.title}
                  </h2>
                  <p className="font-sidebar text-[15px] leading-6 text-neutral-300">
                    {post.summary}
                  </p>
                </div>

                <span className="flex items-center gap-2 font-mono text-xs font-semibold text-amber-500 transition-colors group-hover:text-amber-400">
                  <span>View on LinkedIn</span>
                  <ArrowUpRight size={13} className="text-amber-500/70 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-400" />
                </span>
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
