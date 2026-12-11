/**
 * Create a pipeline preserves opaque UI metadata
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.ObservabilityPipelinesApi(configuration);

const params: v2.ObservabilityPipelinesApiCreatePipelineRequest = {
  body: {
    data: {
      type: "pipelines",
      attributes: {
        name: "UI metadata Example-Observability-Pipeline",
        config: {
          sources: [
            {
              id: "source-1",
              type: "datadog_agent",
            },
          ],
          processorGroups: [
            {
              id: "group-1",
              inputs: ["source-1"],
              enabled: true,
              include: "*",
              processors: [
                {
                  id: "filter-1",
                  type: "filter",
                  include: "*",
                  enabled: true,
                },
              ],
            },
          ],
          destinations: [
            {
              id: "destination-1",
              type: "datadog_logs",
              inputs: ["group-1"],
            },
          ],
          uiMetadata:
            "eyJzaGFyZWRQcm9jZXNzb3JHcm91cElkIjoiZ3JvdXAtMSIsInByZXByb2Nlc3Nvckdyb3VwSWRzIjpbXX0=",
        },
      },
    },
  },
};

apiInstance
  .createPipeline(params)
  .then((data: v2.ObservabilityPipeline) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
