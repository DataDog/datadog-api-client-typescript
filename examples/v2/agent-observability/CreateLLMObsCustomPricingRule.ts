/**
 * Create a custom pricing rule returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createLLMObsCustomPricingRule"] = true;
const apiInstance = new v2.AgentObservabilityApi(configuration);

const params: v2.AgentObservabilityApiCreateLLMObsCustomPricingRuleRequest = {
  body: {
    data: {
      attributes: {
        appliesToTools: false,
        cacheAudioReadMtok: undefined,
        cacheImageReadMtok: undefined,
        cacheReadInputMtok: 0.25,
        cacheWriteMtok: undefined,
        extraTiers: [
          {
            cacheAudioReadMtok: 0.5,
            cacheImageReadMtok: 0.5,
            cacheReadInputMtok: 0.5,
            cacheWriteMtok: 3.75,
            inputAudioMtok: 40,
            inputImageMtok: 5,
            minInputTokens: 200000,
            nonCachedInputMtok: 5,
            outputAudioMtok: 80,
            outputImageMtok: 40,
            outputMtok: 22.5,
            storageSearchKcall: 2.5,
            webSearchKcall: 10,
          },
        ],
        inputAudioMtok: undefined,
        inputImageMtok: undefined,
        modelId: "gpt-4o",
        modelMatch: undefined,
        multiplier: undefined,
        nonCachedInputMtok: 2,
        outputAudioMtok: undefined,
        outputImageMtok: undefined,
        outputMtok: 8,
        providerId: "openai",
        ruleType: "custom_catalog_rates",
        serviceTier: "standard",
        storageSearchKcall: undefined,
        webSearchKcall: undefined,
      },
      type: "custom_pricing_rules",
    },
  },
};

apiInstance
  .createLLMObsCustomPricingRule(params)
  .then((data: v2.LLMObsCustomPricingRuleResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
