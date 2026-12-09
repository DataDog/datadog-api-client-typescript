/**
 * Create a saved filter stores a saved list and migration metadata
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
        name: "Test create saved filter Example-Feature-Flag",
        targetingRules: [
          {
            conditions: [
              {
                operator: "ONE_OF",
                attribute: "test_saved_filter_example-feature-flag",
                value: ["test-user-1", "test-user-2"],
              },
            ],
          },
        ],
        creationType: "LIST",
        description: "Synthetic migration test.",
        migrationMetadata: { provider: "synthetic", segment_key: "test-list" },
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
