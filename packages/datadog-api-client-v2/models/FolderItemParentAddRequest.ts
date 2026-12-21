/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderResourceIdentifier } from "./FolderResourceIdentifier";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request to move a notebook or folder into a parent folder.
 */
export class FolderItemParentAddRequest {
  /**
   * A notebook folder resource identifier.
   */
  "data": FolderResourceIdentifier;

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
      type: "FolderResourceIdentifier",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FolderItemParentAddRequest.attributeTypeMap;
  }

  public constructor() {}
}
