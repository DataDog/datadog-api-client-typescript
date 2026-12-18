/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsExperimentHoldoutV2DTODataType } from "./ExperimentsExperimentHoldoutV2DTODataType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Resource identifier of the holdout to attach.
 */
export class ExperimentsAttachExperimentHoldoutV2RequestData {
  /**
   * UUID of the holdout to attach.
   */
  "id": string;
  /**
   * Experiment holdout resource type.
   */
  "type": ExperimentsExperimentHoldoutV2DTODataType;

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
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "ExperimentsExperimentHoldoutV2DTODataType",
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
    return ExperimentsAttachExperimentHoldoutV2RequestData.attributeTypeMap;
  }

  public constructor() {}
}
