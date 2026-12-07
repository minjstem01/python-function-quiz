export const SHEET_URL =
  "https://script.google.com/macros/s/AKfycbyis6_Hj3A0glosx1X1FPT0CdPPgZvbid74va6p1hTW-v_s03sOP7HMzbb8SrwhdC5x6A/exec";

export interface QuizSubmissionPayload {
  name: string;
  studentId: string;
  choices: number[];
  comment: string;
}

export type SheetSubmitResponse =
  | { ok: true; correct: number; score: number }
  | { ok: false; error: string };

export async function submitQuizResult(
  payload: QuizSubmissionPayload,
): Promise<SheetSubmitResponse> {
  const response = await fetch(SHEET_URL, {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = (await response.json()) as SheetSubmitResponse;
  if (!data || typeof data.ok !== "boolean") {
    throw new Error("Invalid response format");
  }

  return data;
}
