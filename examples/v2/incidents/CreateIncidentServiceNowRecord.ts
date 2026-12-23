/**
 * Create an incident ServiceNow record returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createIncidentServiceNowRecord"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiCreateIncidentServiceNowRecordRequest = {
  body: {
    data: {
      type: "incident_servicenow_record_prompt",
      attributes: {
        instanceName: "my-instance",
        assignmentGroup: "IT Support",
        configurationItemMapping: "my-service",
        recordId: "abc123def456",
      },
    },
  },
  incidentId: "incident_id",
};

apiInstance
  .createIncidentServiceNowRecord(params)
  .then((data: v2.IncidentIntegrationMetadataResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
