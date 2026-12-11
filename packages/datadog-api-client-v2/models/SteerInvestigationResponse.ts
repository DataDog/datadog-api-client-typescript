/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SteerInvestigationResponseData } from "./SteerInvestigationResponseData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response after sending a steering message to an investigation.
 */
export class SteerInvestigationResponse {
  /**
   * Data for the steer investigation response.
   */
  "data": SteerInvestigationResponseData;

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
    data: {
      baseName: "data",
      type: "SteerInvestigationResponseData",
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
    return SteerInvestigationResponse.attributeTypeMap;
  }

  public constructor() {}
}
