/**
 * Publish or unpublish an IaC custom rule returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.publishSecurityIaCCustomRule"] = true;
const apiInstance = new v2.CodeSecurityApi(configuration);

const params: v2.CodeSecurityApiPublishSecurityIaCCustomRuleRequest = {
  body: {
    data: {
      attributes: {
        isPublished: true,
      },
      id: "custom-terraform-aws-s3-bucket-without-encryption",
      type: "iac_custom_rules",
    },
  },
  ruleId: "rule_id",
};

apiInstance
  .publishSecurityIaCCustomRule(params)
  .then((data: v2.SecurityIaCCustomRuleResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
