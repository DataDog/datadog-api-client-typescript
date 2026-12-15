/**
 * Aggregate cases returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.CaseManagementApi(configuration);

const params: v2.CaseManagementApiAggregateCasesRequest = {
  body: {
    data: {
      attributes: {
        groupBy: {
          groups: ["status"],
          limit: 14,
        },
        queryFilter: "status:OPEN",
      },
      type: "aggregate",
    },
  },
  from: 1636625471000,
  to: 1636629071000,
};

apiInstance
  .aggregateCases(params)
  .then((data: v2.CaseAggregateResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
