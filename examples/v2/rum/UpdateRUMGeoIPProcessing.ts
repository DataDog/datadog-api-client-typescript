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

// there is a valid "rum_application" in the system
const RUM_APPLICATION_DATA_ID = process.env.RUM_APPLICATION_DATA_ID as string;

const params: v2.RUMApiUpdateRUMGeoIPProcessingRequest = {
  body: {
    data: {
      attributes: {
        removeGeo: false,
        removeIp: true,
      },
      id: RUM_APPLICATION_DATA_ID,
      type: "rum_geoip_processing",
    },
  },
  appId: RUM_APPLICATION_DATA_ID,
};

apiInstance
  .updateRUMGeoIPProcessing(params)
  .then((data: v2.RUMGeoIPProcessingResponse) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
