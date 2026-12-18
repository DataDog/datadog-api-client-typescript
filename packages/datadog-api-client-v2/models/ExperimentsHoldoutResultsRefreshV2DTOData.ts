/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsHoldoutResultsRefreshV2DTODataAttributes } from "./ExperimentsHoldoutResultsRefreshV2DTODataAttributes";
import { ExperimentsHoldoutResultsRefreshV2DTODataType } from "./ExperimentsHoldoutResultsRefreshV2DTODataType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Holdout results refresh resource object.
 */
export class ExperimentsHoldoutResultsRefreshV2DTOData {
  /**
   * Attributes of a holdout results refresh acknowledgement.
   */
  "attributes"?: ExperimentsHoldoutResultsRefreshV2DTODataAttributes;
  /**
   * UUID of the holdout whose refresh was queued.
   */
  "id": string;
  /**
   * Holdout results refresh resource type.
   */
  "type": ExperimentsHoldoutResultsRefreshV2DTODataType;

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
      type: "ExperimentsHoldoutResultsRefreshV2DTODataAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "ExperimentsHoldoutResultsRefreshV2DTODataType",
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
    return ExperimentsHoldoutResultsRefreshV2DTOData.attributeTypeMap;
  }

  public constructor() {}
}
