/**
 * Search cost recommendations returns "OK" response with pagination
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.searchCostRecommendations"] = true;
const apiInstance = new v2.CloudCostManagementApi(configuration);

const params: v2.CloudCostManagementApiSearchCostRecommendationsRequest = {
  body: {
    data: {
      attributes: {
        projection: ["@recommender.id", "env"],
        scope: "ccm",
        sort: [
          {
            expression: "@potential_daily_savings",
            order: "DESC",
          },
        ],
      },
      id: "@resource_table:aws_ec2_instance",
      type: "recommendations_filter",
    },
  },
};

(async () => {
  try {
    for await (const item of apiInstance.searchCostRecommendationsWithPagination(
      params
    )) {
      console.log(item);
    }
  } catch (error) {
    console.error(error);
  }
})();
