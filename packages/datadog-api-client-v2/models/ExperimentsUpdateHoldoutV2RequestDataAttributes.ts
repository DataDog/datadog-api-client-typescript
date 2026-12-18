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
 * Fields to update on a holdout. Omitted fields do not change; supplied lists replace their contents.
 */
export class ExperimentsUpdateHoldoutV2RequestDataAttributes {
  /**
   * Non-decision metric groups to set on the holdout.
   */
  "additionalMetricGroups"?: Array<ExperimentsHoldoutMetricGroupV2>;
  /**
   * Primary and secondary decision metrics. Exactly one entry must have `is_primary` set to `true`.
   */
  "decisionMetrics"?: Array<ExperimentsCreateExperimentV2RequestDataAttributesDecisionMetricsItems>;
  /**
   * Display name of the holdout.
   */
  "name"?: string;
  /**
   * Datadog split-by properties. Omit or supply an empty list for warehouse-backed holdouts.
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
    name: {
      baseName: "name",
      type: "string",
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
    return ExperimentsUpdateHoldoutV2RequestDataAttributes.attributeTypeMap;
  }

  public constructor() {}
}
