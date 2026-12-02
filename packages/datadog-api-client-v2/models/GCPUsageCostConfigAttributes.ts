/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GCPCudMetadataConfig } from "./GCPCudMetadataConfig";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for a Google Cloud Usage Cost config.
 */
export class GCPUsageCostConfigAttributes {
  /**
   * The Google Cloud account ID.
   */
  "accountId": string;
  /**
   * The Google Cloud bucket name used to store the Usage Cost export.
   */
  "bucketName": string;
  /**
   * The timestamp when the Google Cloud Usage Cost config was created.
   */
  "createdAt"?: string;
  /**
   * The BigQuery table that holds the Google Cloud committed use discount (CUD) metadata export. Responses include it only when CUD metadata is configured for the account. CUD metadata is not available on the Government sites (US1-FED and US2-FED).
   */
  "cudMetadataConfig"?: GCPCudMetadataConfig;
  /**
   * The error codes reported for the committed use discount (CUD) metadata export. Only returned when CUD metadata is configured for the account.
   */
  "cudMetadataErrorCodes"?: Array<number>;
  /**
   * The state of the Google Cloud committed use discount (CUD) metadata export. Only returned when CUD metadata is configured for the account.
   */
  "cudMetadataState"?: string;
  /**
   * The timestamp when the committed use discount (CUD) metadata state was last updated. Only returned when CUD metadata is configured for the account.
   */
  "cudMetadataStatusUpdatedAt"?: string;
  /**
   * The export dataset name used for the Google Cloud Usage Cost Report.
   */
  "dataset": string;
  /**
   * The error messages for the Google Cloud Usage Cost config.
   */
  "errorMessages"?: Array<string>;
  /**
   * The export prefix used for the Google Cloud Usage Cost Report.
   */
  "exportPrefix": string;
  /**
   * The name of the Google Cloud Usage Cost Report.
   */
  "exportProjectName": string;
  /**
   * The number of months the report has been backfilled.
   */
  "months"?: number;
  /**
   * The `project_id` of the Google Cloud Usage Cost report.
   */
  "projectId"?: string;
  /**
   * The unique Google Cloud service account email.
   */
  "serviceAccount": string;
  /**
   * The status of the Google Cloud Usage Cost config.
   */
  "status": string;
  /**
   * The timestamp when the Google Cloud Usage Cost config status was updated.
   */
  "statusUpdatedAt"?: string;
  /**
   * The timestamp when the Google Cloud Usage Cost config status was updated.
   */
  "updatedAt"?: string;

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
    accountId: {
      baseName: "account_id",
      type: "string",
      required: true,
    },
    bucketName: {
      baseName: "bucket_name",
      type: "string",
      required: true,
    },
    createdAt: {
      baseName: "created_at",
      type: "string",
    },
    cudMetadataConfig: {
      baseName: "cud_metadata_config",
      type: "GCPCudMetadataConfig",
    },
    cudMetadataErrorCodes: {
      baseName: "cud_metadata_error_codes",
      type: "Array<number>",
    },
    cudMetadataState: {
      baseName: "cud_metadata_state",
      type: "string",
    },
    cudMetadataStatusUpdatedAt: {
      baseName: "cud_metadata_status_updated_at",
      type: "string",
    },
    dataset: {
      baseName: "dataset",
      type: "string",
      required: true,
    },
    errorMessages: {
      baseName: "error_messages",
      type: "Array<string>",
    },
    exportPrefix: {
      baseName: "export_prefix",
      type: "string",
      required: true,
    },
    exportProjectName: {
      baseName: "export_project_name",
      type: "string",
      required: true,
    },
    months: {
      baseName: "months",
      type: "number",
      format: "int32",
    },
    projectId: {
      baseName: "project_id",
      type: "string",
    },
    serviceAccount: {
      baseName: "service_account",
      type: "string",
      required: true,
    },
    status: {
      baseName: "status",
      type: "string",
      required: true,
    },
    statusUpdatedAt: {
      baseName: "status_updated_at",
      type: "string",
    },
    updatedAt: {
      baseName: "updated_at",
      type: "string",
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
    return GCPUsageCostConfigAttributes.attributeTypeMap;
  }

  public constructor() {}
}
