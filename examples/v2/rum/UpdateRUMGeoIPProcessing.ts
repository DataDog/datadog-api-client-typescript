/**
 * Update GeoIP processing configuration returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.RUMApi(configuration);

const params: v2.RUMApiUpdateRUMGeoIPProcessingRequest = {
  body: {
    data: {
      attributes: {
        removeGeo: false,
        removeIp: true,
      },
      id: "15941ba1-e256-4701-9443-96c824b13e88",
      type: "rum_geoip_processing",
    },
  },
  appId: "15941ba1-e256-4701-9443-96c824b13e88",
};

apiInstance
  .updateRUMGeoIPProcessing(params)
  .then((data: v2.RUMGeoIPProcessingResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
