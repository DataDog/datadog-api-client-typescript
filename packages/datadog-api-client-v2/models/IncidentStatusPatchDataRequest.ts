/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentStatusPatchDataAttributesRequest } from "./IncidentStatusPatchDataAttributesRequest";
import { IncidentStatusType } from "./IncidentStatusType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for updating an incident status.
 */
export class IncidentStatusPatchDataRequest {
  /**
   * Attributes for updating an incident status. Omitted attributes are left unchanged. A status's name and category cannot be changed.
   */
  "attributes"?: IncidentStatusPatchDataAttributesRequest;
  /**
   * The ID of the status to update. Must match the `status_id` path parameter.
   */
  "id": string;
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
      type: "IncidentStatusPatchDataAttributesRequest",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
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
    return IncidentStatusPatchDataRequest.attributeTypeMap;
  }

  public constructor() {}
}
