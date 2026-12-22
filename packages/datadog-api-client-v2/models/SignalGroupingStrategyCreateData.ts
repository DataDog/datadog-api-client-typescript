/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SignalGroupingStrategiesType } from "./SignalGroupingStrategiesType";
import { SignalGroupingStrategyCreateAttributes } from "./SignalGroupingStrategyCreateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A signal grouping strategy create resource.
 */
export class SignalGroupingStrategyCreateData {
  /**
   * The attributes of a user-defined strategy to create. `definition` is read-only, and sending it returns a 400 `invalid_field` error.
   */
  "attributes": SignalGroupingStrategyCreateAttributes;
  /**
   * The signal grouping strategy resource type.
   */
  "type": SignalGroupingStrategiesType;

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
      type: "SignalGroupingStrategyCreateAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SignalGroupingStrategiesType",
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
    return SignalGroupingStrategyCreateData.attributeTypeMap;
  }

  public constructor() {}
}
