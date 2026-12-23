/**
 * Link a page to an incident returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.linkPageToIncident"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiLinkPageToIncidentRequest = {
  body: {
    data: {
      id: "PAGE-12345",
      type: "page",
      attributes: {
        key: "PAGE-12345",
        teamId: "team-abc-123",
        pageTarget: {
          type: "team_handle",
          identifier: "my-oncall-team",
        },
      },
    },
  },
  incidentId: "incident_id",
};

apiInstance
  .linkPageToIncident(params)
  .then((data: v2.IncidentIntegrationMetadataResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
