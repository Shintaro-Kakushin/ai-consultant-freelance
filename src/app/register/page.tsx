"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      setStep(2);
    } else {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white border border-gray-200 rounded-2xl p-10 max-w-md w-full text-center shadow-sm">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">会員登録が完了しました！</h1>
          <p className="text-sm text-gray-500 mb-8 leading-relaxed">
            ご登録いただいたメールアドレスに確認メールをお送りしました。メールをご確認の上、ログインしてください。
          </p>
          <Link
            href="/projects"
            className="block w-full text-center bg-primary-700 text-white font-semibold py-3 rounded-lg hover:bg-primary-800 transition-colors"
          >
            案件を探す
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-1.5 text-primary-700 font-bold text-xl mb-6">
            <div className="w-7 h-7 bg-primary-700 rounded-md flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" />
              </svg>
            </div>
            AIコンサルワーク
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">無料会員登録</h1>
          <p className="text-sm text-gray-500">登録は3分で完了します</p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-3 mb-8">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${s <= step ? "bg-primary-700 text-white" : "bg-gray-200 text-gray-500"}`}>
                {s < step ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : s}
              </div>
              <span className={`text-sm ${s === step ? "font-semibold text-gray-900" : "text-gray-400"}`}>
                {s === 1 ? "基本情報" : "スキル情報"}
              </span>
              {s < 2 && <div className="w-8 h-px bg-gray-300" />}
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            {step === 1 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      姓 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="山田"
                      className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      名 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="太郎"
                      className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    メールアドレス <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    パスワード <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="8文字以上"
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    電話番号
                  </label>
                  <input
                    type="tel"
                    placeholder="090-1234-5678"
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    主なスキル・経験領域 <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {["LLM・生成AI", "機械学習", "データ分析", "業務設計", "Python", "プロジェクトマネジメント", "RPA", "クラウド（AWS/GCP/Azure）"].map((skill) => (
                      <label key={skill} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                        <input type="checkbox" className="rounded text-primary-600 border-gray-300" />
                        {skill}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    フリーランス経験
                  </label>
                  <select className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                    <option value="">選択してください</option>
                    <option>未経験（初めて）</option>
                    <option>1年未満</option>
                    <option>1〜3年</option>
                    <option>3年以上</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    希望月収（万円）
                  </label>
                  <select className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white">
                    <option value="">選択してください</option>
                    <option>80万円〜</option>
                    <option>90万円〜</option>
                    <option>100万円〜</option>
                    <option>120万円〜</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    希望勤務形態
                  </label>
                  <div className="flex gap-4">
                    {["リモート", "ハイブリッド", "常駐"].map((s) => (
                      <label key={s} className="flex items-center gap-1.5 text-sm text-gray-700 cursor-pointer">
                        <input type="checkbox" className="rounded text-primary-600 border-gray-300" />
                        {s}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="text-xs text-gray-400 bg-gray-50 rounded-lg p-3">
                  登録することで、<Link href="#" className="text-primary-600 hover:underline">利用規約</Link>および<Link href="#" className="text-primary-600 hover:underline">プライバシーポリシー</Link>に同意したものとみなされます。
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full bg-primary-700 text-white font-semibold py-3 rounded-lg hover:bg-primary-800 transition-colors"
            >
              {step === 1 ? "次へ進む" : "会員登録を完了する"}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          すでにアカウントをお持ちの方は{" "}
          <Link href="/login" className="text-primary-600 hover:text-primary-800 font-medium">
            ログイン
          </Link>
        </p>
      </div>
    </div>
  );
}
