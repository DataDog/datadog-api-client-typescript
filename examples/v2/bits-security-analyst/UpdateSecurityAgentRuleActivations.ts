/**
 * Bulk update detection rule activations returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateSecurityAgentRuleActivations"] =
  true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiUpdateSecurityAgentRuleActivationsRequest =
  {
    body: {
      data: {
        attributes: {
          rules: [
            {
              enabled: true,
              ruleId: "abc-def-ghi",
            },
          ],
        },
        type: "rule_activations_bulk_update",
      },
    },
  };

apiInstance
  .updateSecurityAgentRuleActivations(params)
  .then((data: v2.SecurityAgentRuleActivationsBulkUpdateResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
