/**
 * List metric SQL model property values returns "OK" response
 */

import { client, v2 } from "@datadog/datadog-api-client";

const configuration = client.createConfiguration({
  authMethods: {
    AuthZ: {
      accessToken: process.env.DD_BEARER_TOKEN as string,
    },
  },
});
const apiInstance = new v2.ExperimentsApi(configuration);

const params: v2.ExperimentsApiListMetricSQLModelPropertyValuesRequest = {
  metricSqlModelId: "550e8400-e29b-41d4-a716-446655440020",
  propertyId: "550e8400-e29b-41d4-a716-446655440023",
};

apiInstance
  .listMetricSQLModelPropertyValues(params)
  .then((data: v2.ExperimentsMetricSQLModelPropertyValueV2DTOArray) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
