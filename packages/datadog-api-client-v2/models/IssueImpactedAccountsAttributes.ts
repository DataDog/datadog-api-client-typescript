/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueImpactedAccount } from "./IssueImpactedAccount";
import { IssueImpactedSegment } from "./IssueImpactedSegment";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The accounts affected by the issue in the time window, from the errors' `account.id` attribute. Errors
 * without an account aren't counted.
 */
export class IssueImpactedAccountsAttributes {
  /**
   * The `page[size]` accounts with the most errors, then up to 10,000 more accounts of the requested
   * segments, most errors first. With `filter[segment_only]`, only accounts of the requested segments, up to
   * `page[size]`.
   */
  "accounts": Array<IssueImpactedAccount>;
  /**
   * Exact number of distinct accounts affected by the issue in the time window.
   */
  "distinctCount": Int64;
  /**
   * Number of the issue's error events tied to an account. An error reported by several sources, such as an
   * APM span and a log, counts once per source.
   */
  "errorCount": Int64;
  /**
   * One entry per requested segment found in the organization, in the requested order, including segments
   * without affected accounts. Empty without `filter[segment_ids]` or `filter[segment_names]`, or when
   * `segments_unavailable` is true.
   */
  "segments": Array<IssueImpactedSegment>;
  /**
   * Whether segment data couldn't be retrieved, for example because Product Analytics isn't enabled for the
   * organization. The accounts are still listed, with empty `segment_ids`.
   */
  "segmentsUnavailable": boolean;
  /**
   * Whether the list omits affected accounts that it could include, because it reached its size limit. With
   * `filter[segment_only]`, only accounts of the requested segments count.
   */
  "truncated": boolean;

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
    accounts: {
      baseName: "accounts",
      type: "Array<IssueImpactedAccount>",
      required: true,
    },
    distinctCount: {
      baseName: "distinct_count",
      type: "number",
      required: true,
      format: "int64",
    },
    errorCount: {
      baseName: "error_count",
      type: "number",
      required: true,
      format: "int64",
    },
    segments: {
      baseName: "segments",
      type: "Array<IssueImpactedSegment>",
      required: true,
    },
    segmentsUnavailable: {
      baseName: "segments_unavailable",
      type: "boolean",
      required: true,
    },
    truncated: {
      baseName: "truncated",
      type: "boolean",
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
    return IssueImpactedAccountsAttributes.attributeTypeMap;
  }

  public constructor() {}
}
