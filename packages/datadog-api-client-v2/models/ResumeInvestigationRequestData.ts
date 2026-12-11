/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ResumeInvestigationRequestDataAttributes } from "./ResumeInvestigationRequestDataAttributes";
import { ResumeInvestigationRequestType } from "./ResumeInvestigationRequestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for the resume investigation request.
 */
export class ResumeInvestigationRequestData {
  /**
   * Attributes for the resume investigation request.
   */
  "attributes": ResumeInvestigationRequestDataAttributes;
  /**
   * The resource type for resume investigation requests.
   */
  "type": ResumeInvestigationRequestType;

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
      type: "ResumeInvestigationRequestDataAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ResumeInvestigationRequestType",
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
    return ResumeInvestigationRequestData.attributeTypeMap;
  }

  public constructor() {}
}
