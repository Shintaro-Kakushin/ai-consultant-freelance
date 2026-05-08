import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectById, projects } from "@/data/projects";

interface Props {
  params: { id: string };
}

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

const workStyleColor: Record<string, string> = {
  リモート: "bg-emerald-50 text-emerald-700 border-emerald-200",
  常駐: "bg-amber-50 text-amber-700 border-amber-200",
  ハイブリッド: "bg-blue-50 text-blue-700 border-blue-200",
};

export default function ProjectDetailPage({ params }: Props) {
  const project = getProjectById(params.id);

  if (!project) return notFound();

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-primary-700">ホーム</Link>
          <span>/</span>
          <Link href="/projects" className="hover:text-primary-700">案件一覧</Link>
          <span>/</span>
          <span className="text-gray-700 line-clamp-1 max-w-xs">{project.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main */}
          <div className="lg:col-span-2 space-y-5">
            {/* Header Card */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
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

              <h1 className="text-xl font-bold text-gray-900 leading-snug mb-2">
                {project.title}
              </h1>
              <p className="text-sm text-gray-500 mb-4">{project.client}</p>

              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl font-bold text-primary-700">
                  {project.monthlyFee.min}〜{project.monthlyFee.max}
                </span>
                <span className="text-gray-500">万円/月</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.skills.map((skill) => (
                  <span key={skill} className="text-sm px-3 py-1 bg-primary-50 text-primary-700 rounded-full border border-primary-100">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-base font-semibold text-gray-900 mb-4 pb-3 border-b border-gray-100">
                案件詳細
              </h2>
              <p className="text-sm text-gray-700 leading-loose whitespace-pre-wrap">
                {project.description}
              </p>
            </div>

            {/* Required Skills */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-base font-semibold text-gray-900 mb-4 pb-3 border-b border-gray-100">
                求めるスキル・経験
              </h2>
              <ul className="space-y-2">
                {project.skills.map((skill) => (
                  <li key={skill} className="flex items-start gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {skill}の実務経験
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Apply CTA */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-20">
              <div className="text-center mb-4">
                <div className="text-2xl font-bold text-primary-700 mb-0.5">
                  {project.monthlyFee.min}〜{project.monthlyFee.max}万円
                </div>
                <div className="text-xs text-gray-500">月額報酬（税抜）</div>
              </div>

              <Link
                href="/register"
                className="block w-full text-center bg-primary-700 text-white font-semibold py-3 rounded-lg hover:bg-primary-800 transition-colors mb-3"
              >
                この案件に応募する
              </Link>
              <Link
                href="/register"
                className="block w-full text-center border border-gray-300 text-gray-700 font-medium py-3 rounded-lg hover:bg-gray-50 transition-colors text-sm"
              >
                詳細をメールで受け取る
              </Link>
              <p className="text-xs text-gray-400 text-center mt-3">
                ※ 応募には無料会員登録が必要です
              </p>
            </div>

            {/* Info Summary */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-4">案件情報</h2>
              <dl className="space-y-3">
                {[
                  { label: "勤務形態", value: project.workStyle },
                  { label: "勤務地", value: project.location },
                  { label: "稼働期間", value: project.duration },
                  { label: "参画開始", value: project.startDate },
                  { label: "業種", value: project.client },
                  { label: "掲載日", value: project.postedAt },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <dt className="text-gray-500 flex-shrink-0">{label}</dt>
                    <dd className="text-gray-800 font-medium text-right ml-2">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Back Link */}
        <div className="mt-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-700 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            案件一覧に戻る
          </Link>
        </div>
      </div>
    </div>
  );
}
