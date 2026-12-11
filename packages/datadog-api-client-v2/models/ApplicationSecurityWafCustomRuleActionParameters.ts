/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The parameters of the action. Required when the action is `block_request` or `redirect_request`.
 */
export class ApplicationSecurityWafCustomRuleActionParameters {
  /**
   * The gRPC status code to return when the WAF custom rule blocks a gRPC request. Used only with `block_request`.
   */
  "grpcStatusCode"?: Int64;
  /**
   * The location to redirect to when the WAF custom rule triggers. Used only with `redirect_request`,
   * where it is required. Must be a path starting with `/` or an `http` or `https` URL.
   */
  "location"?: string;
  /**
   * The status code to return when the WAF custom rule triggers.
   * With `redirect_request`, it must be 301, 302, 303, or 307.
   */
  "statusCode"?: Int64;
  /**
   * The type of the blocking response body. Used only with `block_request`. Tracers support `auto`,
   * `html`, and `json`.
   */
  "type"?: string;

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
    grpcStatusCode: {
      baseName: "grpc_status_code",
      type: "number",
      format: "int64",
    },
    location: {
      baseName: "location",
      type: "string",
    },
    statusCode: {
      baseName: "status_code",
      type: "number",
      format: "int64",
    },
    type: {
      baseName: "type",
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
    return ApplicationSecurityWafCustomRuleActionParameters.attributeTypeMap;
  }

  public constructor() {}
}
