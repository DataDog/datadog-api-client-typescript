/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsHoldoutV2DTODataAttributes } from "./ExperimentsHoldoutV2DTODataAttributes";
import { ExperimentsHoldoutV2DTODataType } from "./ExperimentsHoldoutV2DTODataType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Holdout resource object.
 */
export class ExperimentsHoldoutV2DTOData {
  /**
   * Attributes of a holdout record.
   */
  "attributes"?: ExperimentsHoldoutV2DTODataAttributes;
  /**
   * UUID of the holdout.
   */
  "id": string;
  /**
   * Holdouts resource type.
   */
  "type": ExperimentsHoldoutV2DTODataType;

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
      type: "ExperimentsHoldoutV2DTODataAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "ExperimentsHoldoutV2DTODataType",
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
    return ExperimentsHoldoutV2DTOData.attributeTypeMap;
  }

  public constructor() {}
}
