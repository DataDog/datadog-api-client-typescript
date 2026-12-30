/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ScorecardPolicyScopeEntry } from "./ScorecardPolicyScopeEntry";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The entities a rule or campaign applies to, as one entity query per kind. Replaces `scope_query` on rules and `entity_scope` on campaigns; do not send both.
 */
export class ScorecardPolicyScope {
  /**
   * One entry per entity kind. Each kind can appear only once.
   */
  "scopes": Array<ScorecardPolicyScopeEntry>;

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
    scopes: {
      baseName: "scopes",
      type: "Array<ScorecardPolicyScopeEntry>",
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
    return ScorecardPolicyScope.attributeTypeMap;
  }

  public constructor() {}
}
