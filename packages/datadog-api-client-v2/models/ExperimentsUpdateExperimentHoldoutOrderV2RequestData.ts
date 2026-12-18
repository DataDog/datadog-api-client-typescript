/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsExperimentHoldoutOrderV2DTODataType } from "./ExperimentsExperimentHoldoutOrderV2DTODataType";
import { ExperimentsUpdateExperimentHoldoutOrderV2RequestDataAttributes } from "./ExperimentsUpdateExperimentHoldoutOrderV2RequestDataAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Holdout order resource object.
 */
export class ExperimentsUpdateExperimentHoldoutOrderV2RequestData {
  /**
   * Complete ordered list of active managed selective holdout UUIDs.
   */
  "attributes": ExperimentsUpdateExperimentHoldoutOrderV2RequestDataAttributes;
  /**
   * Experiment holdout order resource type.
   */
  "type": ExperimentsExperimentHoldoutOrderV2DTODataType;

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
      type: "ExperimentsUpdateExperimentHoldoutOrderV2RequestDataAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ExperimentsExperimentHoldoutOrderV2DTODataType",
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
    return ExperimentsUpdateExperimentHoldoutOrderV2RequestData.attributeTypeMap;
  }

  public constructor() {}
}
