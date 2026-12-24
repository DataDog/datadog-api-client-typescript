/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionPlatformCatalogBundle } from "./ActionPlatformCatalogBundle";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response document.
 */
export class ActionPlatformCatalogBundleResponse {
  /**
   * Action bundle resource.
   */
  "data": ActionPlatformCatalogBundle;
  /**
   * Included related resources.
   */
  "included"?: Array<{ [key: string]: any }>;
  /**
   * Pagination and integration count metadata.
   */
  "meta"?: { [key: string]: any };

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
      type: "ActionPlatformCatalogBundle",
      required: true,
    },
    included: {
      baseName: "included",
      type: "Array<{ [key: string]: any; }>",
    },
    meta: {
      baseName: "meta",
      type: "{ [key: string]: any; }",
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
    return ActionPlatformCatalogBundleResponse.attributeTypeMap;
  }

  public constructor() {}
}
