/**
 * Delete a telemetry quota returns "No Content" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.deleteTelemetryQuota"] = true;
const apiInstance = new v2.GovernanceConsoleApi(configuration);

// there is a valid "telemetry_quota" in the system
const TELEMETRY_QUOTA_DATA_ID = process.env.TELEMETRY_QUOTA_DATA_ID as string;

const params: v2.GovernanceConsoleApiDeleteTelemetryQuotaRequest = {
  quotaId: TELEMETRY_QUOTA_DATA_ID,
};

apiInstance
  .deleteTelemetryQuota(params)
  .then((data: any) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
