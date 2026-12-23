/**
 * Create a graph snapshot returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
configuration.unstableOperations["v2.createSnapshot"] = true;
const apiInstance = new v2.ReportingAndSharingApi(configuration);

const params: v2.ReportingAndSharingApiCreateSnapshotRequest = {
  body: {
    data: {
      type: "create_snapshot",
      attributes: {
        widgetDefinition: {
          type: "timeseries",
          requests: "[{'q': 'avg:system.cpu.user{*}'}]",
        },
        start: 1692464000000,
        end: 1692464800000,
        isAuthenticated: false,
        ttl: "60d",
        height: 185,
        width: 300,
        additionalConfig: {
          templateVariables: [
            {
              name: "host",
              prefix: "host",
              values: ["web-server-1", "web-server-2"],
            },
          ],
          timeseriesLegendType: "expanded",
          timezoneOffsetMinutes: 300,
        },
      },
    },
  },
};

apiInstance
  .createSnapshot(params)
  .then((data: v2.CreateSnapshotResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
