/**
 * Update a telemetry quota returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.updateTelemetryQuota"] = true;
const apiInstance = new v2.GovernanceConsoleApi(configuration);

// there is a valid "telemetry_quota" in the system
const TELEMETRY_QUOTA_DATA_ID = process.env.TELEMETRY_QUOTA_DATA_ID as string;

const params: v2.GovernanceConsoleApiUpdateTelemetryQuotaRequest = {
  body: {
    data: {
      id: TELEMETRY_QUOTA_DATA_ID,
      type: "telemetry_quota",
      attributes: {
        name: "Example-Governance-Console-updated",
        limit: 999999999999,
        notificationThresholds: [
          {
            threshold: 75,
            targets: ["@test@example.com"],
          },
        ],
      },
    },
  },
  quotaId: TELEMETRY_QUOTA_DATA_ID,
};

apiInstance
  .updateTelemetryQuota(params)
  .then((data: v2.TelemetryQuotaResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
