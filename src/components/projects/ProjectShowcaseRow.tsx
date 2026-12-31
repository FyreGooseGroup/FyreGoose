import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectEntry } from "@/data/projects";
import ProjectImage from "@/components/projects/ProjectImage";

interface ProjectShowcaseRowProps {
  project: ProjectEntry;
  assetAvailable: boolean;
}

export default function ProjectShowcaseRow({
  project,
  assetAvailable,
}: ProjectShowcaseRowProps) {
  const detailHref = `/projects/${project.slug}`;

  return (
    <article className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center py-12 lg:py-16">
      {/* Left Side: Project Number & Category, Title, Short Description, Tech Labels, Status, View Project CTA */}
      <div className="md:col-span-6 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <span
            className="font-mono text-xs tracking-wide"
            style={{ color: project.accent }}
          >
            {project.number} {" // "} {project.category}
          </span>
          <span className="status-active-dot" aria-hidden="true" />
        </div>

        <h3 className="text-2xl sm:text-3xl font-normal text-[#f1f2ef] tracking-tight">
          <Link
            href={detailHref}
            className="hover:text-[#3aafa9] transition-colors duration-200 motion-reduce:transition-none"
          >
            {project.title}
          </Link>
        </h3>

        <p className="text-sm sm:text-base text-[#9da2a8] font-light leading-relaxed">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {(project.cardTechnologies ?? project.technologies).map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/[0.04] text-[#9da2a8] border border-white/[0.08]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-mono text-[#858b91]">
            {project.status}
          </span>

          <Link
            href={detailHref}
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] px-4 py-2 rounded-full border border-white/15 bg-white/[0.03] text-[#f1f2ef] hover:border-[#3aafa9]/50 hover:bg-[#3aafa9]/10 hover:text-[#3aafa9] transition-all duration-200 motion-reduce:transition-none"
          >
            <span>VIEW PROJECT</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      {/* Right Side: Project Image (approx. 50% content width, balanced vertical alignment) */}
      <div className="md:col-span-6">
        <Link
          href={detailHref}
          aria-label={`View project details for ${project.title}`}
          className="block group transition-opacity duration-300 motion-reduce:transition-none hover:opacity-95"
        >
          <ProjectImage
            src={project.homepageImage.src}
            alt={project.homepageImage.alt}
            width={project.homepageImage.width}
            height={project.homepageImage.height}
            projectNumber={project.number}
            projectTitle={project.title}
            accent={project.accent}
            assetAvailable={assetAvailable}
            variant="row"
          />
        </Link>
      </div>
    </article>
  );
}
