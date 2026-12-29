/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IncidentStatusDataResponse } from "./IncidentStatusDataResponse";
import { IncidentStatusIncludedItem } from "./IncidentStatusIncludedItem";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response with a list of incident statuses.
 */
export class IncidentStatusesResponse {
  /**
   * List of incident status data objects.
   */
  "data": Array<IncidentStatusDataResponse>;
  /**
   * Included resources for an incident status response.
   */
  "included"?: Array<IncidentStatusIncludedItem>;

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
    data: {
      baseName: "data",
      type: "Array<IncidentStatusDataResponse>",
      required: true,
    },
    included: {
      baseName: "included",
      type: "Array<IncidentStatusIncludedItem>",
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
    return IncidentStatusesResponse.attributeTypeMap;
  }

  public constructor() {}
}
