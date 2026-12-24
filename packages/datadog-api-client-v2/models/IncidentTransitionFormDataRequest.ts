/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentTransitionFormDataAttributesRequest } from "./IncidentTransitionFormDataAttributesRequest";
import { IncidentTransitionFormRelationshipsRequest } from "./IncidentTransitionFormRelationshipsRequest";
import { IncidentTransitionFormType } from "./IncidentTransitionFormType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for creating an incident transition form.
 */
export class IncidentTransitionFormDataRequest {
  /**
   * Attributes for creating an incident transition form.
   */
  "attributes": IncidentTransitionFormDataAttributesRequest;
  /**
   * Relationships for creating an incident transition form.
   */
  "relationships": IncidentTransitionFormRelationshipsRequest;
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
      type: "IncidentTransitionFormDataAttributesRequest",
      required: true,
    },
    relationships: {
      baseName: "relationships",
      type: "IncidentTransitionFormRelationshipsRequest",
      required: true,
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
    return IncidentTransitionFormDataRequest.attributeTypeMap;
  }

  public constructor() {}
}
