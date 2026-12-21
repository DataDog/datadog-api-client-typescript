/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderType } from "./FolderType";
import { FolderUpdateAttributes } from "./FolderUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for updating a notebook folder.
 */
export class FolderUpdateData {
  /**
   * Attributes to update on an existing notebook folder. At least one property must be provided.
   */
  "attributes": FolderUpdateAttributes;
  /**
   * The notebook folder UUID. This must match the UUID in the request path.
   */
  "id": string;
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
      type: "FolderUpdateAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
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
    return FolderUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
