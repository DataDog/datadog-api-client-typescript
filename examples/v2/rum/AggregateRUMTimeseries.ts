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
  sessionId: "2e3e5d49-2833-4fdf-944d-dc73cd6676c8",
  applicationId: "134f6c05-7da5-42bf-93d6-5f8f17166b21",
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
