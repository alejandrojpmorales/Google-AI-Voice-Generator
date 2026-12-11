import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Use body-parser for incoming requests
  app.use(express.json({ limit: "15mb" }));
  app.use(express.urlencoded({ extended: true, limit: "15mb" }));

  // Initialize the Gemini SDK client
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });

  // API Route: Generate a high-impact, emotional & urgent UNICEF fundraising script
  app.post("/api/generate-script", async (req, res) => {
    try {
      const { objective, tone, duration, accent, register } = req.body;

      const prompt = `Act como un redactor creativo experto en publicidad social y campañas de recaudación de fondos de UNICEF. 
Tu tarea es escribir un script de anuncio de video de alta conversión, de estilo periodístico, pero cargado de emotividad, empatía y sentido de urgencia extrema.

Configuraciones requeridas:
- Objetivo del video/Campaña: ${objective || "General fundraising for children emergencies"}
- Tono o Enfoque emocional: ${tone || "Solemne y Dramático / Solemn and Dramatic"}
- Duración estimada del anuncio: ${duration || "30 segundos"} (Aproximadamente ${duration === "15s" ? "35 palabras / words" : duration === "30s" ? "75 palabras / words" : "150 palabras / words"})
- Acento / Variedad regional (Accent / Regional variety): ${accent || "American English"}
- Registro lingüístico / Nivel de formalidad (formality register): ${register || "refined"} (Options: "vernacular" - colloquial, warm, familiar; "refined" - polished, cultured, eloquent; "formal" - solemn, serious, institutional)

PAUTAS DE REGISTRO LINGÜÍSTICO (REGISTER GUIDELINES):
1. Si el registro solicitado es "vernacular": utiliza contracciones naturales, modismos cotidianos de la región, un estilo muy cercano, de calle, familiar y de confianza, manteniendo el respeto humanitario.
2. Si el registro solicitado es "refined": utiliza un vocabulario culto, pulido, elegante, sumamente elocuente y fluido, ideal para un narrador profesional expresivo.
3. Si el registro solicitado es "formal": utiliza un vocabulario solemne, protocolario, serio, respetuoso y estrictamente institucional, adecuado para anuncios oficiales y comunicados de prensa.

PAUTAS IDIOMÁTICAS IMPORTANTES (LANGUAGE GUIDELINES):
Si el acento seleccionado es una variante de INGLÉS ("American English", "British English", "Indian English"):
1. El script DEBE estar escrito COMPLETAMENTE EN INGLÉS.
2. Utiliza la variante dialectal correcta:
   - "American English": Ortografía y vocabulario estándar de EE.UU.
   - "British English": Ortografía y vocabulario del Reino Unido (ej. "programme", "favour", "mobile", "tap", "towards").
   - "Indian English": Vocabulario y estructura de inglés de la India, respetuoso, formal y expresivo.

Si el acento seleccionado es una variante de ESPAÑOL ("Colombian Spanish", "Chilean Spanish", "Mexican Spanish", "Rioplatense Spanish", "Peruvian Spanish", "Ecuadorian Spanish", o cualquier variante hispana):
1. El script DEBE estar escrito COMPLETAMENTE EN ESPAÑOL.
2. Adapta la conjugación y vocabulario al acento local:
   - "Colombian Spanish": Uso de "ustedes" o "tú" cálido y respetuoso, términos típicos colombianos claros.
   - "Chilean Spanish": Uso de "ustedes", ritmo dinámico, vocabulario chileno comprensible ("niños", "ayúdenlos", "ahora ya").
   - "Mexican Spanish": Uso de "ustedes", "niños", "ayúdenlos", "tienen la oportunidad", "ahora mismo".
   - "Rioplatense Spanish": Uso de "vos" (voseo argentino/uruguayo, ej. "ayudalos", "tenés", "entrá", "doná", "chicos").
   - "Peruvian Spanish": Uso de "ustedes", "niños", "apóyenlos", "tienen la oportunidad".
   - "Ecuadorian Spanish": Uso de "ustedes", "niños", "ayúdenlos", "colaboren hoy".

Si el acento seleccionado es una variante de PORTUGUÉS ("Portuguese (Brazil)" o "Portuguese (Portugal)"):
1. El script DEBE estar escrito COMPLETAMENTE EN PORTUGUÉS.
2. Utiliza la variante dialectal, ortografía y construcciones gramaticales exactas:
   - "Portuguese (Brazil)": Português do Brasil, natural e expressivo (ex.: "você", "crianças", "ajude agora", "faça sua doação", "salvar vidas", próclise natural do português brasileiro).
   - "Portuguese (Portugal)": Português Europeu (de Portugal), autêntico (ex.: "crianças", "ajude-as" ou "ajuda-as", "faça o seu donativo", "junte-se a nós", uso autêntico de ênclise e vocabulário de Portugal, sem brasileirismos).

Pautas creativas generales:
1. Impacto inmediato: Comienza con un dato, hecho, o frase directa que exponga una realidad urgente.
2. Conexión emocional profunda: Evita el lenguaje clínico frío. Transmite la vulnerabilidad humana del niño.
3. Llamado a la acción (CTA) urgente: Debe instar a donar inmediatamente en el sitio oficial "unicef.org" con un tono de "cada segundo cuenta".

Formato de respuesta:
Devuelve un JSON estrictamente con la siguiente estructura (los campos analysis de respuesta deben estar en INGLÉS para que coincidan con la interfaz traducida):
{
  "script": "El texto definitivo que será leído por el locutor. No incluyas acotaciones de escena aquí, solo el texto a narrar por la voz en off.",
  "analysis": {
    "wordCount": 123,
    "estimatedDurationSeconds": 30,
    "emphasisWords": ["word1", "word2", "word3"],
    "emotionsHeatmap": "Description of emotional progression in English, e.g. Painful opening -> Hope through action -> High urgency CTA",
    "breathingMarkers": "Suggestions of breathing pauses in English."
  }
}`;

      console.log(`[Script Gen] Generando script para objetivo: "${objective}", acento: "${accent}"`);

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      if (!response.text) {
        throw new Error("No se obtuvo una respuesta válida del modelo creativo.");
      }

      const data = JSON.parse(response.text.trim());
      res.json(data);
    } catch (error: any) {
      console.error("Error al generar script:", error);
      res.status(500).json({ error: error.message || "Error interno al generar el script." });
    }
  });

  // API Route: Analyze an existing script and generate a Voiceover Guide
  app.post("/api/analyze-script", async (req, res) => {
    try {
      const { script, accent, register, tone } = req.body;
      if (!script) {
        return res.status(400).json({ error: "El script es requerido para el análisis." });
      }

      const prompt = `Act como un director de locución profesional para UNICEF y un analista experto de comunicación de voz en off.
Analiza detenidamente el siguiente guion que se leerá en off para una campaña de UNICEF.

Guion a analizar:
"${script}"

Configuraciones del audio:
- Acento / Variedad: ${accent || "American English"}
- Registro lingüístico: ${register || "refined"}
- Tono o Enfoque emocional: ${tone || "Solemne y Dramático"}

Por favor, analiza el guion y proporciona el análisis técnico en formato JSON con la siguiente estructura exacta (la respuesta debe ser en inglés para que coincida con la interfaz de usuario):
{
  "wordCount": 123,
  "estimatedDurationSeconds": 30,
  "emphasisWords": ["word1", "word2", "word3"],
  "emotionsHeatmap": "Description of the emotional curve / heatmap of the script (e.g. 'Opens with high urgency and shock, shifts to deep empathy, and ends with an empowering call to action').",
  "breathingMarkers": "Specific instructions on breathing, pausing, and cadence suitable for the speaker (e.g. 'Take a deep breath after \"lives\". Pause for 1.5s at the exclamation mark to let the reality sink in')."
}`;

      console.log(`[Script Analyze] Analizando guion...`);

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      if (!response.text) {
        throw new Error("No se obtuvo una respuesta válida del modelo de análisis.");
      }

      const data = JSON.parse(response.text.trim());
      res.json(data);
    } catch (error: any) {
      console.error("Error al analizar script:", error);
      res.status(500).json({ error: error.message || "Error interno al analizar el guion." });
    }
  });

  // API Route: Adapt an existing script to another accent
  app.post("/api/adapt-script", async (req, res) => {
    try {
      const { originalScript, accent, register } = req.body;
      if (!originalScript) {
        return res.status(400).json({ error: "El script original es requerido." });
      }

      const prompt = `Toma el siguiente guion de anuncio y adáptalo para que suene 100% natural, nativo y fluido en el acento o idioma seleccionado: "${accent}".
Si el idioma de origen del guion es diferente al del acento destino (por ejemplo, entre Español, Inglés y Portugués), TRADÚCELO y luego ADÁPTALO para conservar la máxima emotividad, urgencia y sentido de llamado a la acción de UNICEF en el idioma destino.
Conserva intacto el significado, el sentido de urgencia, la carga emocional y el llamado a la acción, pero modifica los pronombres, conjugaciones verbales y vocabulario regional para que coincidan con la variante elegida y el registro lingüístico seleccionado.

Nivel de formalidad / Registro lingüístico deseado: "${register || "refined"}"
- Si el registro es "vernacular": usa un tono coloquial, familiar, muy cálido, con contracciones naturales y expresiones de la vida cotidiana regional.
- Si el registro es "refined": usa un vocabulario culto, elocuente, sumamente claro y pulido, digno de un narrador profesional.
- Si el registro es "formal": usa un estilo institucional, serio, protocolario y respetuoso, adecuado para comunicados oficiales de UNICEF.

IDIOMAS Y ACENTOS DESTINO:
- "American English": Escrito en inglés, ortografía/vocabulario estadounidense estándar.
- "British English": Escrito en inglés, ortografía/vocabulario del Reino Unido.
- "Indian English": Escrito en inglés con modismos y cadencias de India.
- "Portuguese (Brazil)": Escrito en portugués de Brasil, con gramática, pronombres ("você") y vocabulario brasileño natural ("doação", "ajude agora").
- "Portuguese (Portugal)": Escrito en portugués europeo (de Portugal), con pronombres enclíticos y vocabulario autêntico de Portugal ("donativo", "ajude-as", "junte-se a nós").
- "Colombian Spanish": Escrito en español de Colombia, usando "ustedes" o "tú" respetuoso y cálido.
- "Chilean Spanish": Escrito en español de Chile, usando "ustedes" de forma natural local.
- "Mexican Spanish": Escrito en español de México, usando "ustedes", "niños", "ayúdenlos".
- "Rioplatense Spanish": Escrito en español rioplatense, usando "vos" (voseo argentino/uruguayo, ej. "tenés", "ayudalos", "doná").
- "Peruvian Spanish": Escrito en español de Perú, usando "ustedes" de forma educada y neutra.
- "Ecuadorian Spanish": Escrito en español de Ecuador, usando "ustedes", "niños", "apóyenlos".

Guion original:
"${originalScript}"

Devuelve la respuesta en formato JSON estructurado:
{
  "adaptedScript": "El guion completamente adaptado o traducido al acento y registro seleccionado."
}`;

      console.log(`[Script Adapt] Adaptando a acento: "${accent}"`);

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      if (!response.text) {
        throw new Error("No se obtuvo respuesta del modelo de adaptación.");
      }

      const data = JSON.parse(response.text.trim());
      res.json(data);
    } catch (error: any) {
      console.error("Error al adaptar script:", error);
      res.status(500).json({ error: error.message || "Error interno al adaptar el script." });
    }
  });

  // API Route: Call Gemini Text-To-Speech to synthesize voiceover
  app.post("/api/generate-voiceover", async (req, res) => {
    try {
      const { script, voiceName, tone, speed, intensity, accent, register } = req.body;

      if (!script) {
        return res.status(400).json({ error: "El script es requerido para la locución." });
      }

      // Translate settings into detailed delivery instructions for the TTS model
      const accentLower = (accent || "").toLowerCase();
      const isEnglish = accentLower.includes("english");
      const isPortuguese = accentLower.includes("portuguese");
      let directive = "";

      if (isEnglish) {
        directive = `Read the following text with an English voice using ${accent || "American English"} accent and pronunciation.`;
        if (tone === "dramatic") {
          directive += " Use a solemn, deeply dramatic, and moving tone with pauses full of feeling and empathy.";
        } else if (tone === "journalistic") {
          directive += " Use a news correspondent tone: serious, direct, objective yet firm, with a strong social impact, reporting the real situation.";
        } else if (tone === "hopeful") {
          directive += " Start with a tone of restrained pain and urgency, but transition to a hopeful, inspiring, and motivating tone about how helping changes lives.";
        } else {
          directive += " Maintain a balanced, empathetic, serious voiceover with a high level of human connection.";
        }

        if (speed === "fast") {
          directive += " Speak at a fast speed, conveying extreme haste, immediacy, and emergency. Make every word sound critical, as if time is running out.";
        } else if (speed === "slow") {
          directive += " Speak in a slow, measured, and deliberate manner, letting the tragic weight and importance of each word resonate with the listener.";
        } else {
          directive += " Speak at a moderate, fluid, and natural pace, but with an urgent and determined cadence.";
        }

        if (intensity === "high") {
          directive += " Elevate the emotional intensity to the maximum. Vocalize with restrained desperation, overflowing compassion, and maximum urgency, immediately capturing attention.";
        } else if (intensity === "low") {
          directive += " Use a lower volume, intimate, almost emotional and close whisper tone, which generates empathy through affective proximity.";
        } else {
          directive += " Maintain a standard, firm intensity of a television humanitarian campaign voiceover.";
        }

        // Register detail
        if (register === "vernacular") {
          directive += " Speak in a warm, colloquial, friendly vernacular style: highly informal, close, conversational, using standard contractions naturally.";
        } else if (register === "formal") {
          directive += " Speak in a highly prestigious, proper, serious, polite, and institutional formal style.";
        } else {
          directive += " Speak in a refined, clear, articulate, cultured, and professional eloquent style.";
        }

        directive += " It is critical that you perform a professional voiceover in natural sounding English with the requested accent and pronunciation, adapting the rhythm and breathing.";
      } else if (isPortuguese) {
        const isPortugal = accentLower.includes("portugal");
        directive = isPortugal
          ? "Lê o seguinte texto em Português Europeu (sotaque autêntico de Portugal, com pronúncia, vogais fechadas e cadência típicas de Portugal)."
          : "Leia o seguinte texto em Português do Brasil (sotaque brasileiro autêntico, natural e expressivo, com pronúncia e cadência do Brasil).";

        if (tone === "dramatic") {
          directive += " Usa um tom solene, profundamente dramático e comovente, com pausas carregadas de sentimento e empatia.";
        } else if (tone === "journalistic") {
          directive += " Usa um tom de correspondente jornalístico: sério, direto, objetivo mas firme e de forte impacto social, relatando a situação real.";
        } else if (tone === "hopeful") {
          directive += " Começa com um tom de dor contida e urgência, mas faz a transição para um tom esperançoso, inspirador e motivador sobre como ajudar transforma vidas.";
        } else {
          directive += " Mantém uma locução equilibrada, empática, séria e com forte ligação humana.";
        }

        if (speed === "fast") {
          directive += " Fala com velocidade rápida, transmitindo pressa extrema, imediatismo e emergência. Faz com que cada palavra soe crítica, como se o tempo estivesse a esgotar-se.";
        } else if (speed === "slow") {
          directive += " Fala de forma pausada, contida e deliberada, permitindo que o peso trágico e a importância de cada palavra ressoem no ouvinte.";
        } else {
          directive += " Fala a um ritmo moderado, fluido e natural, mas com uma cadência urgente e determinada.";
        }

        if (intensity === "high") {
          directive += " Eleva a intensidade emocional ao máximo. Vocaliza com desespero contido, compaixão transbordante e urgência máxima, captando a atenção de imediato.";
        } else if (intensity === "low") {
          directive += " Usa um volume mais baixo, íntimo, quase um sussurro emotivo e próximo, que gere empatia pela proximidade afetiva.";
        } else {
          directive += " Mantém uma intensidade padrão e firme de locução de campanha humanitária de televisão.";
        }

        // Register detail
        if (register === "vernacular") {
          directive += " Fala com um registo vernáculo e coloquial: uma entoação muito próxima, calorosa e familiar, como a fala quotidiana natural.";
        } else if (register === "formal") {
          directive += " Fala com um registo estritamente formal, sério e institucional: respeitoso, com dicção impecável e tom adequado a comunicados oficiais.";
        } else {
          directive += " Fala com um registo refinado e culto: eloquente, profissional, com pronúncia cuidada, expressiva e fluida.";
        }

        directive += isPortugal
          ? " É fundamental realizar uma locução profissional em Português de Portugal nativo (não brasileiro), adaptando o ritmo e a respiração."
          : " É fundamental realizar uma locução profissional em Português do Brasil nativo, adaptando o ritmo e a respiração.";
      } else {
        directive = `Lee el siguiente texto con un acento de español tipo ${accent || "Español de España"}.`;
        if (tone === "dramatic") {
          directive += " Usa un tono solemne, profundamente dramático y conmovedor, con pausas cargadas de sentimiento y empatía.";
        } else if (tone === "journalistic") {
          directive += " Usa un tono de corresponsal periodístico: serio, directo, objetivo pero firme y de fuerte impacto social, informando de la situación real.";
        } else if (tone === "hopeful") {
          directive += " Comienza con un tono de dolor contenido y urgencia, pero transiciona hacia un tono esperanzador, inspirador y motivador sobre cómo ayudar cambia vidas.";
        } else {
          directive += " Mantén una locución equilibrada, empática, seria y con alta conexión humana.";
        }

        if (speed === "fast") {
          directive += " Habla con velocidad rápida, transmitiendo extrema prisa, inmediatez y emergencia. Que cada palabra suene crítica, como si el tiempo se agotara.";
        } else if (speed === "slow") {
          directive += " Habla de manera pausada, contenida y deliberada, permitiendo que el peso trágico y la importancia de cada palabra resuene en el oyente.";
        } else {
          directive += " Habla a un ritmo moderado, fluido y natural, pero con una cadencia apremiante y decidida.";
        }

        if (intensity === "high") {
          directive += " Eleva la intensidad emocional al máximo. Vocaliza con desesperación contenida, compasión desbordante y máxima urgencia, capturando la atención de forma inmediata.";
        } else if (intensity === "low") {
          directive += " Usa un tono de menor volumen, íntimo, casi un susurro emotivo y cercano, que genere empatía por proximidad afectiva.";
        } else {
          directive += " Mantén una intensidad estándar y firme de locución de campaña humanitaria de televisión.";
        }

        // Register detail
        if (register === "vernacular") {
          directive += " Habla con un registro vernáculo y coloquial: una entonación muy cercana, cálida, de confianza, como el habla cotidiana de la calle.";
        } else if (register === "formal") {
          directive += " Habla con un registro estrictamente formal, serio e institucional: respetuoso, con dicción impecable y un tono adecuado para comunicados oficiales.";
        } else {
          directive += " Habla con un registro refinado y culto: elocuente, profesional, con una pronunciación pulida, expresiva y fluida.";
        }

        directive += " Es crucial que realices una locución en español nativo con la tonalidad de acento solicitada, adaptando el ritmo y la respiración de forma profesional.";
      }

      // Construct final text content to synthesize
      const ttsPrompt = `[Voice acting instructions: ${directive}]
[Text to read]:
${script}`;

      console.log(`[TTS] Generando locución con voz: "${voiceName || "Kore"}", acento: "${accent}"`);

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-tts-preview",
        contents: [{ parts: [{ text: ttsPrompt }] }],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: voiceName || "Kore" },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        throw new Error("El modelo de síntesis de voz no devolvió datos de audio válidos.");
      }

      res.json({
        audioBase64: base64Audio,
        mimeType: "audio/pcm;rate=24000",
        sampleRate: 24000,
      });
    } catch (error: any) {
      console.error("Error al generar voiceover:", error);
      res.status(500).json({ error: error.message || "Error interno de síntesis de voz de Gemini." });
    }
  });

  // In-memory cache for short voice previews (keyed by voiceName::accent)
  const previewCache = new Map<string, string>();

  // API Route: Generate a short voice sample so users can pre-hear voices before full generation
  app.post("/api/preview-voice", async (req, res) => {
    try {
      const voiceName = typeof req.body?.voiceName === "string" && req.body.voiceName.trim()
        ? req.body.voiceName.trim()
        : "Kore";
      const accent = typeof req.body?.accent === "string" && req.body.accent.trim()
        ? req.body.accent.trim()
        : "American English";

      const cacheKey = `${voiceName}::${accent}`;
      const cachedAudio = previewCache.get(cacheKey);
      if (cachedAudio) {
        return res.json({
          audioBase64: cachedAudio,
          mimeType: "audio/pcm;rate=24000",
          sampleRate: 24000,
          cached: true,
        });
      }

      const accentLower = accent.toLowerCase();
      let previewPrompt = "";

      if (accentLower.includes("english")) {
        previewPrompt = `[Voice acting instructions: Speak naturally, warmly, and clearly in ${accent} accent at a moderate pace.]
[Text to read]:
Hello, I'm ${voiceName}. Every child deserves a safe and hopeful future.`;
      } else if (accentLower.includes("portuguese")) {
        const isPortugal = accentLower.includes("portugal");
        previewPrompt = isPortugal
          ? `[Voice acting instructions: Fala de forma natural, calorosa e clara em Português Europeu (sotaque autêntico de Portugal, não brasileiro) a um ritmo moderado.]
[Text to read]:
Olá, sou ${voiceName}. Todas as crianças merecem um futuro seguro e cheio de esperança.`
          : `[Voice acting instructions: Fale de forma natural, calorosa e clara em Português do Brasil (sotaque brasileiro autêntico) em ritmo moderado.]
[Text to read]:
Olá, eu sou ${voiceName}. Cada criança merece um futuro seguro e cheio de esperança.`;
      } else {
        previewPrompt = `[Voice acting instructions: Habla de forma natural, cálida y clara con acento de ${accent} a un ritmo moderado.]
[Text to read]:
Hola, soy ${voiceName}. Cada niño merece un futuro seguro y lleno de esperanza.`;
      }

      console.log(`[TTS Preview] Generando muestra de voz: "${voiceName}", acento: "${accent}"`);

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-tts-preview",
        contents: [{ parts: [{ text: previewPrompt }] }],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        throw new Error("El modelo de síntesis de voz no devolvió datos de audio para la vista previa.");
      }

      // Keep cache bounded
      if (previewCache.size >= 120) {
        const oldestKey = previewCache.keys().next().value;
        if (oldestKey) previewCache.delete(oldestKey);
      }
      previewCache.set(cacheKey, base64Audio);

      res.json({
        audioBase64: base64Audio,
        mimeType: "audio/pcm;rate=24000",
        sampleRate: 24000,
      });
    } catch (error: any) {
      console.error("Error al generar vista previa de voz:", error);
      res.status(500).json({ error: error.message || "Error al generar la vista previa de voz." });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
