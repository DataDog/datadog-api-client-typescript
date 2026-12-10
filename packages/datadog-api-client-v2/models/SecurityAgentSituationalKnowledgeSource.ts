/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Read-only. Where an entry Bits Security Analyst learned came from. `null` for entries saved by users and when
 * the source cannot be resolved.
 */
export class SecurityAgentSituationalKnowledgeSource {
  /**
   * The name of the source item.
   */
  "label": string | null;
  /**
   * When the source item was closed.
   */
  "observedAt": Date | null;
  /**
   * The platform the entry was learned from. New values can appear without notice.
   */
  "platformType": string;
  /**
   * A relative link to the source item in Datadog.
   */
  "url": string | null;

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
    label: {
      baseName: "label",
      type: "string",
      required: true,
    },
    observedAt: {
      baseName: "observed_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    platformType: {
      baseName: "platform_type",
      type: "string",
      required: true,
    },
    url: {
      baseName: "url",
      type: "string",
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
    return SecurityAgentSituationalKnowledgeSource.attributeTypeMap;
  }

  public constructor() {}
}
