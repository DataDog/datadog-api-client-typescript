/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SignalGroupingStrategyData } from "./SignalGroupingStrategyData";
import { SignalGroupingStrategyListLinks } from "./SignalGroupingStrategyListLinks";
import { SignalGroupingStrategyListMeta } from "./SignalGroupingStrategyListMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A paginated list of signal grouping strategies.
 */
export class SignalGroupingStrategyListResponse {
  "data": Array<SignalGroupingStrategyData>;
  /**
   * Pagination links for a strategy list.
   */
  "links": SignalGroupingStrategyListLinks;
  /**
   * Pagination metadata for a strategy list.
   */
  "meta": SignalGroupingStrategyListMeta;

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
      type: "Array<SignalGroupingStrategyData>",
      required: true,
    },
    links: {
      baseName: "links",
      type: "SignalGroupingStrategyListLinks",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SignalGroupingStrategyListMeta",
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
    return SignalGroupingStrategyListResponse.attributeTypeMap;
  }

  public constructor() {}
}
