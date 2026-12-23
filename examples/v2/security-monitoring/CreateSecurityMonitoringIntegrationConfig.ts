/**
 * Create an entity context sync configuration returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations[
  "v2.createSecurityMonitoringIntegrationConfig"
] = true;
const apiInstance = new v2.SecurityMonitoringApi(configuration);

const params: v2.SecurityMonitoringApiCreateSecurityMonitoringIntegrationConfigRequest =
  {
    body: {
      data: {
        type: "integration_config",
        attributes: {
          integrationType: "GOOGLE_WORKSPACE",
          domain: "siem-test.com",
          name: "My GWS Integration",
          secrets: {
            serviceAccountJson: {
              type: "service_account",
              projectId: "my-project",
              privateKey:
                "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----",
              clientEmail: "svc@my-project.iam.gserviceaccount.com",
            },
            adminEmail: "admin@example.com",
          },
          settings: {
            setting1: "value1",
          },
        },
      },
    },
  };

apiInstance
  .createSecurityMonitoringIntegrationConfig(params)
  .then((data: v2.SecurityMonitoringIntegrationConfigResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
