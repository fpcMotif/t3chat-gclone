
import { GoogleGenAI, Chat } from '@google/genai';

let ai: GoogleGenAI | null = null;

const getAI = () => {
    if (!ai) {
        if (!process.env.API_KEY) {
            console.error("API_KEY environment variable not set.");
            // In a real app, you might want to throw an error or handle this more gracefully.
            // For this example, we'll proceed, but API calls will fail.
            return null;
        }
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
}


export async function* sendMessageStream(
  message: string,
  chatRef: React.MutableRefObject<Chat | null>
): AsyncGenerator<string, void, unknown> {
  const genAI = getAI();
  if(!genAI) {
    yield "Gemini API key not configured. Please set the API_KEY environment variable.";
    return;
  }

  if (!chatRef.current) {
    chatRef.current = genAI.chats.create({
      model: 'gemini-2.5-flash',
    });
  }

  try {
    const result = await chatRef.current.sendMessageStream({ message });
    for await (const chunk of result) {
      yield chunk.text;
    }
  } catch (error) {
    console.error("Error in sendMessageStream:", error);
    yield "There was an error processing your request.";
  }
}
