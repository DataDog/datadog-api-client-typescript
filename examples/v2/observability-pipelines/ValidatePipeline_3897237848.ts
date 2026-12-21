/**
 * Validate an observability pipeline with Archive Search destinations returns "OK" response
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
      type: "pipelines",
      attributes: {
        name: "Pipeline with Archive Search destinations",
        config: {
          pipelineType: "logs",
          sources: [
            {
              id: "logs-source",
              type: "datadog_agent",
            },
          ],
          destinations: [
            {
              id: "amazon_s3-archive",
              inputs: ["logs-source"],
              type: "amazon_s3",
              archiveSearch: {
                enabled: false,
                accountId: "123456789012",
                roleName: "",
                reconciledArchiveRecordId: "test-archive-s3",
              },
              bucket: "test-archive",
              region: "us-east-1",
              storageClass: "STANDARD",
              keyPrefix: "logs/",
            },
            {
              id: "google_cloud_storage-archive",
              inputs: ["logs-source"],
              type: "google_cloud_storage",
              archiveSearch: {
                clientEmail: "test-archive@example.com",
                projectId: undefined,
              },
              bucket: "test-archive",
              storageClass: "STANDARD",
            },
            {
              id: "azure_storage-archive",
              inputs: ["logs-source"],
              type: "azure_storage",
              archiveSearch: {
                enabled: true,
                tenantId: "test-tenant",
                clientId: "test-client",
                storageAccount: "teststorage",
              },
              containerName: "test-archive",
            },
          ],
        },
      },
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
