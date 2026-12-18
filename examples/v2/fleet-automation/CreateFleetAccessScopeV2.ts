/**
 * Create an access scope returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createFleetAccessScopeV2"] = true;
const apiInstance = new v2.FleetAutomationApi(configuration);

const params: v2.FleetAutomationApiCreateFleetAccessScopeV2Request = {
  body: {
    data: {
      attributes: {
        description: "Test Example-Fleet-Automation scope",
        features: {
          configure: false,
          upgrade: true,
        },
        query: "env:prod AND service:example-fleet-automation",
      },
      type: "access_scope",
    },
  },
};

apiInstance
  .createFleetAccessScopeV2(params)
  .then((data: v2.FleetAccessScopeResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
