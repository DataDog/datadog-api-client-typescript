/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The metadata action applied on the scope matching the rule.
 * It is not a valid action on its own: the action must also set `kill`, `set`, `hash`, `coredump`, or
 * `network_filter`.
 */
export class CloudWorkloadSecurityAgentRuleActionMetadata {
  /**
   * The image tags of the metadata action
   */
  "imageTag"?: Array<string>;
  /**
   * The services of the metadata action
   */
  "service"?: Array<string>;
  /**
   * The short images of the metadata action
   */
  "shortImage"?: Array<string>;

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
    imageTag: {
      baseName: "image_tag",
      type: "Array<string>",
    },
    service: {
      baseName: "service",
      type: "Array<string>",
    },
    shortImage: {
      baseName: "short_image",
      type: "Array<string>",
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
    return CloudWorkloadSecurityAgentRuleActionMetadata.attributeTypeMap;
  }

  public constructor() {}
}
