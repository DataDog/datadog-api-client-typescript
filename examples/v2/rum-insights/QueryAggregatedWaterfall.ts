/**
 * Query aggregated waterfall returns "Successful response" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.queryAggregatedWaterfall"] = true;
const apiInstance = new v2.RUMInsightsApi(configuration);

const params: v2.RUMInsightsApiQueryAggregatedWaterfallRequest = {
  body: {
    data: {
      attributes: {
        applicationId: "15941ba1-e256-4701-9443-96c824b13e88",
        criteria: {
          max: 5.0,
          metric: "largest_contentful_paint",
          min: 2.5,
        },
        filter: "@session.type:user",
        from: Math.round(
          new Date(new Date().getTime() + -1 * 3600 * 1000).getTime() / 1000
        ),
        includeGlobalAppearance: false,
        sampleSize: 20,
        to: Math.round(new Date().getTime() / 1000),
        viewName: "/account/login(/:type)",
      },
      type: "aggregated_waterfall",
    },
  },
};

apiInstance
  .queryAggregatedWaterfall(params)
  .then((data: v2.AggregatedWaterfallResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
