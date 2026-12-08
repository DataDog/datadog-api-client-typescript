/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderCreateAttributes } from "./FolderCreateAttributes";
import { FolderCreateRelationships } from "./FolderCreateRelationships";
import { FolderType } from "./FolderType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for creating a notebook folder.
 */
export class FolderCreateData {
  /**
   * Attributes for a new notebook folder.
   */
  "attributes": FolderCreateAttributes;
  /**
   * Existing notebooks and folders to add to the new folder.
   */
  "relationships"?: FolderCreateRelationships;
  /**
   * The JSON:API resource type for notebook folders.
   */
  "type": FolderType;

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
      type: "FolderCreateAttributes",
      required: true,
    },
    relationships: {
      baseName: "relationships",
      type: "FolderCreateRelationships",
    },
    type: {
      baseName: "type",
      type: "FolderType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FolderCreateData.attributeTypeMap;
  }

  public constructor() {}
}
