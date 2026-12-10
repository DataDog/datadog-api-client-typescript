/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CreateFindingNotificationRuleData } from "./CreateFindingNotificationRuleData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The body of the notification rule create request.
 */
export class CreateFindingNotificationRuleRequest {
  /**
   * The data of the notification rule create request.
   */
  "data": CreateFindingNotificationRuleData;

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
      type: "CreateFindingNotificationRuleData",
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
    return CreateFindingNotificationRuleRequest.attributeTypeMap;
  }

  public constructor() {}
}
