/**
 * Update a custom pricing rule returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateLLMObsCustomPricingRule"] = true;
const apiInstance = new v2.AgentObservabilityApi(configuration);

const params: v2.AgentObservabilityApiUpdateLLMObsCustomPricingRuleRequest = {
  body: {
    data: {
      attributes: {
        appliesToTools: undefined,
        cacheAudioReadMtok: undefined,
        cacheImageReadMtok: undefined,
        cacheReadInputMtok: undefined,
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
        nonCachedInputMtok: undefined,
        outputAudioMtok: undefined,
        outputImageMtok: undefined,
        outputMtok: 3,
        providerId: "openai",
        ruleType: "custom_catalog_rates",
        serviceTier: "standard",
        storageSearchKcall: undefined,
        webSearchKcall: undefined,
      },
      type: "custom_pricing_rules",
    },
  },
  ruleId: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
};

apiInstance
  .updateLLMObsCustomPricingRule(params)
  .then((data: v2.LLMObsCustomPricingRuleResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
