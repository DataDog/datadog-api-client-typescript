/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SignalGroupingStrategyListPageType } from "./SignalGroupingStrategyListPageType";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Number-based pagination metadata.
 */
export class SignalGroupingStrategyListPage {
  /**
   * The first available page number.
   */
  "firstNumber": Int64;
  /**
   * The last page number.
   */
  "lastNumber": Int64;
  /**
   * The next page number, or null on the last page.
   */
  "nextNumber": Int64 | null;
  /**
   * The current zero-indexed page number.
   */
  "number": Int64;
  /**
   * The previous page number, or null on the first page.
   */
  "prevNumber": Int64 | null;
  /**
   * The requested page size.
   */
  "size": Int64;
  /**
   * The total number of matching strategies.
   */
  "total": Int64;
  /**
   * The pagination style.
   */
  "type": SignalGroupingStrategyListPageType;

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
    firstNumber: {
      baseName: "first_number",
      type: "number",
      required: true,
      format: "int64",
    },
    lastNumber: {
      baseName: "last_number",
      type: "number",
      required: true,
      format: "int64",
    },
    nextNumber: {
      baseName: "next_number",
      type: "number",
      required: true,
      format: "int64",
    },
    number: {
      baseName: "number",
      type: "number",
      required: true,
      format: "int64",
    },
    prevNumber: {
      baseName: "prev_number",
      type: "number",
      required: true,
      format: "int64",
    },
    size: {
      baseName: "size",
      type: "number",
      required: true,
      format: "int64",
    },
    total: {
      baseName: "total",
      type: "number",
      required: true,
      format: "int64",
    },
    type: {
      baseName: "type",
      type: "SignalGroupingStrategyListPageType",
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
    return SignalGroupingStrategyListPage.attributeTypeMap;
  }

  public constructor() {}
}
