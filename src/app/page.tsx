import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects, getFeaturedProjects } from "@/data/projects";

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const recentProjects = projects.slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary-200 bg-primary-800/60 border border-primary-700 px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              AI・DX推進に特化したフリーランス案件
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6">
              AI活用・業務効率化の<br />
              <span className="text-primary-300">上流コンサル案件</span>を<br />
              ひとつの場所で。
            </h1>
            <p className="text-lg text-primary-200 leading-relaxed mb-8 max-w-2xl">
              LLM導入・データ分析・業務設計など、企業のDX推進を担うAIコンサルタント・エンジニア向けに厳選された高単価フリーランス案件を掲載しています。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 bg-white text-primary-800 font-semibold px-6 py-3 rounded-lg hover:bg-primary-50 transition-colors"
              >
                案件を探す
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 border border-primary-400 text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary-800 transition-colors"
              >
                無料で会員登録
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="border-t border-primary-800/60 bg-primary-950/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="grid grid-cols-3 md:grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-white">120+</div>
                <div className="text-xs text-primary-300 mt-0.5">掲載案件数</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">85万</div>
                <div className="text-xs text-primary-300 mt-0.5">平均月収（万円）</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">95%</div>
                <div className="text-xs text-primary-300 mt-0.5">リモート案件率</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">注目案件</h2>
              <p className="text-sm text-gray-500 mt-1">高単価・人気の案件をピックアップ</p>
            </div>
            <Link href="/projects" className="text-sm font-medium text-primary-700 hover:text-primary-900 flex items-center gap-1">
              すべて見る
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">ご利用の流れ</h2>
            <p className="text-gray-500">最短1週間で案件参画が可能です</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "無料会員登録", desc: "スキルシートをご登録いただくだけで、案件の閲覧・応募が可能になります。" },
              { step: "02", title: "案件を検索・応募", desc: "スキル・単価・働き方で絞り込み、希望に合う案件に応募します。" },
              { step: "03", title: "担当者とのヒアリング", desc: "専任のコンサルタントが要望をヒアリングし、最適な案件をご提案します。" },
              { step: "04", title: "参画・稼働開始", desc: "クライアントとの面談を経て、スムーズに案件参画をサポートします。" },
            ].map((item) => (
              <div key={item.step} className="text-center relative">
                <div className="w-12 h-12 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">AIコンサルワークが選ばれる理由</h2>
            <p className="text-gray-500">AIコンサルタントに特化したサービス品質</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                ),
                title: "AI案件に特化",
                desc: "LLM・機械学習・RPA・業務設計など、AI・DX推進に関わる上流〜実装案件のみを厳選掲載。",
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "高単価・透明な報酬",
                desc: "月収80〜160万円の案件が中心。マージン率を開示し、不透明な中抜きは一切ありません。",
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                title: "専任サポート体制",
                desc: "AI・DXプロジェクト経験のあるコンサルタントが案件選定〜稼働中まで一貫してサポート。",
              },
            ].map((item) => (
              <div key={item.title} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <div className="w-12 h-12 bg-primary-100 text-primary-700 rounded-lg flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">新着案件</h2>
              <p className="text-sm text-gray-500 mt-1">最新の掲載案件</p>
            </div>
            <Link href="/projects" className="text-sm font-medium text-primary-700 hover:text-primary-900 flex items-center gap-1">
              すべて見る
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 bg-primary-700 text-white font-semibold px-8 py-3 rounded-lg hover:bg-primary-800 transition-colors"
            >
              すべての案件を見る（{projects.length}件）
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">まずは無料で会員登録</h2>
          <p className="text-primary-200 mb-8 leading-relaxed">
            登録は3分で完了。スキルシートを登録するだけで、すべての案件への応募が可能になります。
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-white text-primary-800 font-bold px-8 py-4 rounded-lg hover:bg-primary-50 transition-colors text-base"
          >
            無料で会員登録する
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
