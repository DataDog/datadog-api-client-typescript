/**
 * Set a detection rule activation returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateSecurityAgentRuleActivation"] = true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiUpdateSecurityAgentRuleActivationRequest =
  {
    body: {
      data: {
        attributes: {
          enabled: true,
        },
        type: "rule_activation",
      },
    },
    ruleId: "abc-def-ghi",
  };

apiInstance
  .updateSecurityAgentRuleActivation(params)
  .then((data: v2.SecurityAgentRuleActivationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
