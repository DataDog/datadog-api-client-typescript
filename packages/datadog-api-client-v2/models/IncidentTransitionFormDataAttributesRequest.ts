/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentTransitionFormElement } from "./IncidentTransitionFormElement";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for creating an incident transition form.
 */
export class IncidentTransitionFormDataAttributesRequest {
  /**
   * The inputs shown on the form, in display order. A form can have at most 25 elements, and each object can appear only once.
   */
  "elements": Array<IncidentTransitionFormElement>;
  /**
   * The incident status that shows the form when an incident moves to it. Must be one of the statuses of the incident type, and each status can have only one form.
   */
  "incidentState": string;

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
    elements: {
      baseName: "elements",
      type: "Array<IncidentTransitionFormElement>",
      required: true,
    },
    incidentState: {
      baseName: "incident_state",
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
    return IncidentTransitionFormDataAttributesRequest.attributeTypeMap;
  }

  public constructor() {}
}
