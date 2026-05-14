import {
  GoogleGenerativeAI,
  SchemaType,
  type Schema,
} from "@google/generative-ai";
import type { SpeciesInfo } from "@/types/species";

export interface GeminiIdentifyInput {
  base64: string;
  mimeType: string;
}

export class GeminiIdentifyError extends Error {
  constructor(
    message: string,
    public readonly code:
      | "MISSING_API_KEY"
      | "INVALID_INPUT"
      | "API_ERROR"
      | "PARSE_ERROR"
  ) {
    super(message);
    this.name = "GeminiIdentifyError";
  }
}

const SPECIES_RESPONSE_SCHEMA: Schema = {
  type: SchemaType.OBJECT,
  properties: {
    category: {
      type: SchemaType.STRING,
      description:
        'Exactly one of: "animal", "insect", or "unknown" (use unknown if the subject is unclear).',
    },
    commonName: { type: SchemaType.STRING },
    scientificName: { type: SchemaType.STRING },
    description: { type: SchemaType.STRING },
    habitat: { type: SchemaType.STRING },
    diet: { type: SchemaType.STRING },
    behavior: { type: SchemaType.STRING },
    funFacts: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
      description: "Three to six short, factual fun facts.",
    },
    conservationStatus: {
      type: SchemaType.STRING,
      description:
        "IUCN Red List style label when applicable (e.g. Least Concern, Vulnerable).",
    },
  },
  required: [
    "category",
    "commonName",
    "scientificName",
    "description",
    "habitat",
    "diet",
    "behavior",
    "funFacts",
    "conservationStatus",
  ],
};

function getApiKey(): string {
  const key = process.env.EXPO_PUBLIC_GEMINI_API_KEY?.trim();
  if (!key) {
    throw new GeminiIdentifyError(
      "Set EXPO_PUBLIC_GEMINI_API_KEY in your environment (e.g. .env).",
      "MISSING_API_KEY"
    );
  }
  return key;
}

function getModelName(): string {
  return process.env.EXPO_PUBLIC_GEMINI_MODEL?.trim() || "gemini-2.0-flash";
}

function normalizeCategory(raw: string): SpeciesInfo["category"] {
  const v = raw.trim().toLowerCase();
  if (v === "animal" || v === "insect" || v === "unknown") {
    return v;
  }
  return "unknown";
}

function parseSpeciesPayload(value: unknown): SpeciesInfo {
  if (typeof value !== "object" || value === null) {
    throw new GeminiIdentifyError(
      "Model response was not a JSON object.",
      "PARSE_ERROR"
    );
  }

  const o = value as Record<string, unknown>;
  const str = (k: string): string =>
    typeof o[k] === "string" ? (o[k] as string).trim() : "";

  const funFactsRaw = o.funFacts;
  const funFacts = Array.isArray(funFactsRaw)
    ? funFactsRaw
        .filter((item): item is string => typeof item === "string")
        .map((s) => s.trim())
        .filter((s) => s.length > 0)
    : [];

  const category = normalizeCategory(str("category"));
  const commonName = str("commonName");
  const scientificName = str("scientificName");
  const description = str("description");
  const habitat = str("habitat");
  const diet = str("diet");
  const behavior = str("behavior");
  const conservationStatus = str("conservationStatus");

  const requiredText = [
    commonName,
    scientificName,
    description,
    habitat,
    diet,
    behavior,
    conservationStatus,
  ];
  if (requiredText.some((s) => s.length === 0)) {
    throw new GeminiIdentifyError(
      "Model JSON was missing one or more required string fields.",
      "PARSE_ERROR"
    );
  }
  if (funFacts.length === 0) {
    throw new GeminiIdentifyError(
      "Model JSON did not include any fun facts.",
      "PARSE_ERROR"
    );
  }

  return {
    category,
    commonName,
    scientificName,
    description,
    habitat,
    diet,
    behavior,
    funFacts,
    conservationStatus,
  };
}

/**
 * Calls Gemini with the image and returns structured {@link SpeciesInfo}.
 * Requires `EXPO_PUBLIC_GEMINI_API_KEY`. Optional `EXPO_PUBLIC_GEMINI_MODEL`
 * (defaults to `gemini-2.0-flash`).
 */
export async function identifySpeciesFromImage(
  input: GeminiIdentifyInput
): Promise<SpeciesInfo> {
  const data = input.base64.trim();
  if (!data) {
    throw new GeminiIdentifyError("Image base64 data is empty.", "INVALID_INPUT");
  }

  const mimeType = input.mimeType.trim() || "image/jpeg";

  const genAI = new GoogleGenerativeAI(getApiKey());
  const model = genAI.getGenerativeModel({
    model: getModelName(),
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: SPECIES_RESPONSE_SCHEMA,
    },
  });

  const instruction =
    "You are a wildlife biologist. Identify the main visible species in this image. " +
    "If the photo does not clearly show an animal or insect, set category to \"unknown\" " +
    "and explain briefly in the description. Use factual, neutral language suitable for a field guide app.";

  try {
    const result = await model.generateContent([
      { text: instruction },
      {
        inlineData: {
          mimeType,
          data,
        },
      },
    ]);

    const text = result.response.text();
    let parsed: unknown;
    try {
      parsed = JSON.parse(text) as unknown;
    } catch {
      throw new GeminiIdentifyError(
        "Could not parse model output as JSON.",
        "PARSE_ERROR"
      );
    }

    return parseSpeciesPayload(parsed);
  } catch (err) {
    if (err instanceof GeminiIdentifyError) {
      throw err;
    }
    const message = err instanceof Error ? err.message : String(err);
    throw new GeminiIdentifyError(message, "API_ERROR");
  }
}
