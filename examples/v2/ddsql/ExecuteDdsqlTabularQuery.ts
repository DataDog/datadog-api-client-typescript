/**
 * Execute a tabular DDSQL query returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.DDSQLApi(configuration);

const params: v2.DDSQLApiExecuteDdsqlTabularQueryRequest = {
  body: {
    data: {
      type: "ddsql_query_request",
      attributes: {
        query:
          "SELECT cloud_provider, count(*) FROM dd.hosts group by cloud_provider",
        time: {
          fromTimestamp: 1736942400000,
          toTimestamp: 1736946000000,
        },
        rowLimit: 1000,
      },
    },
  },
};

apiInstance
  .executeDdsqlTabularQuery(params)
  .then((data: v2.DdsqlTabularQueryResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
