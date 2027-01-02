/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ResumeInvestigationResponseDataAttributes } from "./ResumeInvestigationResponseDataAttributes";
import { ResumeInvestigationResponseType } from "./ResumeInvestigationResponseType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for the resume investigation response.
 */
export class ResumeInvestigationResponseData {
  /**
   * Attributes for the resume investigation response.
   */
  "attributes": ResumeInvestigationResponseDataAttributes;
  /**
   * The unique identifier of the follow-up message that starts the resumed attempt. Same value as `steer_request_uuid`.
   */
  "id": string;
  /**
   * The resource type for resume investigation responses.
   */
  "type": ResumeInvestigationResponseType;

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
      type: "ResumeInvestigationResponseDataAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ResumeInvestigationResponseType",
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
    return ResumeInvestigationResponseData.attributeTypeMap;
  }

  public constructor() {}
}
