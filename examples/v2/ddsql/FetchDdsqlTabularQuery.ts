/**
 * Fetch the result of a DDSQL query returns "OK" response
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

const params: v2.DDSQLApiFetchDdsqlTabularQueryRequest = {
  body: {
    data: {
      type: "ddsql_query_fetch_request",
      attributes: {
        queryId: "eyJxdWVyeSI6ICJTRUxFQ1QgKiBGUk9NIGxvZ3MifQ==",
      },
    },
  },
};

apiInstance
  .fetchDdsqlTabularQuery(params)
  .then((data: v2.DdsqlTabularQueryResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
