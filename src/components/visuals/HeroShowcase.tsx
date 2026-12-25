import Image from "next/image";
import Link from "next/link";
import { getProject, displayUrl, type Project } from "@/data/projects";
import { BrowserFrame } from "./Frames";

const DESKTOP = getProject("global-ease-hr")!;
const MOBILE = getProject("riseclear")!;

/** Two real projects, shown as they appear on desktop and on a phone. */
export function HeroShowcase() {
  return (
    <figure className="mx-auto w-full max-w-[620px] lg:max-w-none">
      <div className="relative pr-[9%] pb-[13%]">
        <BrowserFrame url={displayUrl(DESKTOP)}>
          <Image
            src={DESKTOP.media.desktop.poster!}
            alt={`${DESKTOP.name} website home page on desktop`}
            width={DESKTOP.media.desktop.width}
            height={DESKTOP.media.desktop.height}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 46vw, (min-width: 640px) 560px, 90vw"
            className="block h-auto w-full"
          />
        </BrowserFrame>

        <div className="absolute right-0 bottom-0 w-[25%] overflow-hidden rounded-[10%/5%] border-[3px] border-navy-950 bg-navy-950 shadow-[0_18px_40px_-12px_rgba(1,7,44,0.9)] ring-1 ring-white/25 sm:border-4">
          <Image
            src={MOBILE.media.mobile.poster!}
            alt={`${MOBILE.name} website on a phone`}
            width={MOBILE.media.mobile.width}
            height={MOBILE.media.mobile.height}
            sizes="(min-width: 1024px) 160px, 25vw"
            className="block h-auto w-full rounded-[7%/3.5%]"
          />
        </div>
      </div>
      <figcaption className="mt-5 text-[13px] text-white/65">
        Recent work: <ProjectLink project={DESKTOP} /> and <ProjectLink project={MOBILE} />
      </figcaption>
    </figure>
  );
}

function ProjectLink({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-gold"
    >
      {project.name}
    </Link>
  );
}
