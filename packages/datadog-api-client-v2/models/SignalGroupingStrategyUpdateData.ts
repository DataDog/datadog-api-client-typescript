/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SignalGroupingStrategiesType } from "./SignalGroupingStrategiesType";
import { SignalGroupingStrategyUpdateAttributes } from "./SignalGroupingStrategyUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A signal grouping strategy update resource.
 */
export class SignalGroupingStrategyUpdateData {
  /**
   * The attributes of a user-defined strategy to update. At least one of `name`, `description` or `spec` is required. `spec` replaces the stored spec as a whole. The API rejects explicit `null` values for `strategy_type`, `name`, `description`, `spec`, `spec.related` and `spec.related.lookback`. `definition` is read-only, and sending it returns a 400 `invalid_field` error.
   */
  "attributes": SignalGroupingStrategyUpdateAttributes;
  /**
   * The strategy identifier. It must match the identifier in the request path.
   */
  "id": string;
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
      type: "SignalGroupingStrategyUpdateAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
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
    return SignalGroupingStrategyUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
