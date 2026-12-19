/**
 * Validate an observability pipeline with database source mssql engine returns "OK" response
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
              inputs: ["database-source"],
              processors: [
                {
                  enabled: true,
                  id: "filter-processor",
                  include: "service:my-service",
                  type: "filter",
                },
              ],
            },
          ],
          sources: [
            {
              id: "database-source",
              type: "database",
              engine: {
                type: "mssql",
                connectionStringKey: "SOURCE_DATABASE_CONNECTION_STRING",
                auth: {
                  strategy: "entra_id",
                  credential: {
                    azureCredentialKind: "managed_identity",
                  },
                },
              },
              queries: [
                {
                  name: "recent-orders",
                  filePath: "queries/recent_orders.sql",
                  execution: {
                    mode: "batch",
                  },
                  schedule: "0 2 * * *",
                },
              ],
            },
          ],
        },
        name: "Pipeline with Database Source MSSQL",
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
