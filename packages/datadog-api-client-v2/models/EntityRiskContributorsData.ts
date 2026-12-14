/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EntityRiskContributorsAttributes } from "./EntityRiskContributorsAttributes";
import { EntityRiskContributorsType } from "./EntityRiskContributorsType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The contributors to an entity's risk score.
 */
export class EntityRiskContributorsData {
  /**
   * Attributes describing what contributes to an entity's risk score.
   */
  "attributes": EntityRiskContributorsAttributes;
  /**
   * Unique identifier for the entity.
   */
  "id": string;
  /**
   * Resource type.
   */
  "type": EntityRiskContributorsType;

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
      type: "EntityRiskContributorsAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "EntityRiskContributorsType",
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
    return EntityRiskContributorsData.attributeTypeMap;
  }

  public constructor() {}
}
