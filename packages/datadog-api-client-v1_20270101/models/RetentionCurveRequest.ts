/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RequestStyle } from "./RequestStyle";
import { RetentionCurveRequestRequestType } from "./RetentionCurveRequestRequestType";
import { RetentionQuery } from "./RetentionQuery";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Retention Curve Request.
 */
export class RetentionCurveRequest {
  /**
   * Retention Query.
   */
  "query": RetentionQuery;
  /**
   * Request type discriminator.
   */
  "requestType": RetentionCurveRequestRequestType;
  /**
   * Request Style.
   */
  "style"?: RequestStyle;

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
      type: "RetentionQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "RetentionCurveRequestRequestType",
      required: true,
    },
    style: {
      baseName: "style",
      type: "RequestStyle",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return RetentionCurveRequest.attributeTypeMap;
  }

  public constructor() {}
}
