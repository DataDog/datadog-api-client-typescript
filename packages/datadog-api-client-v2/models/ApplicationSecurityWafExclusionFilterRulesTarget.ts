/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApplicationSecurityWafExclusionFilterRulesTargetTags } from "./ApplicationSecurityWafExclusionFilterRulesTargetTags";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Target WAF rules based either on an identifier or tags. When `rule_id` is set, `tags` is ignored. An item with neither `rule_id` nor `tags` returns a `400` error.
 */
export class ApplicationSecurityWafExclusionFilterRulesTarget {
  /**
   * Target a single WAF rule based on its identifier.
   */
  "ruleId"?: string;
  /**
   * The name of the WAF rule targeted by `rule_id`.
   */
  "ruleName"?: string;
  /**
   * Target multiple WAF rules based on their tags.
   */
  "tags"?: ApplicationSecurityWafExclusionFilterRulesTargetTags;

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
    ruleId: {
      baseName: "rule_id",
      type: "string",
    },
    ruleName: {
      baseName: "rule_name",
      type: "string",
    },
    tags: {
      baseName: "tags",
      type: "ApplicationSecurityWafExclusionFilterRulesTargetTags",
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
    return ApplicationSecurityWafExclusionFilterRulesTarget.attributeTypeMap;
  }

  public constructor() {}
}
