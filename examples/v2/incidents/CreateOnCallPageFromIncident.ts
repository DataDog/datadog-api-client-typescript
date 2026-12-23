/**
 * Create an on-call page from an incident returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createOnCallPageFromIncident"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiCreateOnCallPageFromIncidentRequest = {
  body: {
    data: {
      type: "page",
      attributes: {
        title: "Production outage - SEV-1",
        description: "A critical incident affecting production systems.",
        services: ["web-store"],
        tags: ["env:prod"],
        target: {
          type: "team_uuid",
          identifier: "my-team-handle",
        },
        role: {
          type: "incident_user_defined_roles",
          id: "00000000-0000-0000-0000-000000000000",
        },
      },
    },
  },
  incidentId: "incident_id",
};

apiInstance
  .createOnCallPageFromIncident(params)
  .then((data: v2.IncidentPageUUIDResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
