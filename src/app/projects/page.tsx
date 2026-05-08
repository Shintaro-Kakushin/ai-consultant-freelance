"use client";

import { useState, useMemo } from "react";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import type { WorkStyle } from "@/data/projects";

const WORK_STYLES: WorkStyle[] = ["リモート", "常駐", "ハイブリッド"];
const ALL_SKILLS = Array.from(
  new Set(projects.flatMap((p) => p.skills))
).sort();

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWorkStyle, setSelectedWorkStyle] = useState<WorkStyle | "">("");
  const [selectedSkill, setSelectedSkill] = useState("");
  const [minFee, setMinFee] = useState("");
  const [sortBy, setSortBy] = useState<"postedAt" | "feeHigh" | "feeLow">("postedAt");

  const filtered = useMemo(() => {
    let result = [...projects];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.skills.some((s) => s.toLowerCase().includes(q)) ||
          p.client.toLowerCase().includes(q)
      );
    }

    if (selectedWorkStyle) {
      result = result.filter((p) => p.workStyle === selectedWorkStyle);
    }

    if (selectedSkill) {
      result = result.filter((p) => p.skills.includes(selectedSkill));
    }

    if (minFee) {
      const min = parseInt(minFee);
      result = result.filter((p) => p.monthlyFee.max >= min);
    }

    result.sort((a, b) => {
      if (sortBy === "postedAt") return b.postedAt.localeCompare(a.postedAt);
      if (sortBy === "feeHigh") return b.monthlyFee.max - a.monthlyFee.max;
      if (sortBy === "feeLow") return a.monthlyFee.min - b.monthlyFee.min;
      return 0;
    });

    return result;
  }, [searchQuery, selectedWorkStyle, selectedSkill, minFee, sortBy]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedWorkStyle("");
    setSelectedSkill("");
    setMinFee("");
    setSortBy("postedAt");
  };

  const hasActiveFilters =
    searchQuery || selectedWorkStyle || selectedSkill || minFee;

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">案件一覧</h1>
          <p className="text-sm text-gray-500">
            AI・DX推進に特化したフリーランス案件 {projects.length}件掲載中
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white border border-gray-200 rounded-xl p-5 sticky top-20">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900">絞り込み</h2>
                {hasActiveFilters && (
                  <button
                    onClick={resetFilters}
                    className="text-xs text-primary-600 hover:text-primary-800"
                  >
                    リセット
                  </button>
                )}
              </div>

              {/* Search */}
              <div className="mb-5">
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  キーワード
                </label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="スキル、業種、キーワード"
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Work Style */}
              <div className="mb-5">
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  勤務形態
                </label>
                <div className="space-y-2">
                  {WORK_STYLES.map((style) => (
                    <label key={style} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="workStyle"
                        value={style}
                        checked={selectedWorkStyle === style}
                        onChange={() =>
                          setSelectedWorkStyle(
                            selectedWorkStyle === style ? "" : style
                          )
                        }
                        className="text-primary-600"
                      />
                      <span className="text-sm text-gray-700">{style}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Skill */}
              <div className="mb-5">
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  スキル
                </label>
                <select
                  value={selectedSkill}
                  onChange={(e) => setSelectedSkill(e.target.value)}
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
                >
                  <option value="">すべて</option>
                  {ALL_SKILLS.map((skill) => (
                    <option key={skill} value={skill}>
                      {skill}
                    </option>
                  ))}
                </select>
              </div>

              {/* Min Fee */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  最低月収（万円）
                </label>
                <select
                  value={minFee}
                  onChange={(e) => setMinFee(e.target.value)}
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
                >
                  <option value="">指定しない</option>
                  <option value="80">80万円以上</option>
                  <option value="90">90万円以上</option>
                  <option value="100">100万円以上</option>
                  <option value="120">120万円以上</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Sort & Count */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-gray-900">{filtered.length}</span>件の案件
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
              >
                <option value="postedAt">掲載日順</option>
                <option value="feeHigh">月収の高い順</option>
                <option value="feeLow">月収の低い順</option>
              </select>
            </div>

            {filtered.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
                <svg className="w-12 h-12 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-500 mb-4">条件に一致する案件が見つかりませんでした</p>
                <button
                  onClick={resetFilters}
                  className="text-sm text-primary-600 hover:text-primary-800 font-medium"
                >
                  絞り込みをリセット
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                {filtered.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
