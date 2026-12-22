/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SignalGroupingStrategyKeyPart } from "./SignalGroupingStrategyKeyPart";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The resolved strategy definition.
 */
export class SignalGroupingStrategyDefinition {
  /**
   * Values extracted from a matching security signal for the query template.
   */
  "keyParts": Array<SignalGroupingStrategyKeyPart>;
  /**
   * The period, in seconds, used to search for related security signals.
   */
  "lookback": Int64;
  /**
   * The Event Platform expression used to match a triggering security signal.
   */
  "matchingExpression": string;
  /**
   * The Event Platform query template used to find related security signals.
   */
  "queryTemplate": string;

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
    keyParts: {
      baseName: "key_parts",
      type: "Array<SignalGroupingStrategyKeyPart>",
      required: true,
    },
    lookback: {
      baseName: "lookback",
      type: "number",
      required: true,
      format: "int64",
    },
    matchingExpression: {
      baseName: "matching_expression",
      type: "string",
      required: true,
    },
    queryTemplate: {
      baseName: "query_template",
      type: "string",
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
    return SignalGroupingStrategyDefinition.attributeTypeMap;
  }

  public constructor() {}
}
