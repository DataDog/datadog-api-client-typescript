/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RoutingRuleTransformationField } from "./RoutingRuleTransformationField";
import { RoutingRuleUppercaseTransformationType } from "./RoutingRuleUppercaseTransformationType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Converts a Page title or description to uppercase.
 */
export class RoutingRuleUppercaseTransformation {
  /**
   * The Page text field to transform.
   */
  "field": RoutingRuleTransformationField;
  /**
   * Indicates that the transformation uppercases a Page text field.
   */
  "type": RoutingRuleUppercaseTransformationType;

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
    field: {
      baseName: "field",
      type: "RoutingRuleTransformationField",
      required: true,
    },
    type: {
      baseName: "type",
      type: "RoutingRuleUppercaseTransformationType",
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
    return RoutingRuleUppercaseTransformation.attributeTypeMap;
  }

  public constructor() {}
}
