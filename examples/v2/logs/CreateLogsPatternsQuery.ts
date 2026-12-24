/**
 * Start a logs patterns query returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createLogsPatternsQuery"] = true;
const apiInstance = new v2.LogsApi(configuration);

const params: v2.LogsApiCreateLogsPatternsQueryRequest = {
  body: {
    data: {
      type: "logs_patterns_query",
      attributes: {
        filter: {
          query: "service:web-api AND @http.status_code:[200 TO 299]",
          indexes: ["main", "web"],
          from: "now-15m",
          to: "now",
          storageTier: "indexes",
        },
        patternField: "message",
        groupBy: ["service", "status"],
        options: {
          sampleSize: 10000,
          samplesPerPattern: 5,
          timeBuckets: 10,
          scaled: true,
          ignoreEmptyValues: true,
          timezone: "UTC",
        },
      },
    },
  },
};

apiInstance
  .createLogsPatternsQuery(params)
  .then((data: v2.LogsPatternsQueryResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
