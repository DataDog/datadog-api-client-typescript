/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TeamRemapping } from "./TeamRemapping";
import { TeamRemappingsResponseLinks } from "./TeamRemappingsResponseLinks";
import { TeamRemappingsResponseMeta } from "./TeamRemappingsResponseMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response containing a paginated list of team remappings.
 */
export class TeamRemappingsResponse {
  /**
   * List of team remappings matching the filters.
   */
  "data": Array<TeamRemapping>;
  /**
   * Pagination links for listing team remappings. Unavailable links are omitted.
   */
  "links": TeamRemappingsResponseLinks;
  /**
   * Metadata for a paginated list of team remappings.
   */
  "meta": TeamRemappingsResponseMeta;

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
      type: "Array<TeamRemapping>",
      required: true,
    },
    links: {
      baseName: "links",
      type: "TeamRemappingsResponseLinks",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "TeamRemappingsResponseMeta",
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
    return TeamRemappingsResponse.attributeTypeMap;
  }

  public constructor() {}
}
