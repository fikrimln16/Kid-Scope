"use client";

import { useAssessment } from "@/context/assessment-context";

import { classifyChild } from "@/lib/classification";

export default function ResultPage() {
  const { answers } = useAssessment();

  const result = classifyChild(answers);

  return (
    <div className="mx-auto max-w-5xl p-5">
      <div
        className={`rounded-[36px] bg-gradient-to-r ${result.color} p-10 text-center text-white`}
      >
        <div className="mb-4 text-7xl">{result.emoji}</div>

        <h1 className="text-5xl font-bold">{result.title}</h1>
      </div>

      <div className="mt-8 rounded-[28px] bg-white p-6 shadow">
        <h2 className="mb-4 text-2xl font-bold">Rekomendasi</h2>

        <ul className="space-y-2">
          <li>✅ Berikan aktivitas belajar yang menyenangkan.</li>
          <li>✅ Dorong anak untuk berinteraksi dengan teman.</li>
          <li>✅ Latih kemampuan komunikasi setiap hari.</li>
        </ul>
      </div>
    </div>
  );
}
