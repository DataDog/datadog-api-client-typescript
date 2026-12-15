/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentPostmortemResponseAttributes } from "./IncidentPostmortemResponseAttributes";
import { IncidentPostmortemResponseRelationships } from "./IncidentPostmortemResponseRelationships";
import { IncidentPostmortemType } from "./IncidentPostmortemType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Incident postmortem data in a response.
 */
export class IncidentPostmortemResponseData {
  /**
   * Attributes of an incident postmortem.
   */
  "attributes": IncidentPostmortemResponseAttributes;
  /**
   * The ID of the postmortem.
   */
  "id": string;
  /**
   * Relationships of an incident postmortem.
   */
  "relationships": IncidentPostmortemResponseRelationships;
  /**
   * Incident postmortem resource type.
   */
  "type": IncidentPostmortemType;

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
      type: "IncidentPostmortemResponseAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    relationships: {
      baseName: "relationships",
      type: "IncidentPostmortemResponseRelationships",
      required: true,
    },
    type: {
      baseName: "type",
      type: "IncidentPostmortemType",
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
    return IncidentPostmortemResponseData.attributeTypeMap;
  }

  public constructor() {}
}
