/**
 * Update an incident configuration returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateIncidentConfiguration"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiUpdateIncidentConfigurationRequest = {
  body: {
    data: {
      id: "00000000-0000-0000-0000-000000000000",
      type: "incidents_configurations",
      attributes: {
        includeInSearch: true,
        includeInAnalytics: true,
        executeIntegrations: true,
        executeNotificationRules: true,
      },
    },
  },
  incidentId: "incident_id",
};

apiInstance
  .updateIncidentConfiguration(params)
  .then((data: v2.IncidentConfigurationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
