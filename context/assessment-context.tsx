"use client";

import { createContext, useContext, useState } from "react";

const AssessmentContext = createContext<any>(null);

export function AssessmentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [answers, setAnswers] = useState<any[]>([]);

  return (
    <AssessmentContext.Provider
      value={{
        answers,
        setAnswers,
      }}
    >
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  return useContext(AssessmentContext);
}
