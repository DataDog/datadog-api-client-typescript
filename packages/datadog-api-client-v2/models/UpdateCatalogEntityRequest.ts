/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { UpdateCatalogEntityRequestMetadata } from "./UpdateCatalogEntityRequestMetadata";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Partial entity document. Only the fields in the request change.
 * `apiVersion`, `kind`, `metadata.name`, and `metadata.namespace` identify the entity and cannot be `null`.
 * If you omit `metadata.namespace`, it defaults to `default`. Any other field accepts `null`, which removes it.
 */
export class UpdateCatalogEntityRequest {
  /**
   * The schema version of the entity to patch. It must match the stored entity.
   * Only `v3` is supported.
   */
  "apiVersion": string;
  /**
   * Datadog product fields to change. Objects merge key by key. Lists and single values are
   * replaced as a whole.
   */
  "datadog"?: { [key: string]: any };
  /**
   * Custom extensions. The server replaces each extension named here as a whole and does not
   * change the others. Use `null` to remove an extension.
   */
  "extensions"?: { [key: string]: any };
  /**
   * Integration fields to change. Objects merge key by key. Lists and single values are
   * replaced as a whole.
   */
  "integrations"?: { [key: string]: any };
  /**
   * The kind of the entity to patch.
   */
  "kind": string;
  /**
   * Metadata fields to change. The `name` and `namespace` identify the entity. Other fields follow the
   * `EntityV3Metadata` schema, but all are optional and accept `null`.
   */
  "metadata": UpdateCatalogEntityRequestMetadata;
  /**
   * Kind-specific fields to change. Objects merge key by key. Lists and single values are
   * replaced as a whole.
   */
  "spec"?: { [key: string]: any };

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
    apiVersion: {
      baseName: "apiVersion",
      type: "string",
      required: true,
    },
    datadog: {
      baseName: "datadog",
      type: "{ [key: string]: any; }",
    },
    extensions: {
      baseName: "extensions",
      type: "{ [key: string]: any; }",
    },
    integrations: {
      baseName: "integrations",
      type: "{ [key: string]: any; }",
    },
    kind: {
      baseName: "kind",
      type: "string",
      required: true,
    },
    metadata: {
      baseName: "metadata",
      type: "UpdateCatalogEntityRequestMetadata",
      required: true,
    },
    spec: {
      baseName: "spec",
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
    return UpdateCatalogEntityRequest.attributeTypeMap;
  }

  public constructor() {}
}
