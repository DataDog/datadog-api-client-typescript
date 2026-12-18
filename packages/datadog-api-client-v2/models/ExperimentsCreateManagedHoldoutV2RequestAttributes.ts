/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsCreateExperimentV2RequestDataAttributesDecisionMetricsItems } from "./ExperimentsCreateExperimentV2RequestDataAttributesDecisionMetricsItems";
import { ExperimentsCreateExperimentV2RequestDataAttributesSplitByPropertiesItems } from "./ExperimentsCreateExperimentV2RequestDataAttributesSplitByPropertiesItems";
import { ExperimentsHoldoutAnalysisPlanV2Attributes } from "./ExperimentsHoldoutAnalysisPlanV2Attributes";
import { ExperimentsHoldoutFilterType } from "./ExperimentsHoldoutFilterType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for creating a holdout served by Datadog feature flags. `uses_datadog_feature_flags` defaults to `true` when omitted.
 */
export class ExperimentsCreateManagedHoldoutV2RequestAttributes {
  /**
   * End of the holdout analysis window (RFC 3339). Must be after `analysis_start`.
   */
  "analysisEnd": Date;
  /**
   * Shared statistical analysis settings for both holdout phases.
   */
  "analysisPlan"?: ExperimentsHoldoutAnalysisPlanV2Attributes;
  /**
   * Start of the holdout analysis window (RFC 3339). Must be at or after `experiment_inclusion_end`.
   */
  "analysisStart": Date;
  /**
   * Optional experiment UUIDs to seed on a `SELECTIVE` holdout. Not valid for `GLOBAL`.
   */
  "coveredExperimentIds"?: Array<string>;
  /**
   * Primary and secondary decision metrics. Exactly one entry must have `is_primary` set to `true`.
   */
  "decisionMetrics": Array<ExperimentsCreateExperimentV2RequestDataAttributesDecisionMetricsItems>;
  /**
   * End of the experiment inclusion window (RFC 3339). Must be after `experiment_inclusion_start`.
   */
  "experimentInclusionEnd": Date;
  /**
   * Start of the experiment inclusion window (RFC 3339). Cannot be in the past for a `MANAGED` holdout.
   */
  "experimentInclusionStart": Date;
  /**
   * Optional exposure SQL model UUID for customer-logged `MANAGED` holdouts.
   */
  "exposureSqlModelId"?: string;
  /**
   * Coverage type for a `MANAGED` holdout.
   */
  "holdoutType": ExperimentsHoldoutFilterType;
  /**
   * Display name of the holdout.
   */
  "name": string;
  /**
   * Datadog split-by properties. Omit or supply an empty list for warehouse-backed holdouts.
   */
  "splitByProperties"?: Array<ExperimentsCreateExperimentV2RequestDataAttributesSplitByPropertiesItems>;
  /**
   * UUID of the holdout's subject type.
   */
  "subjectTypeId": string;
  /**
   * Fraction of eligible subjects enrolled in the holdout, greater than 0 and at most 1.
   */
  "trafficAllocation": number;
  /**
   * Whether Datadog serves this holdout through its feature flags. Defaults to `true` when omitted.
   */
  "usesDatadogFeatureFlags"?: boolean;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    analysisEnd: {
      baseName: "analysis_end",
      type: "Date",
      required: true,
      format: "date-time",
    },
    analysisPlan: {
      baseName: "analysis_plan",
      type: "ExperimentsHoldoutAnalysisPlanV2Attributes",
    },
    analysisStart: {
      baseName: "analysis_start",
      type: "Date",
      required: true,
      format: "date-time",
    },
    coveredExperimentIds: {
      baseName: "covered_experiment_ids",
      type: "Array<string>",
    },
    decisionMetrics: {
      baseName: "decision_metrics",
      type: "Array<ExperimentsCreateExperimentV2RequestDataAttributesDecisionMetricsItems>",
      required: true,
    },
    experimentInclusionEnd: {
      baseName: "experiment_inclusion_end",
      type: "Date",
      required: true,
      format: "date-time",
    },
    experimentInclusionStart: {
      baseName: "experiment_inclusion_start",
      type: "Date",
      required: true,
      format: "date-time",
    },
    exposureSqlModelId: {
      baseName: "exposure_sql_model_id",
      type: "string",
      format: "uuid",
    },
    holdoutType: {
      baseName: "holdout_type",
      type: "ExperimentsHoldoutFilterType",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    splitByProperties: {
      baseName: "split_by_properties",
      type: "Array<ExperimentsCreateExperimentV2RequestDataAttributesSplitByPropertiesItems>",
    },
    subjectTypeId: {
      baseName: "subject_type_id",
      type: "string",
      required: true,
      format: "uuid",
    },
    trafficAllocation: {
      baseName: "traffic_allocation",
      type: "number",
      required: true,
      format: "double",
    },
    usesDatadogFeatureFlags: {
      baseName: "uses_datadog_feature_flags",
      type: "boolean",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ExperimentsCreateManagedHoldoutV2RequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
