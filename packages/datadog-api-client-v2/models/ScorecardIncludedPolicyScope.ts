/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ScorecardIncludedPolicyScopeAttributes } from "./ScorecardIncludedPolicyScopeAttributes";
import { ScorecardIncludedPolicyScopeType } from "./ScorecardIncludedPolicyScopeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The entities a rule or campaign applies to. For a rule, it is returned on create and update when the rule has a scope, and with `include=policy_scope` on list.
 * For a campaign, it is returned whenever the campaign has a scope. Its ID is the ID of the rule or campaign.
 */
export class ScorecardIncludedPolicyScope {
  /**
   * Attributes of a policy scope.
   */
  "attributes"?: ScorecardIncludedPolicyScopeAttributes;
  /**
   * The ID of the rule or campaign the scope belongs to.
   */
  "id": string;
  /**
   * The JSON:API type for a policy scope.
   */
  "type": ScorecardIncludedPolicyScopeType;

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
    attributes: {
      baseName: "attributes",
      type: "ScorecardIncludedPolicyScopeAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ScorecardIncludedPolicyScopeType",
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
    return ScorecardIncludedPolicyScope.attributeTypeMap;
  }

  public constructor() {}
}
