/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A detection rule's Bits Security Analyst setting.
 */
export class SecurityAgentDetectionRuleAttributes {
  /**
   * Whether Bits Security Analyst can investigate the rule's signals. Only an eligible rule can be turned
   * on. Eligibility can change, for example when the rule is disabled.
   */
  "eligible": boolean;
  /**
   * Whether Bits Security Analyst is turned on for the rule, as its toggle in the settings shows: `false`
   * when the toggle was never set. A rule whose toggle was never set can still be investigated. Send
   * `false` to make sure it is not.
   * Turning Bits Security Analyst off for the organization turns every rule off. Turning it on turns on
   * most eligible rules of medium severity or higher; list the rules to see which ones are on.
   */
  "enabled": boolean;
  /**
   * The name of the detection rule.
   */
  "name": string;
  /**
   * The rule's distinct severities, highest first. Known values: `critical`, `high`, `medium`, `low`,
   * `info`.
   */
  "severities": Array<string>;
  /**
   * The log sources the rule's metadata names. Empty when it names none.
   */
  "sources": Array<string>;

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
    eligible: {
      baseName: "eligible",
      type: "boolean",
      required: true,
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    severities: {
      baseName: "severities",
      type: "Array<string>",
      required: true,
    },
    sources: {
      baseName: "sources",
      type: "Array<string>",
      required: true,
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
    return SecurityAgentDetectionRuleAttributes.attributeTypeMap;
  }

  public constructor() {}
}
