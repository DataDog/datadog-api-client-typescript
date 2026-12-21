/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderItemResourceIdentifier } from "./FolderItemResourceIdentifier";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Notebook and nested folder resource identifiers for a create, add, or remove operation.
 */
export class FolderItemsRequest {
  /**
   * Notebook and nested folder resource identifiers.
   */
  "data": Array<FolderItemResourceIdentifier>;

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
      type: "Array<FolderItemResourceIdentifier>",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FolderItemsRequest.attributeTypeMap;
  }

  public constructor() {}
}
