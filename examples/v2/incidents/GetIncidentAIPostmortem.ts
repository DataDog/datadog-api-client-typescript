/**
 * Get an AI-generated incident postmortem returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getIncidentAIPostmortem"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

const params: v2.IncidentsApiGetIncidentAIPostmortemRequest = {
  incidentId: "incident_id",
};

apiInstance
  .getIncidentAIPostmortem(params)
  .then((data: v2.IncidentAIPostmortemResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
