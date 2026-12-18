/**
 * Update a permanent RUM retention filter returns "Updated" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.RUMRetentionFiltersApi(configuration);

const params: v2.RUMRetentionFiltersApiUpdatePermanentRetentionFilterRequest = {
  body: {
    data: {
      id: "synthetics_sessions",
      type: "permanent_retention_filters",
      attributes: {
        crossProductSampling: {
          traceEnabled: true,
          traceSampleRate: 25.0,
        },
      },
    },
  },
  appId: "15941ba1-e256-4701-9443-96c824b13e88",
  permanentRfId: "synthetics_sessions",
};

apiInstance
  .updatePermanentRetentionFilter(params)
  .then((data: v2.RUMPermanentRetentionFilterResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
