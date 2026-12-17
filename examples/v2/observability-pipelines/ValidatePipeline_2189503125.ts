/**
 * Validate an observability pipeline with HTTP server source client_identity inline allowlist returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.ObservabilityPipelinesApi(configuration);

const params: v2.ObservabilityPipelinesApiValidatePipelineRequest = {
  body: {
    data: {
      attributes: {
        config: {
          destinations: [
            {
              id: "datadog-logs-destination",
              inputs: ["my-processor-group"],
              type: "datadog_logs",
            },
          ],
          processorGroups: [
            {
              enabled: true,
              id: "my-processor-group",
              include: "service:my-service",
              inputs: ["http-server-source"],
              processors: [
                {
                  enabled: true,
                  id: "filter-processor",
                  include: "status:error",
                  type: "filter",
                },
              ],
            },
          ],
          sources: [
            {
              id: "http-server-source",
              type: "http_server",
              authStrategy: "none",
              decoding: "json",
              tls: {
                crtFile: "/path/to/cert.crt",
                caFile: "/path/to/ca.crt",
                keyFile: "/path/to/key.key",
                verifyCertificate: true,
                clientIdentity: {
                  mode: "enforce",
                  allowlist: {
                    rules: [
                      {
                        name: "collectors",
                        dnsSans: ["*.collectors.example.com"],
                      },
                    ],
                  },
                },
              },
            },
          ],
        },
        name: "Pipeline with HTTP server client identity",
      },
      type: "pipelines",
    },
  },
};

apiInstance
  .validatePipeline(params)
  .then((data: v2.ValidationResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
