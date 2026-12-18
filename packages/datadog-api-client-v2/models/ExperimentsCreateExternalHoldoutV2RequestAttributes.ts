/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsCreateExperimentV2RequestDataAttributesDecisionMetricsItems } from "./ExperimentsCreateExperimentV2RequestDataAttributesDecisionMetricsItems";
import { ExperimentsCreateExperimentV2RequestDataAttributesSplitByPropertiesItems } from "./ExperimentsCreateExperimentV2RequestDataAttributesSplitByPropertiesItems";
import { ExperimentsHoldoutAnalysisPlanV2Attributes } from "./ExperimentsHoldoutAnalysisPlanV2Attributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for creating an external holdout served by your own flagging system.
 */
export class ExperimentsCreateExternalHoldoutV2RequestAttributes {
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
   * Optional experiment UUIDs to seed on this `EXTERNAL` holdout.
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
   * Start of the experiment inclusion window (RFC 3339). May be in the past for an `EXTERNAL` holdout.
   */
  "experimentInclusionStart": Date;
  /**
   * Exposure SQL model UUID that provides holdout exposures.
   */
  "exposureSqlModelId": string;
  /**
   * Holdout key logged in the exposure SQL model.
   */
  "key": string;
  /**
   * Display name of the holdout.
   */
  "name": string;
  /**
   * Split properties for warehouse-backed holdouts. If provided, the list must be empty.
   */
  "splitByProperties"?: Array<ExperimentsCreateExperimentV2RequestDataAttributesSplitByPropertiesItems>;
  /**
   * Fraction of traffic in the status quo variant of an `EXTERNAL` holdout. Must be greater than 0 and less than 1.
   */
  "statusQuoWeight": number;
  /**
   * UUID of the holdout's subject type.
   */
  "subjectTypeId": string;
  /**
   * Fraction of eligible subjects enrolled in the holdout, greater than 0 and at most 1.
   */
  "trafficAllocation": number;
  /**
   * Set to `false` when your own flagging system serves traffic and Datadog only analyzes exposures.
   */
  "usesDatadogFeatureFlags": boolean;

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
      required: true,
      format: "uuid",
    },
    key: {
      baseName: "key",
      type: "string",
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
    statusQuoWeight: {
      baseName: "status_quo_weight",
      type: "number",
      required: true,
      format: "double",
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
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ExperimentsCreateExternalHoldoutV2RequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
