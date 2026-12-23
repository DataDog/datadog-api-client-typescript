/**
 * Update an incident rule returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateIncidentRule"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiUpdateIncidentRuleRequest = {
  body: {
    data: {
      id: "00000000-0000-0000-0000-000000000000",
      type: "incident_rules",
      attributes: {
        condition: {
          rawQuery: "severity:SEV-1",
          normalizedQuery: "severity:SEV-1",
        },
        conditions: [
          {
            field: "severity",
            values: ["SEV-1", "SEV-2"],
          },
        ],
        taskPayload: "{}",
        enabled: true,
        trigger: "incident_created_trigger",
      },
    },
  },
  ruleId: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
};

apiInstance
  .updateIncidentRule(params)
  .then((data: v2.IncidentRuleResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
