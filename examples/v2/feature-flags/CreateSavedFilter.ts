/**
 * Create a saved filter returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.FeatureFlagsApi(configuration);

const params: v2.FeatureFlagsApiCreateSavedFilterRequest = {
  body: {
    data: {
      type: "saved-filters",
      attributes: {
        name: "Early access users",
        description: "Users selected by email address or organization ID.",
        creationType: "RULES",
        targetingRules: [
          {
            conditions: [
              {
                operator: "ONE_OF",
                attribute: "user_id",
                value: ["test-user-1", "test-user-2"],
              },
            ],
          },
        ],
        migrationMetadata: {
          provider: "launchdarkly",
          segment_key: "early-access-users",
        },
      },
    },
  },
};

apiInstance
  .createSavedFilter(params)
  .then((data: v2.SavedFilterResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
