/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderDetailData } from "./FolderDetailData";
import { FolderItemData } from "./FolderItemData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A notebook folder response with optional included direct contents.
 */
export class FolderDetailResponse {
  /**
   * A notebook folder resource with direct-content relationship linkage.
   */
  "data": FolderDetailData;
  /**
   * Visible notebooks and nested folders ordered by membership creation time from newest to oldest.
   */
  "included"?: Array<FolderItemData>;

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
    data: {
      baseName: "data",
      type: "FolderDetailData",
      required: true,
    },
    included: {
      baseName: "included",
      type: "Array<FolderItemData>",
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
    return FolderDetailResponse.attributeTypeMap;
  }

  public constructor() {}
}
