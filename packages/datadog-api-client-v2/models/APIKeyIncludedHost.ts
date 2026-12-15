/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { APIKeyIncludedHostAttributes } from "./APIKeyIncludedHostAttributes";
import { APIKeyIncludedHostType } from "./APIKeyIncludedHostType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Host associated with an API key.
 */
export class APIKeyIncludedHost {
  /**
   * Attributes of a host associated with an API key.
   */
  "attributes": APIKeyIncludedHostAttributes;
  /**
   * ID of the host.
   */
  "id": string;
  /**
   * Hosts resource type.
   */
  "type": APIKeyIncludedHostType;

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
    attributes: {
      baseName: "attributes",
      type: "APIKeyIncludedHostAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "APIKeyIncludedHostType",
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
    return APIKeyIncludedHost.attributeTypeMap;
  }

  public constructor() {}
}
