/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApplicationSecurityPolicyProtectionPreset } from "./ApplicationSecurityPolicyProtectionPreset";
import { ApplicationSecurityPolicyRuleOverride } from "./ApplicationSecurityPolicyRuleOverride";
import { ApplicationSecurityPolicyRulesetOverride } from "./ApplicationSecurityPolicyRulesetOverride";
import { ApplicationSecurityPolicyScope } from "./ApplicationSecurityPolicyScope";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Update a WAF policy.
 */
export class ApplicationSecurityPolicyUpdateAttributes {
  /**
   * Description of the WAF policy.
   */
  "description": string;
  /**
   * Make this policy the default policy. The default policy is applied to
   * every service not specifically assigned to another policy.
   */
  "isDefault": boolean;
  /**
   * The name of the WAF policy.
   */
  "name": string;
  /**
   * Presets enabled on this policy. Unknown presets are ignored.
   */
  "protectionPresets": Array<ApplicationSecurityPolicyProtectionPreset>;
  /**
   * Rule overrides applied by the policy.
   */
  "rules": Array<ApplicationSecurityPolicyRuleOverride>;
  /**
   * Deprecated: Ruleset overrides. Use `protectionPresets` instead.
   */
  "rulesets"?: Array<ApplicationSecurityPolicyRulesetOverride>;
  /**
   * The scope of the WAF policy.
   */
  "scope": Array<ApplicationSecurityPolicyScope>;
  /**
   * Version of the WAF ruleset maintained by Datadog used by this policy. `0`, the default, uses the latest release. A negative value returns a `400` error.
   */
  "version": Int64;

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
    description: {
      baseName: "description",
      type: "string",
      required: true,
    },
    isDefault: {
      baseName: "isDefault",
      type: "boolean",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    protectionPresets: {
      baseName: "protectionPresets",
      type: "Array<ApplicationSecurityPolicyProtectionPreset>",
      required: true,
    },
    rules: {
      baseName: "rules",
      type: "Array<ApplicationSecurityPolicyRuleOverride>",
      required: true,
    },
    rulesets: {
      baseName: "rulesets",
      type: "Array<ApplicationSecurityPolicyRulesetOverride>",
    },
    scope: {
      baseName: "scope",
      type: "Array<ApplicationSecurityPolicyScope>",
      required: true,
    },
    version: {
      baseName: "version",
      type: "number",
      required: true,
      format: "int64",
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
    return ApplicationSecurityPolicyUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
