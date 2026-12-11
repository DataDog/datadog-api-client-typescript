/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SteerInvestigationRequestDataAttributes } from "./SteerInvestigationRequestDataAttributes";
import { SteerInvestigationRequestType } from "./SteerInvestigationRequestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for the steer investigation request.
 */
export class SteerInvestigationRequestData {
  /**
   * Attributes for the steer investigation request.
   */
  "attributes": SteerInvestigationRequestDataAttributes;
  /**
   * The resource type for steer investigation requests.
   */
  "type": SteerInvestigationRequestType;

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
      type: "SteerInvestigationRequestDataAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SteerInvestigationRequestType",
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
    return SteerInvestigationRequestData.attributeTypeMap;
  }

  public constructor() {}
}
