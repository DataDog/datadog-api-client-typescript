/**
 * Aggregate RUM session timeseries returns "Successful response" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.RUMApi(configuration);

const params: v2.RUMApiAggregateRUMTimeseriesRequest = {
  sessionId: "00000000-0000-0000-0000-000000000000",
  applicationId: "15941ba1-e256-4701-9443-96c824b13e88",
  timeseriesName: "cpu",
  from: 1785924000000,
  to: 1785924001000,
  aggregations: ["min", "max"],
};

apiInstance
  .aggregateRUMTimeseries(params)
  .then((data: v2.RUMTimeseriesAggregateResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
