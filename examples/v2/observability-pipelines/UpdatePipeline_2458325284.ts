/**
 * Update a pipeline preserves opaque UI metadata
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

// there is a valid "pipeline_with_ui_metadata" in the system
const PIPELINE_WITH_UI_METADATA_DATA_ATTRIBUTES_CONFIG_UI_METADATA = process.env
  .PIPELINE_WITH_UI_METADATA_DATA_ATTRIBUTES_CONFIG_UI_METADATA as string;
const PIPELINE_WITH_UI_METADATA_DATA_ID = process.env
  .PIPELINE_WITH_UI_METADATA_DATA_ID as string;

const params: v2.ObservabilityPipelinesApiUpdatePipelineRequest = {
  body: {
    data: {
      id: PIPELINE_WITH_UI_METADATA_DATA_ID,
      type: "pipelines",
      attributes: {
        name: "Updated UI metadata Example-Observability-Pipeline",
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
            PIPELINE_WITH_UI_METADATA_DATA_ATTRIBUTES_CONFIG_UI_METADATA,
        },
      },
    },
  },
  pipelineId: PIPELINE_WITH_UI_METADATA_DATA_ID,
};

apiInstance
  .updatePipeline(params)
  .then((data: v2.ObservabilityPipeline) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
