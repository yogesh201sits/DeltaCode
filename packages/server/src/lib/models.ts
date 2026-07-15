import { groq } from "@ai-sdk/groq";
import {
  findSupportedChatModel,
  type SupportedChatModel,
  type SupportedChatModelId,
  type SupportedProvider,
} from "@deltacode/shared";
import type { ProviderOptions } from "@ai-sdk/provider-utils";
import type { GroqProviderOptions } from "@ai-sdk/groq";
import type { LanguageModel } from "ai";

type GroqModelId = Extract<SupportedChatModel, { provider: "groq" }>["id"];

export type ResolvedModel = {
  model: LanguageModel;
  provider: SupportedProvider;
  modelId: SupportedChatModelId;
  providerOptions?: ProviderOptions;
};
const GROQ_PROVIDER_OPTIONS: Partial<Record<GroqModelId, ProviderOptions>> = {
  "llama-3.3-70b-versatile": {},
  "llama-3.1-8b-instant": {},
  "openai/gpt-oss-120b":{
    groq:{
      reasoningEffort: "high", // "low" | "medium" | "high"
      reasoningFormat: "parsed",
    }
  },
  "deepseek-r1-distill-llama-70b": {
     groq: {
      reasoningFormat: "parsed",
    },
  },
  "qwen/qwen3-32b": {
    groq: {
      reasoningEffort: "default",
      reasoningFormat: "parsed", // or "hidden" | "raw"
    },
  },
};
function assertUnsupportedProvider(provider: never): never {
  throw new Error(`Unsupported provider: ${provider}`);
};

function resolveGroqModel(modelId: GroqModelId): ResolvedModel {
  return {
    model: groq(modelId),
    provider: "groq",
    modelId,
    providerOptions:GROQ_PROVIDER_OPTIONS[modelId]
  };
}

export function isSupportedChatModel(
  modelId: string
): modelId is SupportedChatModelId {
  return findSupportedChatModel(modelId) != null;
}

export function resolveChatModel(modelId: string): ResolvedModel {
  const model = findSupportedChatModel(modelId);

  if (!model) {
    throw new Error(`Unsupported model: ${modelId}`);
  }

  if (model.provider !== "groq") {
    throw new Error(`Unsupported provider: ${model.provider}`);
  }

  return resolveGroqModel(model.id);
}