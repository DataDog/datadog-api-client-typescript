/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentPostmortemOwnerResponderRelationship } from "./IncidentPostmortemOwnerResponderRelationship";
import { NullableRelationshipToUser } from "./NullableRelationshipToUser";
import { RelationshipToIncident } from "./RelationshipToIncident";
import { RelationshipToUser } from "./RelationshipToUser";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Relationships of an incident postmortem.
 */
export class IncidentPostmortemResponseRelationships {
  /**
   * Relationship to incident.
   */
  "incident": RelationshipToIncident;
  /**
   * Relationship to user.
   */
  "lastModifiedByUser": RelationshipToUser;
  /**
   * Relationship to the incident responder who owns the postmortem.
   */
  "postmortemOwnerResponder": IncidentPostmortemOwnerResponderRelationship;
  /**
   * Relationship to user.
   */
  "postmortemOwnerUser": NullableRelationshipToUser | null;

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
    incident: {
      baseName: "incident",
      type: "RelationshipToIncident",
      required: true,
    },
    lastModifiedByUser: {
      baseName: "last_modified_by_user",
      type: "RelationshipToUser",
      required: true,
    },
    postmortemOwnerResponder: {
      baseName: "postmortem_owner_responder",
      type: "IncidentPostmortemOwnerResponderRelationship",
      required: true,
    },
    postmortemOwnerUser: {
      baseName: "postmortem_owner_user",
      type: "NullableRelationshipToUser",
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
    return IncidentPostmortemResponseRelationships.attributeTypeMap;
  }

  public constructor() {}
}
