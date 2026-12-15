/**
 * Get an event pipeline returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getEventPipeline"] = true;
const apiInstance = new v2.EventPipelinesApi(configuration);

// there is a valid "event_pipeline" in the system
const EVENT_PIPELINE_DATA_ID = process.env.EVENT_PIPELINE_DATA_ID as string;

const params: v2.EventPipelinesApiGetEventPipelineRequest = {
  pipelineId: EVENT_PIPELINE_DATA_ID,
};

apiInstance
  .getEventPipeline(params)
  .then((data: v2.EventPipelineResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
