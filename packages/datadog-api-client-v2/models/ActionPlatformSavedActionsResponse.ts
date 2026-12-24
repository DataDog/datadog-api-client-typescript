/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ActionPlatformSavedAction } from "./ActionPlatformSavedAction";
import { ActionPlatformSavedActionsMeta } from "./ActionPlatformSavedActionsMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response document.
 */
export class ActionPlatformSavedActionsResponse {
  /**
   * Returned resources.
   */
  "data": Array<ActionPlatformSavedAction>;
  /**
   * Included related resources.
   */
  "included"?: Array<{ [key: string]: any }>;
  /**
   * Saved action pagination metadata.
   */
  "meta"?: ActionPlatformSavedActionsMeta;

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
      type: "Array<ActionPlatformSavedAction>",
      required: true,
    },
    included: {
      baseName: "included",
      type: "Array<{ [key: string]: any; }>",
    },
    meta: {
      baseName: "meta",
      type: "ActionPlatformSavedActionsMeta",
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
    return ActionPlatformSavedActionsResponse.attributeTypeMap;
  }

  public constructor() {}
}
