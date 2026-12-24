/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Action bundle attributes. Property names use camel case.
 */
export class ActionPlatformCatalogBundleAttributes {
  /**
   * Actions in this bundle.
   */
  "actions"?: Array<{ [key: string]: any }>;
  /**
   * Azure authorization scope.
   */
  "azureScope"?: string;
  /**
   * Deprecation message.
   */
  "deprecated"?: string;
  /**
   * Bundle description.
   */
  "description"?: string;
  /**
   * Documentation URL.
   */
  "documentationUrl"?: string;
  /**
   * Supported environments.
   */
  "environments"?: Array<string>;
  /**
   * Bundle icon data.
   */
  "iconData"?: { [key: string]: any };
  /**
   * Integration enum name.
   */
  "integration"?: string;
  /**
   * On-behalf-of authorization metadata.
   */
  "oboAuthRegistration"?: { [key: string]: any };
  /**
   * Manifest schema version.
   */
  "schemaVersion"?: string;
  /**
   * Bundle tags.
   */
  "tags"?: Array<string>;
  /**
   * Bundle title.
   */
  "title"?: string;
  /**
   * Named JSON schema definitions.
   */
  "types"?: { [key: string]: any };
  /**
   * Bundle version.
   */
  "version"?: string;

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
    actions: {
      baseName: "actions",
      type: "Array<{ [key: string]: any; }>",
    },
    azureScope: {
      baseName: "azureScope",
      type: "string",
    },
    deprecated: {
      baseName: "deprecated",
      type: "string",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    documentationUrl: {
      baseName: "documentationUrl",
      type: "string",
    },
    environments: {
      baseName: "environments",
      type: "Array<string>",
    },
    iconData: {
      baseName: "iconData",
      type: "{ [key: string]: any; }",
    },
    integration: {
      baseName: "integration",
      type: "string",
    },
    oboAuthRegistration: {
      baseName: "oboAuthRegistration",
      type: "{ [key: string]: any; }",
    },
    schemaVersion: {
      baseName: "schemaVersion",
      type: "string",
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
    },
    title: {
      baseName: "title",
      type: "string",
    },
    types: {
      baseName: "types",
      type: "{ [key: string]: any; }",
    },
    version: {
      baseName: "version",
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
    return ActionPlatformCatalogBundleAttributes.attributeTypeMap;
  }

  public constructor() {}
}
