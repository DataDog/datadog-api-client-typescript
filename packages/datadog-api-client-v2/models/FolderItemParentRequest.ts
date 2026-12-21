/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderNullableResourceIdentifier } from "./FolderNullableResourceIdentifier";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request to move, file, or detach a notebook or folder by updating its parent relationship.
 */
export class FolderItemParentRequest {
  /**
   * A notebook folder resource identifier, or null when an item has no parent folder.
   */
  "data": FolderNullableResourceIdentifier | null;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    data: {
      baseName: "data",
      type: "FolderNullableResourceIdentifier",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FolderItemParentRequest.attributeTypeMap;
  }

  public constructor() {}
}
