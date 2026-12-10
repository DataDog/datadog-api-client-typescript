/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SavedFiltersListMeta } from "./SavedFiltersListMeta";
import { SavedFilterSummaryData } from "./SavedFilterSummaryData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response containing a page of saved filters.
 */
export class SavedFiltersListResponse {
  /**
   * The saved filters in this page.
   */
  "data": Array<SavedFilterSummaryData>;
  /**
   * Pagination metadata for a saved filters list response.
   */
  "meta"?: SavedFiltersListMeta;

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
      type: "Array<SavedFilterSummaryData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SavedFiltersListMeta",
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
    return SavedFiltersListResponse.attributeTypeMap;
  }

  public constructor() {}
}
