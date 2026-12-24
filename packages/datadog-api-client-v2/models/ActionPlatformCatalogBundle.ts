/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionPlatformCatalogBundleAttributes } from "./ActionPlatformCatalogBundleAttributes";
import { ActionPlatformCatalogBundleType } from "./ActionPlatformCatalogBundleType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Action bundle resource.
 */
export class ActionPlatformCatalogBundle {
  /**
   * Action bundle attributes. Property names use camel case.
   */
  "attributes": ActionPlatformCatalogBundleAttributes;
  /**
   * Resource identifier.
   */
  "id": string;
  /**
   * Resource metadata.
   */
  "meta"?: { [key: string]: any };
  /**
   * Related resource identifiers.
   */
  "relationships"?: { [key: string]: any };
  /**
   * Bundle resource type returned by the catalog API.
   */
  "type": ActionPlatformCatalogBundleType;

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
      type: "ActionPlatformCatalogBundleAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "{ [key: string]: any; }",
    },
    relationships: {
      baseName: "relationships",
      type: "{ [key: string]: any; }",
    },
    type: {
      baseName: "type",
      type: "ActionPlatformCatalogBundleType",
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
    return ActionPlatformCatalogBundle.attributeTypeMap;
  }

  public constructor() {}
}
