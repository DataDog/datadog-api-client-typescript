/**
 * Delete an IaC custom rule returns "No Content" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.deleteSecurityIaCCustomRule"] = true;
const apiInstance = new v2.CodeSecurityApi(configuration);

const params: v2.CodeSecurityApiDeleteSecurityIaCCustomRuleRequest = {
  ruleId: "rule_id",
};

apiInstance
  .deleteSecurityIaCCustomRule(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
