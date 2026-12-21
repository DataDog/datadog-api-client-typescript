/**
 * Validate an observability pipeline with database source multiple queries returns "OK" response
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
                type: "mysql",
              },
              maxConnections: 2,
              queries: [
                {
                  name: "orders-snapshot",
                  filePath: "queries/orders_snapshot.sql",
                  execution: {
                    mode: "batch",
                  },
                  schedule: "0 0 * * 0",
                },
                {
                  name: "new-orders",
                  filePath: "queries/new_orders.sql",
                  execution: {
                    mode: "incremental",
                    column: "order_id",
                    startValue: "0",
                  },
                  schedule: "*/30 * * * *",
                },
              ],
            },
          ],
        },
        name: "Pipeline with Database Source Multiple Queries",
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
