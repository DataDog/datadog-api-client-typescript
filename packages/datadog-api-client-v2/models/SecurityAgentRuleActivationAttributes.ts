/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Activation status and compatibility metadata for a Cloud SIEM detection rule.
 */
export class SecurityAgentRuleActivationAttributes {
  /**
   * Whether this detection rule is compatible with Bits Security Analyst.
   */
  "compatible": boolean;
  /**
   * Whether Bits Security Analyst investigations are enabled for this detection rule.
   */
  "enabled": boolean;
  /**
   * Cloud SIEM rule type (for example, `log_detection` or `signal_correlation`), or an empty string when the rule type is not available.
   */
  "ruleType": string;
  /**
   * Timestamp when the activation state was last modified, or `null` if never explicitly configured.
   */
  "updatedAt"?: Date;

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
    compatible: {
      baseName: "compatible",
      type: "boolean",
      required: true,
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
      required: true,
    },
    ruleType: {
      baseName: "rule_type",
      type: "string",
      required: true,
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      format: "date-time",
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
    return SecurityAgentRuleActivationAttributes.attributeTypeMap;
  }

  public constructor() {}
}
