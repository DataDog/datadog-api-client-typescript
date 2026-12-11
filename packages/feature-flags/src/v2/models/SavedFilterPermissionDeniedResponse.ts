import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { SavedFilterPermissionDeniedData } from "./SavedFilterPermissionDeniedData";

/**
 * The caller lacks edit permission on one or more feature flags that reference this saved filter, or on one or more of their environments.
 */
export class SavedFilterPermissionDeniedResponse {
  /**
   * The caller lacks edit permission on one or more feature flags that reference this saved filter, or on one or more of their environments.
   */
  "data": SavedFilterPermissionDeniedData;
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
      type: "SavedFilterPermissionDeniedData",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return SavedFilterPermissionDeniedResponse.attributeTypeMap;
  }

  public constructor() {}
}
