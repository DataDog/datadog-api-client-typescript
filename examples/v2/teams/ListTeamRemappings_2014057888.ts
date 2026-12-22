/**
 * List team remappings returns "OK" response with pagination
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listTeamRemappings"] = true;
const apiInstance = new v2.TeamsApi(configuration);

(async () => {
  try {
    for await (const item of apiInstance.listTeamRemappingsWithPagination()) {
      console.log(item);
    }
  } catch (error) {
    console.error(error);
  }
})();
