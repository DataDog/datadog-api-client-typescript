/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueImpactedSegment } from "./IssueImpactedSegment";
import { IssueImpactedUser } from "./IssueImpactedUser";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The users affected by the issue in the time window, from the errors' `usr.id` attribute. Errors without a
 * user aren't counted.
 */
export class IssueImpactedUsersAttributes {
  /**
   * Exact number of distinct users affected by the issue in the time window.
   */
  "distinctCount": Int64;
  /**
   * Number of the issue's error events tied to a user. An error reported by several sources, such as an
   * APM span and a log, counts once per source.
   */
  "errorCount": Int64;
  /**
   * One entry per requested segment found in the organization, in the requested order, including segments
   * without affected users. Empty without `filter[segment_ids]` or `filter[segment_names]`, or when
   * `segments_unavailable` is true.
   */
  "segments": Array<IssueImpactedSegment>;
  /**
   * Whether segment data couldn't be retrieved, for example because Product Analytics isn't enabled for the
   * organization. The users are still listed, with empty `segment_ids`.
   */
  "segmentsUnavailable": boolean;
  /**
   * Whether the list omits affected users that it could include, because it reached its size limit. With
   * `filter[segment_only]`, only users of the requested segments count.
   */
  "truncated": boolean;
  /**
   * The `page[size]` users with the most errors, then the `page[size]` users with the most errors of each
   * requested segment, most errors first. With `filter[segment_only]`, only the users of each requested
   * segment.
   */
  "users": Array<IssueImpactedUser>;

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
    users: {
      baseName: "users",
      type: "Array<IssueImpactedUser>",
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
    return IssueImpactedUsersAttributes.attributeTypeMap;
  }

  public constructor() {}
}
