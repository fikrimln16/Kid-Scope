"use client";

import { questions } from "@/data/questions";
import { useAssessment } from "@/context/assessment-context";

import { useRouter } from "next/navigation";

export default function AssessmentPage() {
  const { answers, setAnswers } = useAssessment();

  const router = useRouter();

  const handleAnswer = (
    questionId: number,
    category: string,
    score: number,
  ) => {
    const alreadyAnswered = answers.find(
      (answer: any) => answer.questionId === questionId,
    );

    if (alreadyAnswered) return;

    setAnswers([
      ...answers,
      {
        questionId,
        category,
        score,
      },
    ]);
  };

  const getSelectedAnswer = (questionId: number) => {
    return answers.find((answer: any) => answer.questionId === questionId);
  };

  return (
    <div className="mx-auto max-w-4xl p-5">
      <h1 className="mb-8 text-center text-4xl font-bold">🦁 Assessment</h1>

      <div className="space-y-6">
        {questions.map((question) => {
          const selected = getSelectedAnswer(question.id);

          return (
            <div
              key={question.id}
              className="rounded-[28px] bg-white p-6 shadow"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
                  {question.id}
                </div>

                <h2 className="text-lg font-semibold">{question.question}</h2>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {[
                  {
                    label: "😔 Tidak Pernah",
                    value: 1,
                  },
                  {
                    label: "😐 Kadang",
                    value: 2,
                  },
                  {
                    label: "🙂 Sering",
                    value: 3,
                  },
                  {
                    label: "😀 Selalu",
                    value: 4,
                  },
                ].map((option) => {
                  const isSelected = selected?.score === option.value;

                  const isDisabled = !!selected;

                  return (
                    <button
                      key={option.value}
                      disabled={isDisabled}
                      onClick={() =>
                        handleAnswer(
                          question.id,
                          question.category,
                          option.value,
                        )
                      }
                      className={`
                        rounded-2xl border p-4 text-left transition-all

                        ${
                          isSelected
                            ? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200"
                            : "border-gray-200 bg-white"
                        }

                        ${
                          !isDisabled
                            ? "hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg"
                            : ""
                        }

                        ${isDisabled && !isSelected ? "opacity-50" : ""}
                      `}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option.label}</span>

                        {isSelected && <span className="text-lg">✅</span>}
                      </div>
                    </button>
                  );
                })}
              </div>

              {selected && (
                <div className="mt-4 rounded-2xl bg-green-50 p-3 text-sm font-medium text-green-700">
                  Jawaban dipilih:{" "}
                  {
                    [
                      "",
                      "😔 Tidak Pernah",
                      "😐 Kadang",
                      "🙂 Sering",
                      "😀 Selalu",
                    ][selected.score]
                  }
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        disabled={answers.length !== questions.length}
        onClick={() => router.push("/result")}
        className={`
          mt-8 w-full rounded-2xl py-4 font-semibold text-white transition

          ${
            answers.length === questions.length
              ? "bg-indigo-500 hover:bg-indigo-600"
              : "cursor-not-allowed bg-gray-300"
          }
        `}
      >
        {answers.length}/{questions.length} Soal Terjawab
      </button>
    </div>
  );
}
