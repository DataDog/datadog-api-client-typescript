/**
 * Get a telemetry quota returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.getTelemetryQuota"] = true;
const apiInstance = new v2.GovernanceConsoleApi(configuration);

// there is a valid "telemetry_quota" in the system
const TELEMETRY_QUOTA_DATA_ID = process.env.TELEMETRY_QUOTA_DATA_ID as string;

const params: v2.GovernanceConsoleApiGetTelemetryQuotaRequest = {
  quotaId: TELEMETRY_QUOTA_DATA_ID,
};

apiInstance
  .getTelemetryQuota(params)
  .then((data: v2.TelemetryQuotaResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
