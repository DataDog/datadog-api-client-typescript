/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsCreateExperimentV2RequestDataAttributesDecisionMetricsItems } from "./ExperimentsCreateExperimentV2RequestDataAttributesDecisionMetricsItems";
import { ExperimentsCreateExperimentV2RequestDataAttributesSplitByPropertiesItems } from "./ExperimentsCreateExperimentV2RequestDataAttributesSplitByPropertiesItems";
import { ExperimentsHoldoutMetricGroupV2 } from "./ExperimentsHoldoutMetricGroupV2";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Writable metric groups and split properties returned when `include=configuration` is requested.
 */
export class ExperimentsHoldoutConfigurationV2 {
  /**
   * Non-decision metric groups configured on the holdout.
   */
  "additionalMetricGroups"?: Array<ExperimentsHoldoutMetricGroupV2>;
  /**
   * Primary and secondary decision metrics. Omitted when the holdout has no decision metric group.
   */
  "decisionMetrics"?: Array<ExperimentsCreateExperimentV2RequestDataAttributesDecisionMetricsItems>;
  /**
   * Datadog split-by properties configured on the holdout.
   */
  "splitByProperties"?: Array<ExperimentsCreateExperimentV2RequestDataAttributesSplitByPropertiesItems>;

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
    additionalMetricGroups: {
      baseName: "additional_metric_groups",
      type: "Array<ExperimentsHoldoutMetricGroupV2>",
    },
    decisionMetrics: {
      baseName: "decision_metrics",
      type: "Array<ExperimentsCreateExperimentV2RequestDataAttributesDecisionMetricsItems>",
    },
    splitByProperties: {
      baseName: "split_by_properties",
      type: "Array<ExperimentsCreateExperimentV2RequestDataAttributesSplitByPropertiesItems>",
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
    return ExperimentsHoldoutConfigurationV2.attributeTypeMap;
  }

  public constructor() {}
}
