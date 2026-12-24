/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentTransitionFormElement } from "./IncidentTransitionFormElement";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for updating an incident transition form.
 */
export class IncidentTransitionFormPatchDataAttributesRequest {
  /**
   * The inputs shown on the form, in display order. A form can have at most 25 elements, and each object can appear only once.
   */
  "elements"?: Array<IncidentTransitionFormElement>;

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
    return IncidentTransitionFormPatchDataAttributesRequest.attributeTypeMap;
  }

  public constructor() {}
}
