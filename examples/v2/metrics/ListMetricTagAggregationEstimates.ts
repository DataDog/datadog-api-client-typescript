/**
 * List metric tag aggregation estimates returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listMetricTagAggregationEstimates"] = true;
const apiInstance = new v2.MetricsApi(configuration);

const params: v2.MetricsApiListMetricTagAggregationEstimatesRequest = {
  filterMetricName: "filter[metric_name]",
};

apiInstance
  .listMetricTagAggregationEstimates(params)
  .then((data: v2.MetricTagAggregationEstimateListResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
