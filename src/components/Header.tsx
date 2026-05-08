"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-700 rounded-md flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              AI<span className="text-primary-700">コンサル</span>ワーク
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/projects" className="text-sm font-medium text-gray-600 hover:text-primary-700 transition-colors">
              案件を探す
            </Link>
            <Link href="/#how-it-works" className="text-sm font-medium text-gray-600 hover:text-primary-700 transition-colors">
              ご利用の流れ
            </Link>
            <Link href="/#features" className="text-sm font-medium text-gray-600 hover:text-primary-700 transition-colors">
              特徴・強み
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-gray-700 border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors"
            >
              ログイン
            </Link>
            <Link
              href="/register"
              className="text-sm font-medium text-white bg-primary-700 px-4 py-2 rounded-md hover:bg-primary-800 transition-colors"
            >
              無料で会員登録
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-500 hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="メニューを開く"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-3">
            <Link href="/projects" className="block px-2 py-2 text-sm font-medium text-gray-700 hover:text-primary-700" onClick={() => setIsMenuOpen(false)}>
              案件を探す
            </Link>
            <Link href="/#how-it-works" className="block px-2 py-2 text-sm font-medium text-gray-700 hover:text-primary-700" onClick={() => setIsMenuOpen(false)}>
              ご利用の流れ
            </Link>
            <Link href="/#features" className="block px-2 py-2 text-sm font-medium text-gray-700 hover:text-primary-700" onClick={() => setIsMenuOpen(false)}>
              特徴・強み
            </Link>
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              <Link href="/login" className="block text-center text-sm font-medium text-gray-700 border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>
                ログイン
              </Link>
              <Link href="/register" className="block text-center text-sm font-medium text-white bg-primary-700 px-4 py-2 rounded-md hover:bg-primary-800" onClick={() => setIsMenuOpen(false)}>
                無料で会員登録
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
