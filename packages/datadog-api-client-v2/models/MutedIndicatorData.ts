/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MutedIndicatorAttributes } from "./MutedIndicatorAttributes";
import { MutedIndicatorType } from "./MutedIndicatorType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A muted indicator.
 */
export class MutedIndicatorData {
  /**
   * Attributes of a muted indicator.
   */
  "attributes": MutedIndicatorAttributes;
  /**
   * Identifier of the muted indicator, formatted as `<indicator_type>:<indicator>`.
   */
  "id": string;
  /**
   * Muted indicator resource type.
   */
  "type": MutedIndicatorType;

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
      type: "MutedIndicatorAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "MutedIndicatorType",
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
    return MutedIndicatorData.attributeTypeMap;
  }

  public constructor() {}
}
