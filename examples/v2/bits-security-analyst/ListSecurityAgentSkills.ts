/**
 * List skills returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createSecurityAgentSkill"] = true;
configuration.unstableOperations["v2.listSecurityAgentSkills"] = true;
const apiInstance = new v2.BitsSecurityAnalystApi(configuration);

const params: v2.BitsSecurityAnalystApiListSecurityAgentSkillsRequest = {
  filterStatus: "disabled",
  pageSize: 50,
};

apiInstance
  .listSecurityAgentSkills(params)
  .then((data: v2.SecurityAgentSkillListResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
