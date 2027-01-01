/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MutedIndicatorScope } from "./MutedIndicatorScope";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a muted indicator.
 */
export class MutedIndicatorAttributes {
  /**
   * The user who muted the indicator. Null for globally muted indicators.
   */
  "author": string | null;
  /**
   * The indicator value.
   */
  "indicator": string;
  /**
   * The indicator type, such as `ip_address`, `domain`, or `sha256`.
   */
  "indicatorType": string;
  /**
   * When the organization muted the indicator. Null for globally muted indicators.
   */
  "mutedAt": string | null;
  /**
   * Why the indicator is muted.
   */
  "reason": string | null;
  /**
   * Where the indicator is muted: `global` for the Datadog known-good list, `org` for
   * indicators muted by the organization, or `all` when both apply. To filter for `all`
   * rows, query `scope:global AND scope:org`.
   */
  "scope": MutedIndicatorScope;
  /**
   * The known-good source for globally muted indicators. Null for indicators muted only by the organization.
   */
  "source": string | null;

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
    author: {
      baseName: "author",
      type: "string",
      required: true,
    },
    indicator: {
      baseName: "indicator",
      type: "string",
      required: true,
    },
    indicatorType: {
      baseName: "indicator_type",
      type: "string",
      required: true,
    },
    mutedAt: {
      baseName: "muted_at",
      type: "string",
      required: true,
    },
    reason: {
      baseName: "reason",
      type: "string",
      required: true,
    },
    scope: {
      baseName: "scope",
      type: "MutedIndicatorScope",
      required: true,
    },
    source: {
      baseName: "source",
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
    return MutedIndicatorAttributes.attributeTypeMap;
  }

  public constructor() {}
}
