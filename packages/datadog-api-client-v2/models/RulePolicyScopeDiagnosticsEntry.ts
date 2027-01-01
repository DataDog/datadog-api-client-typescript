/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RulePolicyScopeDiagnosticsTerm } from "./RulePolicyScopeDiagnosticsTerm";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The parts of the scope of one entity kind that the policy scope cannot express.
 */
export class RulePolicyScopeDiagnosticsEntry {
  /**
   * Query terms that the policy scope drops.
   */
  "droppedFields": Array<RulePolicyScopeDiagnosticsTerm>;
  /**
   * The entity kind.
   */
  "kind": string;
  /**
   * Query terms that the policy scope cannot model, such as comparisons or ranges.
   */
  "unsupportedNodes"?: Array<RulePolicyScopeDiagnosticsTerm>;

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
    droppedFields: {
      baseName: "dropped_fields",
      type: "Array<RulePolicyScopeDiagnosticsTerm>",
      required: true,
    },
    kind: {
      baseName: "kind",
      type: "string",
      required: true,
    },
    unsupportedNodes: {
      baseName: "unsupported_nodes",
      type: "Array<RulePolicyScopeDiagnosticsTerm>",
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
    return RulePolicyScopeDiagnosticsEntry.attributeTypeMap;
  }

  public constructor() {}
}
