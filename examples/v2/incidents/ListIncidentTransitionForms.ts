/**
 * List incident transition forms returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listIncidentTransitionForms"] = true;
const apiInstance = new v2.IncidentsApi(configuration);

apiInstance
  .listIncidentTransitionForms()
  .then((data: v2.IncidentTransitionFormsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
