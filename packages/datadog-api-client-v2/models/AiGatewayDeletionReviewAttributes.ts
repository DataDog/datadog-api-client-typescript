/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AiGatewayDeletionEffect } from "./AiGatewayDeletionEffect";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Selected resource and effects.
 */
export class AiGatewayDeletionReviewAttributes {
  /**
   * All visible dependent changes.
   */
  "effects": Array<AiGatewayDeletionEffect>;
  /**
   * Name of the selected provider or route.
   */
  "name": string;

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
    effects: {
      baseName: "effects",
      type: "Array<AiGatewayDeletionEffect>",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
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
    return AiGatewayDeletionReviewAttributes.attributeTypeMap;
  }

  public constructor() {}
}
