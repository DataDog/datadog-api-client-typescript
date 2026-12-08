/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderNullableResourceIdentifier } from "./FolderNullableResourceIdentifier";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The updated parent folder relationship.
 */
export class FolderItemParentResponse {
  /**
   * A notebook folder resource identifier, or null when an item has no parent folder.
   */
  "data": FolderNullableResourceIdentifier | null;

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
      type: "FolderNullableResourceIdentifier",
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
    return FolderItemParentResponse.attributeTypeMap;
  }

  public constructor() {}
}
