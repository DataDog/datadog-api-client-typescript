/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderAuthor } from "./FolderAuthor";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Public notebook metadata returned when listing or including direct folder contents.
 */
export class FolderNotebookAttributes {
  /**
   * The user who created the notebook folder.
   */
  "author": FolderAuthor | null;
  /**
   * The notebook's last modification time, when available.
   */
  "modifiedAt": Date | null;
  /**
   * The notebook type.
   */
  "notebookType": string | null;
  /**
   * Tags associated with a notebook in a folder.
   */
  "tags": Array<string> | null;
  /**
   * The notebook title, when visible.
   */
  "title": string | null;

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
    author: {
      baseName: "author",
      type: "FolderAuthor",
      required: true,
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    notebookType: {
      baseName: "notebook_type",
      type: "string",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
      required: true,
    },
    title: {
      baseName: "title",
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
    return FolderNotebookAttributes.attributeTypeMap;
  }

  public constructor() {}
}
