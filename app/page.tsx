"use client";

import Link from "next/link";

import { Brain, Sparkles, Trophy } from "lucide-react";

export default function Page() {
  return (
    <div className="min-h-screen p-5 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[36px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-8 text-white">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles size={18} />
            Selamat Datang
          </div>

          <h1 className="mb-3 text-5xl font-bold">KidScope 🌈</h1>

          <p className="mb-6 max-w-lg text-lg text-white/90">
            Temukan potensi terbaik anak melalui assessment interaktif yang
            menyenangkan.
          </p>

          <Link
            href="/assessment"
            className="inline-flex items-center rounded-2xl bg-white px-6 py-4 font-semibold text-indigo-600"
          >
            Mulai Assessment
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-[28px] bg-white p-6 shadow">
            <Brain className="mb-3 text-indigo-500" />
            <h3 className="font-bold">10 Pertanyaan</h3>
            <p className="text-sm text-gray-500">Assessment sederhana</p>
          </div>

          <div className="rounded-[28px] bg-white p-6 shadow">
            <Trophy className="mb-3 text-yellow-500" />
            <h3 className="font-bold">Hasil Instan</h3>
            <p className="text-sm text-gray-500">Langsung dapat klasifikasi</p>
          </div>

          <div className="rounded-[28px] bg-white p-6 shadow">
            <Sparkles className="mb-3 text-pink-500" />
            <h3 className="font-bold">Rekomendasi</h3>
            <p className="text-sm text-gray-500">Tips pengembangan anak</p>
          </div>
        </div>
      </div>
    </div>
  );
}
