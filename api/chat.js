const { GoogleGenAI } = require('@google/genai');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ erro: 'Método não permitido' });
  }

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const { promptUser } = req.body;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: promptUser,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            istask: { type: 'BOOLEAN' },
            message: { type: 'STRING' },
            tasks: { 
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  title: { type: 'STRING' },
                  desc: { type: 'STRING' },
                  datePre: { type: 'STRING' },
                  priority: { type: 'NUMBER' },
                },
                required: ['title', 'desc', 'datePre', 'priority'],
              },
            },
          },
          required: ['tasks'],
        },
        systemInstruction: `Você é um assistente de tarefas. Siga rigorosamente a ordem de prioridade abaixo:
          PRIORIDADE 1 (Criação de Tarefas):
          Se a mensagem do usuário contiver QUALQUER solicitação para criar, planejar, organizar ou sugerir tarefas (mesmo que contenha perguntas de cortesia no final como "pode me ajudar?", "tudo bem?", "consegue fazer isso?"):
          - Defina 'istask' como true.
          - Escreva uma confirmação amigável no campo 'message'.
          - Preencha o array 'tasks' com as tarefas.

          PRIORIDADE 2 (Conversas Gerais ou Dúvidas):
          APENAS SE NÃO houver nenhuma solicitação de criação de tarefas em todo o texto enviado:
          - Se for uma saudação, dúvida sobre como você funciona ou pergunta puramente explicativa, responda no campo 'message'.
          - Defina 'istask' como false.
          - Retorne 'tasks' como um array vazio [].
        `,
      },
    });
    res.status(200).json({ response: response.text });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Falha ao processar requisição' });
  }
}