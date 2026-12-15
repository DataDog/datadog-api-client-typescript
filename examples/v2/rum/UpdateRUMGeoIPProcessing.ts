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
      id: "abcd1234-0000-0000-abcd-1234abcd5678",
      type: "rum_geoip_processing",
    },
  },
  appId: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
};

apiInstance
  .updateRUMGeoIPProcessing(params)
  .then((data: v2.RUMGeoIPProcessingResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
