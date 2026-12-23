/**
 * Get a Bits Security Analyst detection rule returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

// there is a valid "security_rule" in the system
const SECURITY_RULE_ID = process.env.SECURITY_RULE_ID as string;

const params: v2.BitsSecurityAnalystApiGetSecurityAgentDetectionRuleRequest = {
  ruleId: SECURITY_RULE_ID,
};

apiInstance
  .getSecurityAgentDetectionRule(params)
  .then((data: v2.SecurityAgentDetectionRuleResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
