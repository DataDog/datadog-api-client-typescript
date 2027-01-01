/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ScorecardPolicyScopeEntry } from "./ScorecardPolicyScopeEntry";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a policy scope.
 */
export class ScorecardIncludedPolicyScopeAttributes {
  /**
   * One entry per entity kind.
   */
  "scopes"?: Array<ScorecardPolicyScopeEntry>;
  /**
   * The entity kinds the scope can use. Set only on built-in rules, which cannot be scoped to other kinds.
   */
  "supportedKinds"?: Array<string>;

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
    },
    supportedKinds: {
      baseName: "supported_kinds",
      type: "Array<string>",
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
    return ScorecardIncludedPolicyScopeAttributes.attributeTypeMap;
  }

  public constructor() {}
}
