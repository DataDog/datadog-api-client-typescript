/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SteerInvestigationResponseDataAttributes } from "./SteerInvestigationResponseDataAttributes";
import { SteerInvestigationResponseType } from "./SteerInvestigationResponseType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for the steer investigation response.
 */
export class SteerInvestigationResponseData {
  /**
   * Attributes for the steer investigation response.
   */
  "attributes": SteerInvestigationResponseDataAttributes;
  /**
   * The unique identifier of the steering message. Same value as `steer_request_uuid`.
   */
  "id": string;
  /**
   * The resource type for steer investigation responses.
   */
  "type": SteerInvestigationResponseType;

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
      type: "SteerInvestigationResponseDataAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SteerInvestigationResponseType",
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
    return SteerInvestigationResponseData.attributeTypeMap;
  }

  public constructor() {}
}
