/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderType } from "./FolderType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A notebook folder resource identifier.
 */
export class FolderResourceIdentifier {
  /**
   * The nested folder UUID.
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
    return FolderResourceIdentifier.attributeTypeMap;
  }

  public constructor() {}
}
