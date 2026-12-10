/**
 * Aggregate cost recommendations returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.aggregateCostRecommendations"] = true;
const apiInstance = new v2.CloudCostManagementApi(configuration);

const params: v2.CloudCostManagementApiAggregateCostRecommendationsRequest = {
  body: {
    data: {
      attributes: {
        computes: [
          {
            aggregation: "sum",
            expression: "@potential_daily_savings",
            output: "savings",
          },
          {
            aggregation: "count",
            output: "recs",
          },
        ],
        filter: "@status:Open",
        groupBy: [
          {
            expression: "@cloud_provider",
            limit: 5,
            sort: {
              aggregation: "sum",
              expression: "@potential_daily_savings",
              order: "desc",
              type: "measure",
            },
          },
          {
            expression: "@resource_type",
            limit: 20,
            sort: {
              aggregation: "sum",
              expression: "@potential_daily_savings",
              order: "desc",
              type: "measure",
            },
          },
        ],
      },
      type: "recommendations_aggregate_request",
    },
  },
};

apiInstance
  .aggregateCostRecommendations(params)
  .then((data: v2.RecommendationsAggregateResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
