/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderCreateData } from "./FolderCreateData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request to create a notebook folder.
 */
export class FolderCreateRequest {
  /**
   * Data for creating a notebook folder.
   */
  "data": FolderCreateData;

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
      type: "FolderCreateData",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FolderCreateRequest.attributeTypeMap;
  }

  public constructor() {}
}
