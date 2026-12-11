/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApplicationSecurityWafCustomRuleAction } from "./ApplicationSecurityWafCustomRuleAction";
import { ApplicationSecurityWafCustomRuleCondition } from "./ApplicationSecurityWafCustomRuleCondition";
import { ApplicationSecurityWafCustomRuleMetadata } from "./ApplicationSecurityWafCustomRuleMetadata";
import { ApplicationSecurityWafCustomRuleOutput } from "./ApplicationSecurityWafCustomRuleOutput";
import { ApplicationSecurityWafCustomRulePolicy } from "./ApplicationSecurityWafCustomRulePolicy";
import { ApplicationSecurityWafCustomRuleScope } from "./ApplicationSecurityWafCustomRuleScope";
import { ApplicationSecurityWafCustomRuleTags } from "./ApplicationSecurityWafCustomRuleTags";
import { ApplicationSecurityWafCustomRuleTransformer } from "./ApplicationSecurityWafCustomRuleTransformer";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * A WAF custom rule.
 */
export class ApplicationSecurityWafCustomRuleAttributes {
  /**
   * The action to take when the WAF custom rule blocks a request. Cannot be combined with `output`.
   */
  "action"?: ApplicationSecurityWafCustomRuleAction;
  /**
   * Indicates whether the WAF custom rule will block the request. A `business_logic` rule cannot be blocking.
   */
  "blocking": boolean;
  /**
   * Conditions for which the WAF Custom Rule will triggers, all conditions needs to match in order for the WAF
   * rule to trigger.
   */
  "conditions": Array<ApplicationSecurityWafCustomRuleCondition>;
  /**
   * Indicates whether the WAF custom rule is enabled.
   */
  "enabled": boolean;
  /**
   * The Unix timestamp, in seconds, at which the WAF custom rule expires.
   */
  "expireAtSeconds"?: Int64;
  /**
   * Metadata associated with the WAF Custom Rule.
   */
  "metadata"?: ApplicationSecurityWafCustomRuleMetadata;
  /**
   * The name of the WAF custom rule. If another rule has the same name, the rule is renamed to `<name> - N`, with `N` the first number that makes the name unique.
   */
  "name": string;
  /**
   * What the WAF custom rule produces when it matches, instead of an action. Cannot be combined with `action`.
   */
  "output"?: ApplicationSecurityWafCustomRuleOutput;
  /**
   * The path glob for the WAF custom rule.
   */
  "pathGlob"?: string;
  /**
   * Per-policy settings of the WAF custom rule.
   */
  "policies"?: Array<ApplicationSecurityWafCustomRulePolicy>;
  /**
   * The scope of the WAF custom rule.
   */
  "scope"?: Array<ApplicationSecurityWafCustomRuleScope>;
  /**
   * Tags associated with the WAF Custom Rule. The concatenation of category and type will form the security
   * activity field associated with the traces.
   */
  "tags": ApplicationSecurityWafCustomRuleTags;
  /**
   * The transformers applied to the inputs before the conditions are evaluated. At most 10.
   */
  "transformers"?: Array<ApplicationSecurityWafCustomRuleTransformer>;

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
    action: {
      baseName: "action",
      type: "ApplicationSecurityWafCustomRuleAction",
    },
    blocking: {
      baseName: "blocking",
      type: "boolean",
      required: true,
    },
    conditions: {
      baseName: "conditions",
      type: "Array<ApplicationSecurityWafCustomRuleCondition>",
      required: true,
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
      required: true,
    },
    expireAtSeconds: {
      baseName: "expire_at_seconds",
      type: "number",
      format: "int64",
    },
    metadata: {
      baseName: "metadata",
      type: "ApplicationSecurityWafCustomRuleMetadata",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    output: {
      baseName: "output",
      type: "ApplicationSecurityWafCustomRuleOutput",
    },
    pathGlob: {
      baseName: "path_glob",
      type: "string",
    },
    policies: {
      baseName: "policies",
      type: "Array<ApplicationSecurityWafCustomRulePolicy>",
    },
    scope: {
      baseName: "scope",
      type: "Array<ApplicationSecurityWafCustomRuleScope>",
    },
    tags: {
      baseName: "tags",
      type: "ApplicationSecurityWafCustomRuleTags",
      required: true,
    },
    transformers: {
      baseName: "transformers",
      type: "Array<ApplicationSecurityWafCustomRuleTransformer>",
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
    return ApplicationSecurityWafCustomRuleAttributes.attributeTypeMap;
  }

  public constructor() {}
}
