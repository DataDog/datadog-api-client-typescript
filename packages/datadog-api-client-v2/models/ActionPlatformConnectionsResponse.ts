/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionPlatformConnection } from "./ActionPlatformConnection";
import { ActionPlatformConnectionsMeta } from "./ActionPlatformConnectionsMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response document.
 */
export class ActionPlatformConnectionsResponse {
  /**
   * Returned resources.
   */
  "data": Array<ActionPlatformConnection>;
  /**
   * Included related resources.
   */
  "included"?: Array<{ [key: string]: any }>;
  /**
   * Connection list metadata. Counts are returned directly in metadata, without a page wrapper.
   */
  "meta"?: ActionPlatformConnectionsMeta;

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
    data: {
      baseName: "data",
      type: "Array<ActionPlatformConnection>",
      required: true,
    },
    included: {
      baseName: "included",
      type: "Array<{ [key: string]: any; }>",
    },
    meta: {
      baseName: "meta",
      type: "ActionPlatformConnectionsMeta",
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
    return ActionPlatformConnectionsResponse.attributeTypeMap;
  }

  public constructor() {}
}
