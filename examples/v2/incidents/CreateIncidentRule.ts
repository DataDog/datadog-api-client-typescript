/**
 * Create an incident rule returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createIncidentRule"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiCreateIncidentRuleRequest = {
  body: {
    data: {
      type: "incident_rules",
      attributes: {
        executionType: 1,
        conditionTableType: 1,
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
        matchAnyCondition: false,
        taskId: "notify-incident-handles-job",
        taskPayload: "{}",
        enabled: true,
        incidentTypeUuid: "00000000-0000-0000-0000-000000000000",
        trigger: "incident_created_trigger",
      },
    },
  },
};

apiInstance
  .createIncidentRule(params)
  .then((data: v2.IncidentRuleResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
