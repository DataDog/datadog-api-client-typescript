/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Archive Search settings for this Amazon S3 destination.
 * The object and its fields are optional and accept null.
 * The API matches field names case-insensitively and can return the names as submitted.
 * Use the documented spelling with generated clients.
 */
export class ObservabilityPipelineAmazonS3DestinationArchiveSearch {
  /**
   * The AWS access key ID for Archive Search.
   */
  "accessKeyId"?: string;
  /**
   * The AWS account ID for Archive Search.
   */
  "accountId"?: string;
  /**
   * Whether Archive Search is enabled for this destination.
   */
  "enabled"?: boolean;
  /**
   * The Datadog archive record ID for this destination.
   */
  "reconciledArchiveRecordId"?: string;
  /**
   * The AWS IAM role name for Archive Search.
   */
  "roleName"?: string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    accessKeyId: {
      baseName: "access_key_id",
      type: "string",
    },
    accountId: {
      baseName: "account_id",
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
    roleName: {
      baseName: "role_name",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ObservabilityPipelineAmazonS3DestinationArchiveSearch.attributeTypeMap;
  }

  public constructor() {}
}
