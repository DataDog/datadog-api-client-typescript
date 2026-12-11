import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { GCPUsageCostConfigPatchRequestAttributes } from "./GCPUsageCostConfigPatchRequestAttributes";
import { GCPUsageCostConfigPatchRequestType } from "./GCPUsageCostConfigPatchRequestType";

/**
 * Google Cloud Usage Cost config patch data.
 */
export class GCPUsageCostConfigPatchData {
  /**
   * Attributes for Google Cloud Usage Cost config patch request. Send `is_enabled` alone to change the account status, or `is_enabled: true` with `cud_metadata_config` to update the committed use discount (CUD) metadata export. A CUD metadata update never changes the account status.
   */
  "attributes": GCPUsageCostConfigPatchRequestAttributes;
  /**
   * Type of Google Cloud Usage Cost config patch request.
   */
  "type": GCPUsageCostConfigPatchRequestType;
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
      type: "GCPUsageCostConfigPatchRequestAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "GCPUsageCostConfigPatchRequestType",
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
    return GCPUsageCostConfigPatchData.attributeTypeMap;
  }

  public constructor() {}
}
