/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RoutingRuleAppendTransformationType } from "./RoutingRuleAppendTransformationType";
import { RoutingRuleTransformationField } from "./RoutingRuleTransformationField";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Appends text to a Page title or description.
 */
export class RoutingRuleAppendTransformation {
  /**
   * The Page text field to transform.
   */
  "field": RoutingRuleTransformationField;
  /**
   * The non-empty text to append, up to 250 characters.
   */
  "string": string;
  /**
   * Indicates that the transformation appends text to a Page field.
   */
  "type": RoutingRuleAppendTransformationType;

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
    string: {
      baseName: "string",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "RoutingRuleAppendTransformationType",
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
    return RoutingRuleAppendTransformation.attributeTypeMap;
  }

  public constructor() {}
}
