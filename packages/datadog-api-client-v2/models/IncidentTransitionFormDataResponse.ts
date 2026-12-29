/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentTransitionFormDataAttributesResponse } from "./IncidentTransitionFormDataAttributesResponse";
import { IncidentTransitionFormRelationshipsResponse } from "./IncidentTransitionFormRelationshipsResponse";
import { IncidentTransitionFormType } from "./IncidentTransitionFormType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for an incident transition form.
 */
export class IncidentTransitionFormDataResponse {
  /**
   * Attributes of an incident transition form.
   */
  "attributes": IncidentTransitionFormDataAttributesResponse;
  /**
   * The ID of the transition form.
   */
  "id": string;
  /**
   * Relationships of an incident transition form.
   */
  "relationships"?: IncidentTransitionFormRelationshipsResponse;
  /**
   * Incident transition form resource type.
   */
  "type": IncidentTransitionFormType;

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
      type: "IncidentTransitionFormDataAttributesResponse",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    relationships: {
      baseName: "relationships",
      type: "IncidentTransitionFormRelationshipsResponse",
    },
    type: {
      baseName: "type",
      type: "IncidentTransitionFormType",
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
    return IncidentTransitionFormDataResponse.attributeTypeMap;
  }

  public constructor() {}
}
