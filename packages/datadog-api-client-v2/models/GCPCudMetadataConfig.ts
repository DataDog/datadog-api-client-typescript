/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The BigQuery table that holds the Google Cloud committed use discount (CUD) metadata export. Responses include it only when CUD metadata is configured for the account. CUD metadata is not available on the Government sites (US1-FED and US2-FED).
 */
export class GCPCudMetadataConfig {
  /**
   * The BigQuery dataset ID of the CUD metadata export.
   */
  "datasetId": string;
  /**
   * The Google Cloud project ID of the CUD metadata export.
   */
  "projectId": string;
  /**
   * The BigQuery table ID of the CUD metadata export. Google names this table, so it is always `cud_subscriptions_export`.
   */
  "tableId": string;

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
    datasetId: {
      baseName: "dataset_id",
      type: "string",
      required: true,
    },
    projectId: {
      baseName: "project_id",
      type: "string",
      required: true,
    },
    tableId: {
      baseName: "table_id",
      type: "string",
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
    return GCPCudMetadataConfig.attributeTypeMap;
  }

  public constructor() {}
}
