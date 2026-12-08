/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderItemsRequest } from "./FolderItemsRequest";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Existing notebooks and folders to add to the new folder.
 */
export class FolderCreateRelationships {
  /**
   * Notebook and nested folder resource identifiers for a create, add, or remove operation.
   */
  "items"?: FolderItemsRequest;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    items: {
      baseName: "items",
      type: "FolderItemsRequest",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FolderCreateRelationships.attributeTypeMap;
  }

  public constructor() {}
}
