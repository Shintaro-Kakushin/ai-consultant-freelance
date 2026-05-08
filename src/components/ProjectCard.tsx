import Link from "next/link";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

const workStyleColor: Record<string, string> = {
  リモート: "bg-emerald-50 text-emerald-700 border-emerald-200",
  常駐: "bg-amber-50 text-amber-700 border-amber-200",
  ハイブリッド: "bg-blue-50 text-blue-700 border-blue-200",
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`} className="block group">
      <article className="bg-white border border-gray-200 rounded-xl p-6 hover:border-primary-400 hover:shadow-md transition-all duration-200">
        {/* Badges */}
        <div className="flex items-center gap-2 mb-3">
          {project.isNew && (
            <span className="inline-flex items-center text-xs font-bold px-2 py-0.5 rounded bg-red-500 text-white">
              NEW
            </span>
          )}
          {project.isFeatured && (
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-700 border border-amber-300">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              注目案件
            </span>
          )}
          <span className={`inline-flex items-center text-xs font-medium px-2 py-0.5 rounded border ${workStyleColor[project.workStyle]}`}>
            {project.workStyle}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-gray-900 leading-snug mb-2 line-clamp-2 group-hover:text-primary-700 transition-colors">
          {project.title}
        </h3>

        {/* Client */}
        <p className="text-sm text-gray-500 mb-3">{project.client}</p>

        {/* Fee */}
        <div className="flex items-baseline gap-1 mb-4">
          <span className="text-2xl font-bold text-primary-700">
            {project.monthlyFee.min}〜{project.monthlyFee.max}
          </span>
          <span className="text-sm text-gray-500">万円/月</span>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.skills.map((skill) => (
            <span key={skill} className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
              {skill}
            </span>
          ))}
        </div>

        {/* Meta */}
        <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 border-t border-gray-100 pt-4">
          <div className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{project.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>開始: {project.startDate}</span>
          </div>
          <div className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>期間: {project.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            <span>掲載: {project.postedAt}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
