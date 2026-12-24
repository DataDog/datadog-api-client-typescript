/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentTransitionFormElementType } from "./IncidentTransitionFormElementType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * An input that responders are prompted to fill in when the form is shown.
 */
export class IncidentTransitionFormElement {
  /**
   * The kind of input the form element asks for. `user_defined_field` asks for the value of an incident field; `responder_role` asks for a responder to fill a role.
   */
  "elementType": IncidentTransitionFormElementType;
  /**
   * The ID of the object the element refers to: the ID of a user-defined field of the same incident type for `user_defined_field` elements, or the ID of a user-defined or reserved role for `responder_role` elements. Reserved fields such as `state` cannot be used.
   */
  "objectId": string;
  /**
   * Whether responders must fill in the element before changing the incident status.
   */
  "required": boolean;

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
    elementType: {
      baseName: "element_type",
      type: "IncidentTransitionFormElementType",
      required: true,
    },
    objectId: {
      baseName: "object_id",
      type: "string",
      required: true,
    },
    required: {
      baseName: "required",
      type: "boolean",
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
    return IncidentTransitionFormElement.attributeTypeMap;
  }

  public constructor() {}
}
