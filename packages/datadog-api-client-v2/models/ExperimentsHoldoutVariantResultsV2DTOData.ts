/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsHoldoutVariantResultsV2DTODataAttributes } from "./ExperimentsHoldoutVariantResultsV2DTODataAttributes";
import { ExperimentsHoldoutVariantResultsV2DTODataType } from "./ExperimentsHoldoutVariantResultsV2DTODataType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * JSON:API resource containing a holdout variant result.
 */
export class ExperimentsHoldoutVariantResultsV2DTOData {
  /**
   * Statistical results for one holdout variant.
   */
  "attributes"?: ExperimentsHoldoutVariantResultsV2DTODataAttributes;
  /**
   * Identifier of the holdout variant result (`{holdout_id}:{phase}:{variant_key}`).
   */
  "id": string;
  /**
   * Holdout variant results resource type.
   */
  "type": ExperimentsHoldoutVariantResultsV2DTODataType;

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
      type: "ExperimentsHoldoutVariantResultsV2DTODataAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ExperimentsHoldoutVariantResultsV2DTODataType",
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
    return ExperimentsHoldoutVariantResultsV2DTOData.attributeTypeMap;
  }

  public constructor() {}
}
