/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentStatusDataAttributesResponse } from "./IncidentStatusDataAttributesResponse";
import { IncidentStatusRelationshipsResponse } from "./IncidentStatusRelationshipsResponse";
import { IncidentStatusType } from "./IncidentStatusType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for an incident status.
 */
export class IncidentStatusDataResponse {
  /**
   * Attributes of an incident status.
   */
  "attributes": IncidentStatusDataAttributesResponse;
  /**
   * The ID of the status.
   */
  "id": string;
  /**
   * Relationships of an incident status.
   */
  "relationships"?: IncidentStatusRelationshipsResponse;
  /**
   * Incident status resource type.
   */
  "type": IncidentStatusType;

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
      type: "IncidentStatusDataAttributesResponse",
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
      type: "IncidentStatusRelationshipsResponse",
    },
    type: {
      baseName: "type",
      type: "IncidentStatusType",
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
    return IncidentStatusDataResponse.attributeTypeMap;
  }

  public constructor() {}
}
