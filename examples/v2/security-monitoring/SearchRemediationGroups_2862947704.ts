/**
 * Search remediation groups filtered by status and assignee returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.searchRemediationGroups"] = true;
const apiInstance = new v2.SecurityMonitoringApi(configuration);

const params: v2.SecurityMonitoringApiSearchRemediationGroupsRequest = {
  filterStatus: ["triage", "open"],
  filterAssigneeId: ["unassigned"],
};

apiInstance
  .searchRemediationGroups(params)
  .then((data: v2.SearchRemediationGroupsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
