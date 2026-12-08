/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderAttributes } from "./FolderAttributes";
import { FolderType } from "./FolderType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A notebook folder resource.
 */
export class FolderData {
  /**
   * Notebook folder metadata.
   */
  "attributes": FolderAttributes;
  /**
   * The notebook folder UUID.
   */
  "id": string;
  /**
   * The JSON:API resource type for notebook folders.
   */
  "type": FolderType;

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
    attributes: {
      baseName: "attributes",
      type: "FolderAttributes",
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
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FolderData.attributeTypeMap;
  }

  public constructor() {}
}
