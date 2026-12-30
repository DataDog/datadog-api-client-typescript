/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RuleIncludedTemplateAttributes } from "./RuleIncludedTemplateAttributes";
import { RuleIncludedTemplateType } from "./RuleIncludedTemplateType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The default policy of a built-in rule, returned with `include=template`.
 * Returned only for built-in rules that have a default DDSQL query. Its ID is the ID of the built-in rule template.
 */
export class RuleIncludedTemplate {
  /**
   * Attributes of a built-in rule template.
   */
  "attributes"?: RuleIncludedTemplateAttributes;
  /**
   * The ID of the built-in rule template.
   */
  "id": string;
  /**
   * The JSON:API type for a built-in rule template.
   */
  "type": RuleIncludedTemplateType;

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
      type: "RuleIncludedTemplateAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "RuleIncludedTemplateType",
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
    return RuleIncludedTemplate.attributeTypeMap;
  }

  public constructor() {}
}
