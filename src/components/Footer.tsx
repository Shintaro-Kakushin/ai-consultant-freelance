import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-primary-600 rounded-md flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" />
                </svg>
              </div>
              <span className="text-white font-bold text-lg">AIコンサルワーク</span>
            </div>
            <p className="text-sm leading-relaxed">
              AIを活用した業務効率化・DX推進に特化したフリーランス向け案件プラットフォームです。高単価・高品質な案件を厳選してご紹介します。
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4">サービス</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/projects" className="hover:text-white transition-colors">案件を探す</Link></li>
              <li><Link href="/register" className="hover:text-white transition-colors">会員登録（無料）</Link></li>
              <li><Link href="/login" className="hover:text-white transition-colors">ログイン</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-semibold mb-4">会社情報</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">会社概要</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">利用規約</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">プライバシーポリシー</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">お問い合わせ</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-xs text-center text-gray-600">
          © 2026 AIコンサルワーク. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
