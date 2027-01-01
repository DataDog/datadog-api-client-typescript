/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EntityResponseDataType } from "./EntityResponseDataType";
import { OutcomeIncludedEntityAttributes } from "./OutcomeIncludedEntityAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The entity of an outcome, returned with `include=entity`. Empty attributes are omitted.
 */
export class OutcomeIncludedEntity {
  /**
   * Attributes of an entity.
   */
  "attributes"?: OutcomeIncludedEntityAttributes;
  /**
   * The entity reference, such as `service:default/my-service`.
   */
  "id": string;
  /**
   * Entity resource type.
   */
  "type": EntityResponseDataType;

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
      type: "OutcomeIncludedEntityAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "EntityResponseDataType",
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
    return OutcomeIncludedEntity.attributeTypeMap;
  }

  public constructor() {}
}
