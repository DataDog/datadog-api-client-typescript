/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AiGatewayDeletionReviewAttributes } from "./AiGatewayDeletionReviewAttributes";
import { AiGatewayDeletionReviewType } from "./AiGatewayDeletionReviewType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Review identifier and visible changes.
 */
export class AiGatewayDeletionReviewData {
  /**
   * Selected resource and effects.
   */
  "attributes": AiGatewayDeletionReviewAttributes;
  /**
   * Opaque review version. Send it when confirming.
   */
  "id": string;
  /**
   * Identifies a deletion review.
   */
  "type": AiGatewayDeletionReviewType;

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
      type: "AiGatewayDeletionReviewAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "AiGatewayDeletionReviewType",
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
    return AiGatewayDeletionReviewData.attributeTypeMap;
  }

  public constructor() {}
}
