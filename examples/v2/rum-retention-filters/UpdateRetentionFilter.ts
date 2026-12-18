/**
 * Update a RUM retention filter returns "Updated" response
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

// there is a valid "rum_retention_filter" in the system
const RUM_RETENTION_FILTER_DATA_ID = process.env
  .RUM_RETENTION_FILTER_DATA_ID as string;

const params: v2.RUMRetentionFiltersApiUpdateRetentionFilterRequest = {
  body: {
    data: {
      id: RUM_RETENTION_FILTER_DATA_ID,
      type: "retention_filters",
      attributes: {
        name: "Test updating retention filter",
        eventType: "view",
        query: "view_query",
        sampleRate: 100,
        enabled: true,
      },
    },
  },
  appId: "15941ba1-e256-4701-9443-96c824b13e88",
  rfId: RUM_RETENTION_FILTER_DATA_ID,
};

apiInstance
  .updateRetentionFilter(params)
  .then((data: v2.RUMRetentionFilterResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
