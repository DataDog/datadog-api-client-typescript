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
 * Create a new WAF policy.
 */
export class ApplicationSecurityPolicyCreateAttributes {
  /**
   * When creating a new policy, clone the policy indicated by this identifier. The new policy copies the base policy's protection presets. For a custom base policy, it also copies the description, version, and rule overrides. Fields sent in the request override the copied values. The base policy's scope is not copied. An unknown identifier returns a `404` error.
   */
  "basedOn": string;
  /**
   * Description of the WAF policy.
   */
  "description": string;
  /**
   * Make this policy the default policy. The default policy is applied to
   * every service not specifically assigned to another policy.
   */
  "isDefault"?: boolean;
  /**
   * The name of the WAF policy.
   */
  "name": string;
  /**
   * Presets enabled on this policy. Unknown presets are ignored.
   */
  "protectionPresets"?: Array<ApplicationSecurityPolicyProtectionPreset>;
  /**
   * Rule overrides applied by the policy.
   */
  "rules"?: Array<ApplicationSecurityPolicyRuleOverride>;
  /**
   * Deprecated: Ruleset overrides. Use `protectionPresets` instead.
   */
  "rulesets"?: Array<ApplicationSecurityPolicyRulesetOverride>;
  /**
   * The scope of the WAF policy.
   */
  "scope"?: Array<ApplicationSecurityPolicyScope>;
  /**
   * Version of the WAF ruleset maintained by Datadog used by this policy. `0`, the default, uses the latest release. A negative value returns a `400` error.
   */
  "version"?: Int64;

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
    basedOn: {
      baseName: "basedOn",
      type: "string",
      required: true,
    },
    description: {
      baseName: "description",
      type: "string",
      required: true,
    },
    isDefault: {
      baseName: "isDefault",
      type: "boolean",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    protectionPresets: {
      baseName: "protectionPresets",
      type: "Array<ApplicationSecurityPolicyProtectionPreset>",
    },
    rules: {
      baseName: "rules",
      type: "Array<ApplicationSecurityPolicyRuleOverride>",
    },
    rulesets: {
      baseName: "rulesets",
      type: "Array<ApplicationSecurityPolicyRulesetOverride>",
    },
    scope: {
      baseName: "scope",
      type: "Array<ApplicationSecurityPolicyScope>",
    },
    version: {
      baseName: "version",
      type: "number",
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
    return ApplicationSecurityPolicyCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
