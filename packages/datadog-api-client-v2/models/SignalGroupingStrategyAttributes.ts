/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SignalGroupingStrategyConfiguration } from "./SignalGroupingStrategyConfiguration";
import { SignalGroupingStrategyDefinition } from "./SignalGroupingStrategyDefinition";
import { SignalGroupingStrategySpec } from "./SignalGroupingStrategySpec";
import { SignalGroupingStrategyType } from "./SignalGroupingStrategyType";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The attributes of an effective signal grouping strategy.
 */
export class SignalGroupingStrategyAttributes {
  /**
   * The effective configuration applied to a strategy.
   */
  "configuration"?: SignalGroupingStrategyConfiguration;
  /**
   * An object in a strategy configuration or configuration schema.
   */
  "configurationSchema"?: { [key: string]: any };
  /**
   * When the strategy was created.
   */
  "createdAt": Date;
  /**
   * The user who created the user-defined strategy.
   */
  "createdBy"?: string;
  /**
   * The resolved strategy definition.
   */
  "definition": SignalGroupingStrategyDefinition;
  /**
   * A description of how the strategy groups related security signals.
   */
  "description": string;
  /**
   * A detailed description of how the strategy groups related security signals. May be empty when the short description is enough.
   */
  "longDescription": string;
  /**
   * The strategy name.
   */
  "name": string;
  /**
   * The definition of a user-defined strategy, as written by the user.
   */
  "spec"?: SignalGroupingStrategySpec;
  /**
   * The source of a signal grouping strategy.
   */
  "strategyType": SignalGroupingStrategyType;
  /**
   * When the strategy was last updated.
   */
  "updatedAt": Date;
  /**
   * The user who last updated the user-defined strategy.
   */
  "updatedBy"?: string;
  /**
   * The stored strategy version, when the strategy is user-defined.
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
    configuration: {
      baseName: "configuration",
      type: "SignalGroupingStrategyConfiguration",
    },
    configurationSchema: {
      baseName: "configuration_schema",
      type: "{ [key: string]: any; }",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    createdBy: {
      baseName: "created_by",
      type: "string",
    },
    definition: {
      baseName: "definition",
      type: "SignalGroupingStrategyDefinition",
      required: true,
    },
    description: {
      baseName: "description",
      type: "string",
      required: true,
    },
    longDescription: {
      baseName: "long_description",
      type: "string",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    spec: {
      baseName: "spec",
      type: "SignalGroupingStrategySpec",
    },
    strategyType: {
      baseName: "strategy_type",
      type: "SignalGroupingStrategyType",
      required: true,
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    updatedBy: {
      baseName: "updated_by",
      type: "string",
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
    return SignalGroupingStrategyAttributes.attributeTypeMap;
  }

  public constructor() {}
}
