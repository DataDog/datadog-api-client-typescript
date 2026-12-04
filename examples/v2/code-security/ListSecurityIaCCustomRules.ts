/**
 * List IaC custom rules returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listSecurityIaCCustomRules"] = true;
const apiInstance = new v2.CodeSecurityApi(configuration);

apiInstance
  .listSecurityIaCCustomRules()
  .then((data: v2.SecurityIaCCustomRulesResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
