/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGroupingSettings } from "./SecurityAgentGroupingSettings";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes to partially update on Bits Security Analyst organization settings.
 */
export class SecurityAgentSettingsUpdateAttributes {
  /**
   * Enable or pause Bits Security Analyst investigations. Activation does not auto-enable rules; pausing is
   * non-destructive and preserves existing rule activations, filter query, and minimum severity.
   */
  "activated"?: boolean;
  /**
   * Minimum count of prior benign investigations before suggesting rule tuning (`>= 1`).
   */
  "benignNoiseThreshold"?: Int64;
  /**
   * Signal filter query limiting which signals Bits Security Analyst investigates.
   */
  "filterQuery"?: string;
  /**
   * Signal grouping configuration for Bits Security Analyst investigations.
   */
  "groupingSettings"?: SecurityAgentGroupingSettings;
  /**
   * Whether Bits Security Analyst runs in standalone mode.
   */
  "isStandalone"?: boolean;
  /**
   * Minimum percentage of signals filtered before suggesting a rule tuning adjustment (`1` to `100`).
   */
  "minFilteredPct"?: number;
  /**
   * Minimum Cloud SIEM signal severity investigated by Bits Security Analyst
   * (`0` = info, `1` = low, `2` = medium, `3` = high, `4` = critical).
   */
  "minSeverity"?: number;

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
    },
    benignNoiseThreshold: {
      baseName: "benign_noise_threshold",
      type: "number",
      format: "int64",
    },
    filterQuery: {
      baseName: "filter_query",
      type: "string",
    },
    groupingSettings: {
      baseName: "grouping_settings",
      type: "SecurityAgentGroupingSettings",
    },
    isStandalone: {
      baseName: "is_standalone",
      type: "boolean",
    },
    minFilteredPct: {
      baseName: "min_filtered_pct",
      type: "number",
      format: "int32",
    },
    minSeverity: {
      baseName: "min_severity",
      type: "number",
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
    return SecurityAgentSettingsUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
