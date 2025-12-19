
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function optimizeJobDescription(jobTitle: string, rawDescription: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `તમે એક ફેક્ટરી માલિક છો જે ગુજરાતીમાં નોકરીની જાહેરાત આપી રહ્યા છો. આ માહિતીને ટૂંકી, સચોટ અને આકર્ષક બનાવો (ન્યૂઝપેપર સ્ટાઇલમાં). 
      કામનું નામ: ${jobTitle}
      વધારે માહિતી: ${rawDescription}
      
      ફોર્મેટ: ફક્ત 2-3 વાક્ય અને મુખ્ય મુદ્દાઓ.`,
      config: {
        maxOutputTokens: 200,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini optimization error:", error);
    return rawDescription;
  }
}
