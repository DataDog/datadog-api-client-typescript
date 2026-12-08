/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderNotebookType } from "./FolderNotebookType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A notebook resource identifier.
 */
export class FolderNotebookResourceIdentifier {
  /**
   * The notebook ID.
   */
  "id": string;
  /**
   * The JSON:API resource type for notebooks.
   */
  "type": FolderNotebookType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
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
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FolderNotebookResourceIdentifier.attributeTypeMap;
  }

  public constructor() {}
}
