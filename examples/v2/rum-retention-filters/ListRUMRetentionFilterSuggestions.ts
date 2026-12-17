/**
 * List RUM retention filter suggestions returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.RUMRetentionFiltersApi(configuration);

const params: v2.RUMRetentionFiltersApiListRUMRetentionFilterSuggestionsRequest =
  {
    appId: "49651cb8-64f0-4673-abab-83a61caf5ab0",
  };

apiInstance
  .listRUMRetentionFilterSuggestions(params)
  .then((data: v2.RUMRetentionFilterSuggestionsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
