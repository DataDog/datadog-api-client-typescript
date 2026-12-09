/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderNotebookAttributes } from "./FolderNotebookAttributes";
import { FolderNotebookType } from "./FolderNotebookType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A notebook resource returned as direct folder content.
 */
export class FolderNotebookData {
  /**
   * Public notebook metadata returned when listing or including direct folder contents.
   */
  "attributes": FolderNotebookAttributes;
  /**
   * The notebook ID.
   */
  "id": string;
  /**
   * The JSON:API resource type for notebooks.
   */
  "type": FolderNotebookType;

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
      type: "FolderNotebookAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "FolderNotebookType",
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
    return FolderNotebookData.attributeTypeMap;
  }

  public constructor() {}
}
