/**
 * Search Workload Protection agent events returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.CSMThreatsApi(configuration);

const params: v2.CSMThreatsApiSearchCSMThreatsAgentEventsRequest = {
  body: {
    filter: {
      from: "now-15m",
      includeInternalEvents: false,
      query: "@evt.name:exec",
      to: "now",
    },
    options: {
      timeOffset: 3600,
    },
    page: {
      cursor:
        "eyJzdGFydEF0IjoiQVFBQUFYS2tMS3pPbm40NGV3QUFBQUJCV0V0clRFdDZVbG8zY3pCRmNsbHJiVmxDWlEifQ==",
      limit: 25,
    },
    sort: "timestamp",
  },
};

apiInstance
  .searchCSMThreatsAgentEvents(params)
  .then((data: v2.CSMThreatsAgentEventsResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
