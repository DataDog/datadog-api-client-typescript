/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The effective strategy configuration and the schema that validates it.
 */
export class SignalGroupingStrategyConfigurationAttributes {
  /**
   * An object in a strategy configuration or configuration schema.
   */
  "configurationSchema": { [key: string]: any };
  /**
   * When the stored configuration was created.
   */
  "createdAt"?: Date;
  /**
   * The user who created the stored configuration.
   */
  "createdBy"?: string;
  /**
   * Whether the strategy uses its default configuration values.
   */
  "_default": boolean;
  /**
   * When the stored configuration was last updated.
   */
  "updatedAt"?: Date;
  /**
   * The user who last updated the stored configuration.
   */
  "updatedBy"?: string;
  /**
   * An object in a strategy configuration or configuration schema.
   */
  "values": { [key: string]: any };
  /**
   * The stored configuration version, when an organization has customized the strategy.
   */
  "version"?: Int64;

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
    configurationSchema: {
      baseName: "configuration_schema",
      type: "{ [key: string]: any; }",
      required: true,
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      format: "date-time",
    },
    createdBy: {
      baseName: "created_by",
      type: "string",
    },
    _default: {
      baseName: "default",
      type: "boolean",
      required: true,
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      format: "date-time",
    },
    updatedBy: {
      baseName: "updated_by",
      type: "string",
    },
    values: {
      baseName: "values",
      type: "{ [key: string]: any; }",
      required: true,
    },
    version: {
      baseName: "version",
      type: "number",
      format: "int64",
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
    return SignalGroupingStrategyConfigurationAttributes.attributeTypeMap;
  }

  public constructor() {}
}
