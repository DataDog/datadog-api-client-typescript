/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RuleIncludedPolicyScopeDiagnosticsAttributes } from "./RuleIncludedPolicyScopeDiagnosticsAttributes";
import { RuleIncludedPolicyScopeDiagnosticsType } from "./RuleIncludedPolicyScopeDiagnosticsType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Parts of a rule's legacy `scope_query` that its `policy_scope` cannot express, returned with `include=policy_scope_diagnostics`.
 * Returned only for rules that have such parts. Its ID is the ID of the rule.
 */
export class RuleIncludedPolicyScopeDiagnostics {
  /**
   * Attributes of rule policy scope diagnostics.
   */
  "attributes"?: RuleIncludedPolicyScopeDiagnosticsAttributes;
  /**
   * The unique ID for a scorecard rule.
   */
  "id": string;
  /**
   * The JSON:API type for rule policy scope diagnostics.
   */
  "type": RuleIncludedPolicyScopeDiagnosticsType;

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
      type: "RuleIncludedPolicyScopeDiagnosticsAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "RuleIncludedPolicyScopeDiagnosticsType",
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
    return RuleIncludedPolicyScopeDiagnostics.attributeTypeMap;
  }

  public constructor() {}
}
