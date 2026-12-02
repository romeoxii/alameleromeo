import { useEffect, useId, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon, SourceCodeIcon } from "@hugeicons/core-free-icons";
import type { Project } from "../data/projects";

type ProjectCardProps = Project & {
  showDesc?: boolean;
};

export function ProjectCard({
  name,
  desc,
  link,
  repo,
  image,
  showDesc = false,
}: ProjectCardProps) {
  const descId = useId();
  const descRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const el = descRef.current;
    if (!el || !desc) return;

    const check = () => {
      // While expanded there is nothing hidden, so keep the last collapsed
      // measurement instead of overwriting it.
      if (expanded) return;
      setOverflowing(el.scrollHeight > el.clientHeight + 1);
    };

    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [desc, expanded]);

  return (
    <article className="space-y-2 rounded-md bg-bone-200/50 p-2">
      <div className="flex items-center justify-between">
        <h3 className="font-franc text-sm font-medium text-teal-900 sm:text-base">
          {name}
        </h3>
        <div className="flex items-center gap-2 text-teal-900">
          {repo && (
            <a
              href={repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${name} source code`}
            >
              <HugeiconsIcon icon={SourceCodeIcon} size={18} />
            </a>
          )}
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${name}`}
            >
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={18} />
            </a>
          )}
        </div>
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-label={`${name} preview, scrollable`}
        className="aspect-4/2 overflow-y-auto overscroll-contain rounded-md bg-bone-200 scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        <img src={image} alt={name} className="block w-full h-auto" />
      </div>

      {showDesc && desc && (
        <div className="flex h-[4.75rem] flex-col">
          <p
            ref={descRef}
            id={descId}
            tabIndex={expanded ? 0 : -1}
            className={`h-[3.75rem] shrink-0 text-sm text-teal-700 ${
              expanded
                ? "overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                : "overflow-hidden"
            }`}
          >
            {desc}
          </p>
          {overflowing && (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={descId}
              onClick={() => setExpanded((value) => !value)}
              className="mt-auto self-end rounded-sm text-xs font-medium text-teal-700 underline-offset-2 hover:text-teal-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          )}
        </div>
      )}
    </article>
  );
}
