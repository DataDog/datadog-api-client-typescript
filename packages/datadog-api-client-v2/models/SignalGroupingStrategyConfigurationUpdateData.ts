/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SignalGroupingStrategiesConfigurationType } from "./SignalGroupingStrategiesConfigurationType";
import { SignalGroupingStrategyConfigurationUpdateAttributes } from "./SignalGroupingStrategyConfigurationUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A signal grouping strategy configuration update resource.
 */
export class SignalGroupingStrategyConfigurationUpdateData {
  /**
   * Values used to create or update a stored strategy configuration.
   */
  "attributes": SignalGroupingStrategyConfigurationUpdateAttributes;
  /**
   * The strategy identifier. It must match the identifier in the request path.
   */
  "id": string;
  /**
   * The signal grouping strategy configuration resource type.
   */
  "type": SignalGroupingStrategiesConfigurationType;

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
      type: "SignalGroupingStrategyConfigurationUpdateAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SignalGroupingStrategiesConfigurationType",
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
    return SignalGroupingStrategyConfigurationUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
