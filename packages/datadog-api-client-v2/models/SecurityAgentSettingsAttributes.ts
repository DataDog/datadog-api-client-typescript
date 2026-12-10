/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGroupingSettings } from "./SecurityAgentGroupingSettings";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Organization settings for Bits Security Analyst.
 */
export class SecurityAgentSettingsAttributes {
  /**
   * Whether Bits Security Analyst investigations are enabled for the organization.
   */
  "activated": boolean;
  /**
   * Minimum count of prior benign investigations before suggesting rule tuning (`>= 1`).
   */
  "benignNoiseThreshold": Int64;
  /**
   * Optional signal filter query limiting which signals Bits Security Analyst investigates.
   */
  "filterQuery": string;
  /**
   * Signal grouping configuration for Bits Security Analyst investigations.
   */
  "groupingSettings": SecurityAgentGroupingSettings;
  /**
   * Whether Bits Security Analyst runs in standalone mode.
   */
  "isStandalone": boolean;
  /**
   * Minimum percentage of signals filtered before suggesting a rule tuning adjustment (`1` to `100`).
   */
  "minFilteredPct": number;
  /**
   * Minimum Cloud SIEM signal severity investigated by Bits Security Analyst
   * (`0` = info, `1` = low, `2` = medium, `3` = high, `4` = critical).
   */
  "minSeverity": number;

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
    activated: {
      baseName: "activated",
      type: "boolean",
      required: true,
    },
    benignNoiseThreshold: {
      baseName: "benign_noise_threshold",
      type: "number",
      required: true,
      format: "int64",
    },
    filterQuery: {
      baseName: "filter_query",
      type: "string",
      required: true,
    },
    groupingSettings: {
      baseName: "grouping_settings",
      type: "SecurityAgentGroupingSettings",
      required: true,
    },
    isStandalone: {
      baseName: "is_standalone",
      type: "boolean",
      required: true,
    },
    minFilteredPct: {
      baseName: "min_filtered_pct",
      type: "number",
      required: true,
      format: "int32",
    },
    minSeverity: {
      baseName: "min_severity",
      type: "number",
      required: true,
      format: "int32",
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
    return SecurityAgentSettingsAttributes.attributeTypeMap;
  }

  public constructor() {}
}
