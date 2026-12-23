/**
 * Create an APM metric monitor returns "OK" response
 */

import { client, v1 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v1.MonitorsApi(configuration);

const params: v1.MonitorsApiCreateMonitorRequest = {
  body: {
    name: "Example-Monitor",
    type: "apm-metric alert",
    query: `formula("query1").rollup("avg").last("5m") > 0.5`,
    message: "APM metric alert triggered",
    tags: ["test:examplemonitor", "env:ci"],
    options: {
      thresholds: {
        critical: 0.5,
      },
      variables: [
        {
          name: "query1",
          dataSource: "apm_metrics",
          stat: "latency_p95",
          service: "web-store",
          spanKind: "server",
          operationMode: "union",
          groupBy: ["operation_name"],
          queryFilter: "env:prod",
        },
      ],
    },
  },
};

apiInstance
  .createMonitor(params)
  .then((data: v1.Monitor) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
