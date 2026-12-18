/**
 * Create a holdout returns "Created" response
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

// there is a valid "experiment_metric" in the system
const EXPERIMENT_METRIC_DATA_ID = process.env
  .EXPERIMENT_METRIC_DATA_ID as string;

// there is a valid "experiment_subject_type" in the system
const EXPERIMENT_SUBJECT_TYPE_DATA_ID = process.env
  .EXPERIMENT_SUBJECT_TYPE_DATA_ID as string;

const params: v2.ExperimentsApiCreateHoldoutRequest = {
  body: {
    data: {
      attributes: {
        analysisEnd: new Date(new Date().getTime() + 14 * 86400 * 1000),
        analysisStart: new Date(new Date().getTime() + 7 * 86400 * 1000),
        decisionMetrics: [
          {
            isPrimary: true,
            metricId: EXPERIMENT_METRIC_DATA_ID,
          },
        ],
        experimentInclusionEnd: new Date(
          new Date().getTime() + 7 * 86400 * 1000
        ),
        experimentInclusionStart: new Date(
          new Date().getTime() + 1 * 86400 * 1000
        ),
        holdoutType: "SELECTIVE",
        usesDatadogFeatureFlags: true,
        name: "holdout-14bb9543f523edde",
        subjectTypeId: EXPERIMENT_SUBJECT_TYPE_DATA_ID,
        trafficAllocation: 0.05,
      },
      type: "holdouts",
    },
  },
};

apiInstance
  .createHoldout(params)
  .then((data: v2.ExperimentsHoldoutV2DTO) => {
    console.log(
      "API called successfully. Returned data: " + JSON.stringify(data)
    );
  })
  .catch((error: any) => console.error(error));
