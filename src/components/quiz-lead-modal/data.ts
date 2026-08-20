import { z } from "zod";
import type { Question } from "./model";

export const QUESTIONS: Question[] = [
  { id: 1, text: "She ___ to work every day.", topic: "Present Simple", options: [{ id: "a", text: "goes" }, { id: "b", text: "go" }, { id: "c", text: "going" }], correct: "a" },
  { id: 2, text: "They ___ watching a movie right now.", topic: "Present Continuous", options: [{ id: "a", text: "are" }, { id: "b", text: "is" }, { id: "c", text: "be" }], correct: "a" },
  { id: 3, text: "I ___ already finished my homework.", topic: "Present Perfect", options: [{ id: "a", text: "have" }, { id: "b", text: "has" }, { id: "c", text: "had" }], correct: "a" },
  { id: 4, text: "Yesterday we ___ to the park.", topic: "Past Simple", options: [{ id: "a", text: "went" }, { id: "b", text: "go" }, { id: "c", text: "gone" }], correct: "a" },
  { id: 5, text: "When I was a child, I ___ football every weekend.", topic: "Past Continuous / habits", options: [{ id: "a", text: "played" }, { id: "b", text: "play" }, { id: "c", text: "playing" }], correct: "a" },
  { id: 6, text: "Tomorrow we ___ visit our friends.", topic: "Future forms", options: [{ id: "a", text: "are going to" }, { id: "b", text: "goes to" }, { id: "c", text: "going" }], correct: "a" },
  { id: 7, text: "There isn't ___ milk in the fridge.", topic: "Quantifiers", options: [{ id: "a", text: "any" }, { id: "b", text: "some" }, { id: "c", text: "many" }], correct: "a" },
  { id: 8, text: "If it rains, we ___ at home.", topic: "Conditionals", options: [{ id: "a", text: "will stay" }, { id: "b", text: "stay" }, { id: "c", text: "stayed" }], correct: "a" },
  { id: 9, text: "This book is ___ than that one.", topic: "Comparatives", options: [{ id: "a", text: "more interesting" }, { id: "b", text: "interestinger" }, { id: "c", text: "most interesting" }], correct: "a" },
  { id: 10, text: "He asked me where I ___.", topic: "Reported speech", options: [{ id: "a", text: "lived" }, { id: "b", text: "live" }, { id: "c", text: "living" }], correct: "a" },
];

export const formSchema = z.object({
  name: z.string().trim().min(1, "Введите имя").max(100),
  contact: z.string().trim().min(1, "Введите контакт").max(200),
});

export function getLevel(score: number): string {
  if (score <= 1) return "Pre-A1";
  if (score <= 3) return "A1";
  if (score <= 5) return "A2";
  if (score <= 7) return "B1";
  if (score <= 9) return "B2";
  return "B2+";
}

export function getTip(level: string): string {
  switch (level) {
    case "Pre-A1":
      return "Начни с базы: to be / to have, Present Simple, короткие фразы и базовый словарный запас. Регулярная практика на коротких диалогах даст быстрый рост.";
    case "A1":
      return "Ты уже можешь строить простые фразы. Дальше важно закрепить Present Simple/Continuous, артикли (a/an/the) и базовые предлоги, чтобы говорить увереннее.";
    case "A2":
      return "Ты уже можешь объясниться в простых ситуациях. Но пока не хватает точности: чаще всего путаются Past Simple и Present Perfect, quantifiers и порядок слов. Эти темы стоит прокачать в первую очередь.";
    case "B1":
      return "Хороший рабочий уровень. Следующий шаг — прокачать conditionals, reported speech и точность лексики, чтобы звучать естественно в реальном разговоре.";
    case "B2":
      return "Сильный уровень. Для перехода выше фокусируйся на естественности: устойчивые выражения, сложные времена и гибкость речи в сложных контекстах.";
    default:
      return "Отличный результат. Дальше — движение к C1: сложные структуры, академическая и профессиональная лексика, живая разговорная практика с обратной связью.";
  }
}

export function getLevelDescription(level: string): { title: string; description: string } {
  switch (level) {
    case "Pre-A1":
      return {
        title: "Pre-A1 (0-1)",
        description:
          "Ты только начинаешь путь в английском. Пока комфортнее всего с отдельными словами, базовыми конструкциями и очень простыми фразами.",
      };
    case "A1":
      return {
        title: "A1 (2-3)",
        description:
          "Ты понимаешь и строишь простые фразы на знакомые темы: о себе, семье, работе и повседневных ситуациях. Для уверенности нужно расширять базовую грамматику и словарь.",
      };
    case "A2":
      return {
        title: "A2 (4-5)",
        description:
          "Ты уже можешь говорить о прошлом и настоящем, объясниться в простых ситуациях и поддержать базовый разговор. В целом тебя понимают, даже если пока есть ошибки.",
      };
    case "B1":
      return {
        title: "B1 (6-7)",
        description:
          "У тебя уже рабочий разговорный уровень. Ты способен обсуждать знакомые темы, описывать опыт и планы, а также понимать основную мысль живой речи и текстов.",
      };
    case "B2":
      return {
        title: "B2 (8-9)",
        description:
          "Ты уверенно общаешься на большинство бытовых и рабочих тем, понимаешь сложные тексты и можешь аргументировать свою точку зрения. Речь уже достаточно гибкая и естественная.",
      };
    default:
      return {
        title: "B2+ (10)",
        description:
          "Очень сильный результат. Ты свободно используешь сложные конструкции, хорошо понимаешь контекст и можешь говорить почти без заметных ограничений в обычном общении.",
      };
  }
}

export function getPersonalRecommendations(
  level: string,
  wrongTopics: string[],
  nextLevel: string | null,
): string[] {
  const priorityTopics = wrongTopics.slice(0, 3);
  const focusText = priorityTopics.length > 0
    ? priorityTopics.join(", ")
    : "ключевые темы текущего уровня";
  const recommendations: string[] = [
    `Твой главный фокус сейчас: ${focusText}.`,
    "Сначала закрепи правила, затем отработай их на коротких устных примерах и мини-диалогах.",
  ];

  if (nextLevel) {
    recommendations.push(`Чтобы быстрее перейти на уровень ${nextLevel}, добавь регулярную практику с разбором ошибок и повторением слабых тем.`);
  } else if (level === "B2+") {
    recommendations.push("Чтобы расти дальше к C1, добавь сложные тексты, активную лексику и разговорную практику на абстрактные темы.");
  } else {
    recommendations.push("Чтобы расти быстрее, совмещай грамматику, аудирование и разговорную практику минимум 3-4 раза в неделю.");
  }

  return recommendations;
}

export function shuffleArray<T>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}
