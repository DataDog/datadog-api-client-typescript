/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OutcomeRelationshipEntityData } from "./OutcomeRelationshipEntityData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The entity of the outcome. With `include=entity`, the entity is in `included`.
 */
export class OutcomeRelationshipEntity {
  /**
   * A reference to an entity.
   */
  "data"?: OutcomeRelationshipEntityData;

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
      type: "OutcomeRelationshipEntityData",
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
    return OutcomeRelationshipEntity.attributeTypeMap;
  }

  public constructor() {}
}
