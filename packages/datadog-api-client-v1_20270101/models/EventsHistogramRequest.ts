/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaEventsQuery } from "./FormulaEventsQuery";
import { HistogramRequestType } from "./HistogramRequestType";
import { WidgetNumberFormat } from "./WidgetNumberFormat";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Defines a histogram-of-points query over an events platform track
 * This returns a histogram that counts the number of raw events that fall into each histogram value bucket, based on the values of the facet used in the 'compute' aggregation
 */
export class EventsHistogramRequest {
  /**
   * Widget Number Format.
   */
  "numberFormat"?: WidgetNumberFormat;
  /**
   * Formula Events Query.
   */
  "query": FormulaEventsQuery;
  /**
   * Histogram request type discriminator.
   */
  "requestType": HistogramRequestType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    numberFormat: {
      baseName: "number_format",
      type: "WidgetNumberFormat",
    },
    query: {
      baseName: "query",
      type: "FormulaEventsQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "HistogramRequestType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return EventsHistogramRequest.attributeTypeMap;
  }

  public constructor() {}
}
