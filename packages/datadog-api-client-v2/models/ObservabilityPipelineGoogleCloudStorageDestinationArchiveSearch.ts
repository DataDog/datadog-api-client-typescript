/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Archive Search settings for this Google Cloud Storage destination.
 * The object and its fields are optional and accept null.
 * The API matches field names case-insensitively and can return the names as submitted.
 * Use the documented spelling with generated clients.
 */
export class ObservabilityPipelineGoogleCloudStorageDestinationArchiveSearch {
  /**
   * The Google Cloud service account email for Archive Search.
   */
  "clientEmail"?: string;
  /**
   * Whether Archive Search is enabled for this destination.
   */
  "enabled"?: boolean;
  /**
   * The Google Cloud project ID for Archive Search.
   */
  "projectId"?: string;
  /**
   * The Datadog archive record ID for this destination.
   */
  "reconciledArchiveRecordId"?: string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    clientEmail: {
      baseName: "client_email",
      type: "string",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    projectId: {
      baseName: "project_id",
      type: "string",
    },
    reconciledArchiveRecordId: {
      baseName: "reconciledArchiveRecordId",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ObservabilityPipelineGoogleCloudStorageDestinationArchiveSearch.attributeTypeMap;
  }

  public constructor() {}
}
