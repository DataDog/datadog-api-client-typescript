/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderData } from "./FolderData";
import { FolderListMeta } from "./FolderListMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A paginated notebook folder list.
 */
export class FolderListResponse {
  /**
   * Notebook folders on the requested page.
   */
  "data": Array<FolderData>;
  /**
   * Metadata for a notebook folder list.
   */
  "meta": FolderListMeta;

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
      type: "Array<FolderData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "FolderListMeta",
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
    return FolderListResponse.attributeTypeMap;
  }

  public constructor() {}
}
