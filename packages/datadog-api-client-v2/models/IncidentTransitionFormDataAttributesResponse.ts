/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentTransitionFormElement } from "./IncidentTransitionFormElement";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of an incident transition form.
 */
export class IncidentTransitionFormDataAttributesResponse {
  /**
   * Timestamp when the transition form was created.
   */
  "created": Date;
  /**
   * The inputs shown on the form, in display order. A form can have at most 25 elements, and each object can appear only once.
   */
  "elements": Array<IncidentTransitionFormElement>;
  /**
   * The incident status that shows the form when an incident moves to it.
   */
  "incidentState": string;
  /**
   * Timestamp when the transition form was last modified.
   */
  "modified": Date;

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
    created: {
      baseName: "created",
      type: "Date",
      required: true,
      format: "date-time",
    },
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
    modified: {
      baseName: "modified",
      type: "Date",
      required: true,
      format: "date-time",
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
    return IncidentTransitionFormDataAttributesResponse.attributeTypeMap;
  }

  public constructor() {}
}
