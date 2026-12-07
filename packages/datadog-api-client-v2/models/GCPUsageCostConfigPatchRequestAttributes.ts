/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GCPCudMetadataConfigPatch } from "./GCPCudMetadataConfigPatch";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for Google Cloud Usage Cost config patch request. Send `is_enabled` alone to change the account status, or `is_enabled: true` with `cud_metadata_config` to update the committed use discount (CUD) metadata export. A CUD metadata update never changes the account status.
 */
export class GCPUsageCostConfigPatchRequestAttributes {
  /**
   * The BigQuery table that holds the Google Cloud committed use discount (CUD) metadata export. Send `project_id`, `dataset_id`, and `table_id` to set the export, or an empty object to turn it off.
   */
  "cudMetadataConfig"?: GCPCudMetadataConfigPatch;
  /**
   * Whether or not the Cloud Cost Management account is enabled. Must be `true` when `cud_metadata_config` is sent. In that case, the account status doesn't change.
   */
  "isEnabled": boolean;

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
    cudMetadataConfig: {
      baseName: "cud_metadata_config",
      type: "GCPCudMetadataConfigPatch",
    },
    isEnabled: {
      baseName: "is_enabled",
      type: "boolean",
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
    return GCPUsageCostConfigPatchRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
