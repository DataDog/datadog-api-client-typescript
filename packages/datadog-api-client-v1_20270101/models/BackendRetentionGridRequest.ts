/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { BackendRetentionGridQuery } from "./BackendRetentionGridQuery";
import { BackendRetentionGridRequestRequestType } from "./BackendRetentionGridRequestRequestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Backend Retention Grid Request.
 */
export class BackendRetentionGridRequest {
  /**
   * Backend Retention Grid Query.
   */
  "query": BackendRetentionGridQuery;
  /**
   * Request type discriminator.
   */
  "requestType": BackendRetentionGridRequestRequestType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    query: {
      baseName: "query",
      type: "BackendRetentionGridQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "BackendRetentionGridRequestRequestType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return BackendRetentionGridRequest.attributeTypeMap;
  }

  public constructor() {}
}
