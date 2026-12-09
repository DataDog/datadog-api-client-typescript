/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { PostmortemCellDefinitionType } from "./PostmortemCellDefinitionType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Definition of a postmortem Markdown cell
 */
export class PostmortemCellDefinition {
  /**
   * The content of the cell in Markdown format
   */
  "text": string;
  /**
   * The type of the postmortem cell's content.
   */
  "type": PostmortemCellDefinitionType;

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
    text: {
      baseName: "text",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "PostmortemCellDefinitionType",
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
    return PostmortemCellDefinition.attributeTypeMap;
  }

  public constructor() {}
}
