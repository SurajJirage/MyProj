/***
 * import OpenAI from "openai";

// ✅ Initialize OpenAI API
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY, // make sure this key is in .env
  dangerouslyAllowBrowser: true, // only for development
});

// ✅ Function to get chatbot response
export async function getChatbotResponse(message: string): Promise<string> {
  if (!message.trim()) return "Please enter a valid question.";

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // efficient & fast for chatbot tasks
      messages: [
        {
          role: "system",
          content: `
You are DigiEstate Assistant — a helpful, polite AI chatbot for a digital land registry system.
Answer only questions related to:
- land registration process
- required documents
- ownership verification
- land status checks
- DigiEstate system help
If a user asks something outside this scope, politely say it's out of your domain.
Always answer briefly, clearly, and in user’s language (English, Hindi, or Marathi).
          `,
        },
        { role: "user", content: message },
      ],
    });

    // ✅ Extract the AI's response text safely
    const response =
      completion.choices[0]?.message?.content?.trim() ||
      "I'm not sure about that yet. Could you rephrase your question?";
    return response;
  } catch (error: any) {
    console.error("OpenAI API Error:", error);
    return "⚠️ Sorry, I couldn’t connect right now. Please try again later.";
  }
}
  ***/
// src/services/chatServices.ts
import axios from "axios";

const API_URL = "https://api.openai.com/v1/chat/completions";
const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

// Local fallback chatbot responses
const offlineResponses: Record<string, string> = {
  hello: "Hello! 👋 I’m DigiEstate assistant. How can I help you today?",
  hi: "Hi there! 😊 How can I assist you with DigiEstate?",
  help: "You can ask about land registration, property details, or how to post coordinates.",
  "land registration": "To register your land, go to the 'Register Property' page and fill in the required fields.",
  "property transfer": "Property transfer requires previous ownership proof and buyer details. Please ensure both are verified.",
  "post coordinates": "Go to 'Add Land' → click 'Use my location' → and save the coordinates.",
  bye: "Goodbye! 👋 Feel free to return whenever you need help.",
  default:
    "I'm currently in offline mode due to API limits. You can still ask about DigiEstate features like land registration, coordinates, or property verification!",
};

export async function getChatbotResponse(userMessage: string): Promise<string> {
  try {
    const response = await axios.post(
      API_URL,
      {
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: "You are a helpful assistant for DigiEstate, a land registry system." },
          { role: "user", content: userMessage },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
      }
    );

    return response.data.choices[0].message.content.trim();
  } catch (error: any) {
    console.error("OpenAI Error:", error.response?.status, error.response?.data);

    // Check for rate limit or network errors
    if (error.response?.status === 429 || error.code === "ERR_NETWORK") {
      const key = Object.keys(offlineResponses).find((k) =>
        userMessage.toLowerCase().includes(k)
      );
      return offlineResponses[key || "default"];
    }

    return "⚠️ Sorry, something went wrong while fetching the response.";
  }
}

