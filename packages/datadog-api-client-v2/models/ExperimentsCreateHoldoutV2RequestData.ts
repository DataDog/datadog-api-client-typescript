/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsCreateHoldoutV2RequestDataAttributes } from "./ExperimentsCreateHoldoutV2RequestDataAttributes";
import { ExperimentsHoldoutV2DTODataType } from "./ExperimentsHoldoutV2DTODataType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Holdout creation resource object.
 */
export class ExperimentsCreateHoldoutV2RequestData {
  /**
   * Attributes for creating a holdout. `uses_datadog_feature_flags` defaults to `true` when omitted.
   */
  "attributes": ExperimentsCreateHoldoutV2RequestDataAttributes;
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
      type: "ExperimentsCreateHoldoutV2RequestDataAttributes",
      required: true,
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
    return ExperimentsCreateHoldoutV2RequestData.attributeTypeMap;
  }

  public constructor() {}
}
