/**
 * List telemetry quotas returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.listTelemetryQuotas"] = true;
const apiInstance = new v2.GovernanceConsoleApi(configuration);

apiInstance
  .listTelemetryQuotas()
  .then((data: v2.TelemetryQuotasResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
