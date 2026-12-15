/**
 * Update the event pipeline order returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateEventPipelineOrder"] = true;
const apiInstance = new v2.EventPipelinesApi(configuration);

// there is a valid "event_pipeline_order" in the system
const EVENT_PIPELINE_ORDER_ATTRIBUTES_PIPELINE_IDS_0 = process.env
  .EVENT_PIPELINE_ORDER_ATTRIBUTES_PIPELINE_IDS_0 as string;

const params: v2.EventPipelinesApiUpdateEventPipelineOrderRequest = {
  body: {
    data: {
      type: "event_pipeline_order",
      attributes: {
        pipelineIds: [EVENT_PIPELINE_ORDER_ATTRIBUTES_PIPELINE_IDS_0],
      },
    },
  },
};

apiInstance
  .updateEventPipelineOrder(params)
  .then((data: v2.EventPipelineOrderResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
