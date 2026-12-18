/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsExperimentHoldoutV2DTODataAttributesHoldoutType } from "./ExperimentsExperimentHoldoutV2DTODataAttributesHoldoutType";
import { ExperimentsHoldoutConfigurationV2 } from "./ExperimentsHoldoutConfigurationV2";
import { ExperimentsHoldoutV2DTODataAttributesState } from "./ExperimentsHoldoutV2DTODataAttributesState";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a holdout record.
 */
export class ExperimentsHoldoutV2DTODataAttributes {
  /**
   * End of the holdout analysis window.
   */
  "analysisEnd"?: Date;
  /**
   * Start of the holdout analysis window.
   */
  "analysisStart"?: Date;
  /**
   * Writable metric groups and split properties returned when `include=configuration` is requested.
   */
  "configuration"?: ExperimentsHoldoutConfigurationV2;
  /**
   * End of the experiment inclusion window.
   */
  "experimentInclusionEnd"?: Date;
  /**
   * Start of the experiment inclusion window.
   */
  "experimentInclusionStart"?: Date;
  /**
   * Exposure SQL model UUID for warehouse-backed holdouts. Null for Datadog-logged holdouts.
   */
  "exposureSqlModelId"?: string;
  /**
   * How Datadog serves a MANAGED holdout. GLOBAL holdouts apply to every eligible experiment of a subject type. SELECTIVE holdouts apply only to the experiments attached to them. Null for EXTERNAL holdouts.
   */
  "holdoutType"?: ExperimentsExperimentHoldoutV2DTODataAttributesHoldoutType;
  /**
   * Unique key of the holdout.
   */
  "key"?: string;
  /**
   * Display name of the holdout.
   */
  "name"?: string;
  /**
   * Lifecycle phase of the holdout.
   */
  "state"?: ExperimentsHoldoutV2DTODataAttributesState;
  /**
   * Read-only after creation. Fraction of traffic in the status quo variant of an `EXTERNAL` holdout. Returned only when `include=configuration` is requested.
   */
  "statusQuoWeight"?: number;
  /**
   * UUID of the holdout's subject type.
   */
  "subjectTypeId"?: string;
  /**
   * Fraction of eligible subjects enrolled in the holdout, from 0 to 1.
   */
  "trafficAllocation"?: number;
  /**
   * Whether Datadog serves this holdout through its feature flags. When false, your flagging system serves the holdout and Datadog analyzes its exposures.
   */
  "usesDatadogFeatureFlags"?: boolean;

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
    analysisEnd: {
      baseName: "analysis_end",
      type: "Date",
      format: "date-time",
    },
    analysisStart: {
      baseName: "analysis_start",
      type: "Date",
      format: "date-time",
    },
    configuration: {
      baseName: "configuration",
      type: "ExperimentsHoldoutConfigurationV2",
    },
    experimentInclusionEnd: {
      baseName: "experiment_inclusion_end",
      type: "Date",
      format: "date-time",
    },
    experimentInclusionStart: {
      baseName: "experiment_inclusion_start",
      type: "Date",
      format: "date-time",
    },
    exposureSqlModelId: {
      baseName: "exposure_sql_model_id",
      type: "string",
      format: "uuid",
    },
    holdoutType: {
      baseName: "holdout_type",
      type: "ExperimentsExperimentHoldoutV2DTODataAttributesHoldoutType",
    },
    key: {
      baseName: "key",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    state: {
      baseName: "state",
      type: "ExperimentsHoldoutV2DTODataAttributesState",
    },
    statusQuoWeight: {
      baseName: "status_quo_weight",
      type: "number",
      format: "double",
    },
    subjectTypeId: {
      baseName: "subject_type_id",
      type: "string",
      format: "uuid",
    },
    trafficAllocation: {
      baseName: "traffic_allocation",
      type: "number",
      format: "double",
    },
    usesDatadogFeatureFlags: {
      baseName: "uses_datadog_feature_flags",
      type: "boolean",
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
    return ExperimentsHoldoutV2DTODataAttributes.attributeTypeMap;
  }

  public constructor() {}
}
