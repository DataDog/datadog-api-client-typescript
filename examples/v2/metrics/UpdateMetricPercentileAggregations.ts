/**
 * Update percentile aggregations returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration();
const apiInstance = new v2.MetricsApi(configuration);

const params: v2.MetricsApiUpdateMetricPercentileAggregationsRequest = {
  body: {
    data: {
      attributes: {
        enabled: true,
      },
      type: "percentile_aggregations",
    },
  },
  metricName: "metric_name",
};

apiInstance
  .updateMetricPercentileAggregations(params)
  .then((data: v2.MetricPercentileAggregationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
