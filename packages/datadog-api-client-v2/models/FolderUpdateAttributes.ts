/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes to update on an existing notebook folder. At least one property must be provided.
 */
export class FolderUpdateAttributes {
  /**
   * New freeform text describing the notebook folder. Set this property to null to clear it.
   */
  "description"?: string;
  /**
   * A new display name for the notebook folder.
   */
  "name"?: string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    description: {
      baseName: "description",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FolderUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
