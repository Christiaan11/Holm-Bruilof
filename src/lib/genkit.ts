import { genkit } from "genkit";
import { googleAI, gemini15Flash } from "@genkit-ai/googleai";

const ai = genkit({
  plugins: [googleAI()],
  model: gemini15Flash,
});

export async function generateConfirmationEmail(
  familyName: string,
  guestSummary: string
): Promise<string> {
  const { text } = await ai.generate({
    prompt: `Jy is 'n vriendelike troue-assistent. Skryf 'n kort, hartlike bevestigings-e-pos in Afrikaans vir die ${familyName} familie.
    Hier is die opsomming van hulle RSVP: ${guestSummary}
    Die troue is van Christiaan & Deoné op 18 April 2026 by Greenleaves, Hartbeespoort.
    Hou dit kort (3-4 sinne), warm en vriendelik. Moenie die onderwerp-lyn insluit nie, net die e-pos liggaam.`,
  });
  return text;
}
