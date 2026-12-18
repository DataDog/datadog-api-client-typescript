/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsHoldoutMetricGroupMetricV2 } from "./ExperimentsHoldoutMetricGroupMetricV2";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Non-decision metric group configured on a holdout.
 */
export class ExperimentsHoldoutMetricGroupV2 {
  /**
   * Metrics in this group.
   */
  "metrics"?: Array<ExperimentsHoldoutMetricGroupMetricV2>;
  /**
   * Display name of the metric group.
   */
  "name"?: string;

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
    metrics: {
      baseName: "metrics",
      type: "Array<ExperimentsHoldoutMetricGroupMetricV2>",
    },
    name: {
      baseName: "name",
      type: "string",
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
    return ExperimentsHoldoutMetricGroupV2.attributeTypeMap;
  }

  public constructor() {}
}
