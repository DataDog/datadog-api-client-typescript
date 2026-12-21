/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Archive Search settings for this Azure Blob Storage destination.
 * The object and its fields are optional and accept null.
 * The API matches field names case-insensitively and can return the names as submitted.
 * Use the documented spelling with generated clients.
 */
export class AzureStorageDestinationArchiveSearch {
  /**
   * The Microsoft Entra application client ID for Archive Search.
   */
  "clientId"?: string;
  /**
   * Whether Archive Search is enabled for this destination.
   */
  "enabled"?: boolean;
  /**
   * The Datadog archive record ID for this destination.
   */
  "reconciledArchiveRecordId"?: string;
  /**
   * The Azure storage account name for Archive Search.
   */
  "storageAccount"?: string;
  /**
   * The Microsoft Entra tenant ID for Archive Search.
   */
  "tenantId"?: string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    clientId: {
      baseName: "client_id",
      type: "string",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    reconciledArchiveRecordId: {
      baseName: "reconciledArchiveRecordId",
      type: "string",
    },
    storageAccount: {
      baseName: "storage_account",
      type: "string",
    },
    tenantId: {
      baseName: "tenant_id",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return AzureStorageDestinationArchiveSearch.attributeTypeMap;
  }

  public constructor() {}
}
