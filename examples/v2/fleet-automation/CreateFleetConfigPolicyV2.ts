/**
 * Create a configuration policy returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createFleetConfigPolicyV2"] = true;
const apiInstance = new v2.FleetAutomationApi(configuration);

const params: v2.FleetAutomationApiCreateFleetConfigPolicyV2Request = {
  body: {
    data: {
      attributes: {
        configOperations: `[{"file_op":"merge-patch","file_path":"/datadog.yaml","patch":{"tags":["env:prod"]}}]`,
        description: "Configuration policy created by BDD test",
        name: "Test Example-Fleet-Automation policy",
        query: "env:prod AND service:example-fleet-automation",
        status: "inactive",
        tags: ["team:fleet"],
      },
      type: "config_policy",
    },
  },
};

apiInstance
  .createFleetConfigPolicyV2(params)
  .then((data: v2.FleetConfigPolicyV2WriteResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
