/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RulePolicyScopeDiagnosticsEntry } from "./RulePolicyScopeDiagnosticsEntry";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of rule policy scope diagnostics.
 */
export class RuleIncludedPolicyScopeDiagnosticsAttributes {
  /**
   * One entry per entity kind that lost part of its scope.
   */
  "scopes"?: Array<RulePolicyScopeDiagnosticsEntry>;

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
      type: "Array<RulePolicyScopeDiagnosticsEntry>",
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
    return RuleIncludedPolicyScopeDiagnosticsAttributes.attributeTypeMap;
  }

  public constructor() {}
}
