/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RoutingRuleAddTagsTransformationType } from "./RoutingRuleAddTagsTransformationType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Adds tags to a Page. A maximum of 25 tags can be added across all add_tags transformations in one rule.
 */
export class RoutingRuleAddTagsTransformation {
  /**
   * Tags to add to the Page.
   */
  "tags": Array<string>;
  /**
   * Indicates that the transformation adds tags to a Page.
   */
  "type": RoutingRuleAddTagsTransformationType;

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
    tags: {
      baseName: "tags",
      type: "Array<string>",
      required: true,
    },
    type: {
      baseName: "type",
      type: "RoutingRuleAddTagsTransformationType",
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
    return RoutingRuleAddTagsTransformation.attributeTypeMap;
  }

  public constructor() {}
}
