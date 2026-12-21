/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderAuthor } from "./FolderAuthor";
import { FolderBreadcrumb } from "./FolderBreadcrumb";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Notebook folder metadata.
 */
export class FolderAttributes {
  /**
   * The user who created the notebook folder.
   */
  "author": FolderAuthor | null;
  /**
   * The UUID of the user who created the notebook folder.
   */
  "authorId": string;
  /**
   * Notebook folder ancestors ordered from the root folder to the immediate parent.
   */
  "breadcrumbs": Array<FolderBreadcrumb>;
  /**
   * The notebook folder creation time.
   */
  "createdAt": Date;
  /**
   * Optional freeform text describing the notebook folder.
   */
  "description": string | null;
  /**
   * The number of active nested notebook folders.
   */
  "folderCount": Int64;
  /**
   * Whether the requesting user has favorited the notebook folder.
   */
  "isFavorited": boolean;
  /**
   * The notebook folder last modification time.
   */
  "modifiedAt": Date;
  /**
   * The notebook folder display name.
   */
  "name": string;
  /**
   * The non-negative count of notebooks visible to the requesting user. Mutation responses can return null
   * when the operation does not hydrate authorization-aware counts.
   */
  "notebookCount": Int64 | null;
  /**
   * A saved query associated with a notebook folder.
   */
  "query": { [key: string]: any } | null;
  /**
   * The root ancestor UUID, or null when this notebook folder is a root.
   */
  "rootFolderId": string | null;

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
    authorId: {
      baseName: "author_id",
      type: "string",
      required: true,
      format: "uuid",
    },
    breadcrumbs: {
      baseName: "breadcrumbs",
      type: "Array<FolderBreadcrumb>",
      required: true,
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    description: {
      baseName: "description",
      type: "string",
      required: true,
    },
    folderCount: {
      baseName: "folder_count",
      type: "number",
      required: true,
      format: "int64",
    },
    isFavorited: {
      baseName: "is_favorited",
      type: "boolean",
      required: true,
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    notebookCount: {
      baseName: "notebook_count",
      type: "number",
      required: true,
      format: "int64",
    },
    query: {
      baseName: "query",
      type: "{ [key: string]: any; }",
      required: true,
    },
    rootFolderId: {
      baseName: "root_folder_id",
      type: "string",
      required: true,
      format: "uuid",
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
    return FolderAttributes.attributeTypeMap;
  }

  public constructor() {}
}
