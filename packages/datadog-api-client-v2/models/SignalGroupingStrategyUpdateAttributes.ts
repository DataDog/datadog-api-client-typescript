/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SignalGroupingStrategySpec } from "./SignalGroupingStrategySpec";
import { SignalGroupingUserDefinedStrategyType } from "./SignalGroupingUserDefinedStrategyType";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The attributes of a user-defined strategy to update. At least one of `name`, `description` or `spec` is required. `spec` replaces the stored spec as a whole. The API rejects explicit `null` values for `strategy_type`, `name`, `description`, `spec`, `spec.related` and `spec.related.lookback`. `definition` is read-only, and sending it returns a 400 `invalid_field` error.
 */
export class SignalGroupingStrategyUpdateAttributes {
  /**
   * A description of how the strategy groups related security signals. Leading and trailing spaces are removed.
   */
  "description"?: string;
  /**
   * The strategy name. Leading and trailing spaces are removed.
   */
  "name"?: string;
  /**
   * The definition of a user-defined strategy, as written by the user.
   */
  "spec"?: SignalGroupingStrategySpec;
  /**
   * The strategy type. Only `user_defined` is accepted.
   */
  "strategyType"?: SignalGroupingUserDefinedStrategyType;
  /**
   * The current stored strategy version.
   */
  "version": Int64;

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
    description: {
      baseName: "description",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    spec: {
      baseName: "spec",
      type: "SignalGroupingStrategySpec",
    },
    strategyType: {
      baseName: "strategy_type",
      type: "SignalGroupingUserDefinedStrategyType",
    },
    version: {
      baseName: "version",
      type: "number",
      required: true,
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
    return SignalGroupingStrategyUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
