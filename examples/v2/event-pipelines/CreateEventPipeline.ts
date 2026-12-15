/**
 * Create an event pipeline returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createEventPipeline"] = true;
const apiInstance = new v2.EventPipelinesApi(configuration);

const params: v2.EventPipelinesApiCreateEventPipelineRequest = {
  body: {
    data: {
      type: "event_pipeline",
      attributes: {
        name: "Example-Event-Pipeline",
        isEnabled: false,
        filter: {
          query: "source:datadog-api-client-test",
        },
        processors: [
          {
            type: "status-remapper",
            name: "Remap status",
            isEnabled: true,
            sources: ["state"],
          },
        ],
      },
    },
  },
};

apiInstance
  .createEventPipeline(params)
  .then((data: v2.EventPipelineResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
