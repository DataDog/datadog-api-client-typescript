/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EntityRiskContributorsCustom } from "./EntityRiskContributorsCustom";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes describing what contributes to an entity's risk score.
 */
export class EntityRiskContributorsAttributes {
  /**
   * Cloud SIEM-specific scoring data for the entity.
   */
  "custom": EntityRiskContributorsCustom;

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
    custom: {
      baseName: "custom",
      type: "EntityRiskContributorsCustom",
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
    return EntityRiskContributorsAttributes.attributeTypeMap;
  }

  public constructor() {}
}
