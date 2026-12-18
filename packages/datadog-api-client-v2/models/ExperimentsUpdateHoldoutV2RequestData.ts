/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsHoldoutV2DTODataType } from "./ExperimentsHoldoutV2DTODataType";
import { ExperimentsUpdateHoldoutV2RequestDataAttributes } from "./ExperimentsUpdateHoldoutV2RequestDataAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Holdout update resource object.
 */
export class ExperimentsUpdateHoldoutV2RequestData {
  /**
   * Fields to update on a holdout. Omitted fields do not change; supplied lists replace their contents.
   */
  "attributes": ExperimentsUpdateHoldoutV2RequestDataAttributes;
  /**
   * UUID of the holdout. Must match `holdout_id` in the path.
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
      type: "ExperimentsUpdateHoldoutV2RequestDataAttributes",
      required: true,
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
    return ExperimentsUpdateHoldoutV2RequestData.attributeTypeMap;
  }

  public constructor() {}
}
