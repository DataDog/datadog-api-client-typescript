/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AudienceFilterItem } from "./AudienceFilterItem";
import { AudienceSegmentItem } from "./AudienceSegmentItem";
import { CompositeAudienceFiltersQueryDataSource } from "./CompositeAudienceFiltersQueryDataSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Composite Audience Filters Query.
 */
export class CompositeAudienceFiltersQuery {
  /**
   * Accounts.
   */
  "accounts"?: Array<AudienceFilterItem>;
  /**
   * Data source for the query.
   */
  "dataSource": CompositeAudienceFiltersQueryDataSource;
  /**
   * Name.
   */
  "name": string;
  /**
   * Segments.
   */
  "segments"?: Array<AudienceSegmentItem>;
  /**
   * Users.
   */
  "users"?: Array<AudienceFilterItem>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    accounts: {
      baseName: "accounts",
      type: "Array<AudienceFilterItem>",
    },
    dataSource: {
      baseName: "data_source",
      type: "CompositeAudienceFiltersQueryDataSource",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    segments: {
      baseName: "segments",
      type: "Array<AudienceSegmentItem>",
    },
    users: {
      baseName: "users",
      type: "Array<AudienceFilterItem>",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CompositeAudienceFiltersQuery.attributeTypeMap;
  }

  public constructor() {}
}
