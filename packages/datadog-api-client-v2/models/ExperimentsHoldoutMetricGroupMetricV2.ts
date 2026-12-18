/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Metric binding within an additional holdout metric group.
 */
export class ExperimentsHoldoutMetricGroupMetricV2 {
  /**
   * Optional guardrail cutoff threshold between 0 and 1.
   */
  "guardrailCutoff"?: number;
  /**
   * UUID of the metric.
   */
  "metricId": string;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    guardrailCutoff: {
      baseName: "guardrail_cutoff",
      type: "number",
      format: "double",
    },
    metricId: {
      baseName: "metric_id",
      type: "string",
      required: true,
      format: "uuid",
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ExperimentsHoldoutMetricGroupMetricV2.attributeTypeMap;
  }

  public constructor() {}
}
