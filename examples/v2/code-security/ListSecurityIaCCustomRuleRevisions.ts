/**
 * List the revisions of an IaC custom rule returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listSecurityIaCCustomRuleRevisions"] =
  true;
const apiInstance = new v2.CodeSecurityApi(configuration);

const params: v2.CodeSecurityApiListSecurityIaCCustomRuleRevisionsRequest = {
  ruleId: "rule_id",
};

apiInstance
  .listSecurityIaCCustomRuleRevisions(params)
  .then((data: v2.SecurityIaCCustomRuleRevisionsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
