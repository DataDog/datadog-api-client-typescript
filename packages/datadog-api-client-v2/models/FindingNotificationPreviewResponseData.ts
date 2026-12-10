/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FindingNotificationPreviewResponseAttributes } from "./FindingNotificationPreviewResponseAttributes";
import { FindingNotificationPreviewResponseType } from "./FindingNotificationPreviewResponseType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The data of the notification preview response.
 */
export class FindingNotificationPreviewResponseData {
  /**
   * The attributes of the notification preview response.
   */
  "attributes": FindingNotificationPreviewResponseAttributes;
  /**
   * An identifier for this response. The preview saves no rule, so this ID doesn't match any stored notification rule.
   */
  "id": string;
  /**
   * The type of the notification preview response.
   */
  "type": FindingNotificationPreviewResponseType;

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
      type: "FindingNotificationPreviewResponseAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "FindingNotificationPreviewResponseType",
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
    return FindingNotificationPreviewResponseData.attributeTypeMap;
  }

  public constructor() {}
}
