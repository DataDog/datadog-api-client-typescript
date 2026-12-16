/**
 * Create a telemetry quota returns "Created" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createTelemetryQuota"] = true;
const apiInstance = new v2.GovernanceConsoleApi(configuration);

const params: v2.GovernanceConsoleApiCreateTelemetryQuotaRequest = {
  body: {
    data: {
      type: "telemetry_quota",
      attributes: {
        origin: "spans",
        name: "Example-Governance-Console",
        limit: 1000000000000,
        granularity: "monthly",
        enabled: false,
        notificationThresholds: [
          {
            threshold: 90,
            targets: ["@test@example.com"],
          },
        ],
      },
    },
  },
};

apiInstance
  .createTelemetryQuota(params)
  .then((data: v2.TelemetryQuotaResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
