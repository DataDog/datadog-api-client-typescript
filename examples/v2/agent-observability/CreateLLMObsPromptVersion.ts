/**
 * Create a new Agent Observability prompt version returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.AgentObservabilityApi(configuration);

const params: v2.AgentObservabilityApiCreateLLMObsPromptVersionRequest = {
  body: {
    data: {
      type: "prompt-template-versions",
      attributes: {
        template: "You are a helpful assistant for {{audience}}.",
        config: {
          model: "provider-model",
          temperature: "0.2",
          response_format: "{'type': 'json_object'}",
        },
        labels: ["production"],
        envIds: [],
      },
    },
  },
  promptId: "prompt_id",
};

apiInstance
  .createLLMObsPromptVersion(params)
  .then((data: v2.LLMObsPromptVersionResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
