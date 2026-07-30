import { askMascot } from "@/lib/rag";

const MAX_QUESTION_LENGTH = 2_000;

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "O corpo da requisição deve ser um JSON válido." },
      { status: 400 },
    );
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("question" in body) ||
    typeof body.question !== "string"
  ) {
    return Response.json(
      { error: "Envie o campo question como texto." },
      { status: 400 },
    );
  }

  const question = body.question.trim();

  if (!question) {
    return Response.json(
      { error: "A pergunta não pode estar vazia." },
      { status: 400 },
    );
  }

  if (question.length > MAX_QUESTION_LENGTH) {
    return Response.json(
      {
        error: `A pergunta deve ter no máximo ${MAX_QUESTION_LENGTH} caracteres.`,
      },
      { status: 400 },
    );
  }

  try {
    const answer = await askMascot(question);
    return Response.json({ answer });
  } catch (error) {
    console.error("Erro ao gerar a resposta do mascote:", error);

    return Response.json(
      { error: "Não foi possível consultar o assistente agora." },
      { status: 500 },
    );
  }
}
