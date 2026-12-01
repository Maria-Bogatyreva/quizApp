export interface Specialization {
  id: number;
  title: string;
}

export interface SpecializationResponse {
  data: Specialization[];
  page: string;
  limit: string;
  total: string;
}

interface Skill {
  id: number;
  title: string;
  imageSrc: string | null;
}

// Тип вопроса для _деталки_ Вопроса
export interface Question {
  id: number;
  complexity: number;
  title: string;
  rate: number;
  shortAnswer: string;
  description: string;
  imageSrc: string | null;
  longAnswer: string;
  questionSkills: Skill[];
}

export interface QuestionResponse {
  questions: Question[];
}


type PickAndAdd<T, K extends keyof T, U extends Record<string, boolean | null>> =
  Omit<Pick<T, K>, keyof U> & U;

export type QuizQuestion = PickAndAdd<Question, 'id' | 'title' | 'imageSrc' | 'shortAnswer' | 'questionSkills', { answer: boolean | null }>



