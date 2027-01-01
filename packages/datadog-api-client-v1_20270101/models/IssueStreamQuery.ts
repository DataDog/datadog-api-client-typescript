/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueStreamDataSource } from "./IssueStreamDataSource";
import { IssueStreamPersona } from "./IssueStreamPersona";
import { IssueStreamSort } from "./IssueStreamSort";
import { IssueStreamState } from "./IssueStreamState";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * List stream query for Error Tracking issues.
 */
export class IssueStreamQuery {
  /**
   * Assignee uuids.
   */
  "assigneeUuids"?: Array<string>;
  /**
   * Code gen fix states.
   */
  "codeGenFixStates"?: Array<string>;
  /**
   * Source organization UUIDs for cross-organization queries.
   */
  "crossOrgUuids"?: Array<string>;
  /**
   * Data source for Error Tracking issue stream queries.
   */
  "dataSource": IssueStreamDataSource;
  /**
   * List of indexes to query.
   */
  "indexes"?: Array<string>;
  /**
   * Muted.
   */
  "muted"?: boolean;
  /**
   * Issues search persona filter.
   * While we unified the issues search by returning issues regardless of track,
   * We should still be able to serve each individual persona with the Data they understand
   * eg. by applying browser, widget renders only issues related to/from browser.
   */
  "persona"?: IssueStreamPersona;
  /**
   * Query string used to filter results.
   */
  "queryString": string;
  /**
   * Issue Stream Sort.
   */
  "sort"?: IssueStreamSort;
  /**
   * States.
   */
  "states"?: Array<IssueStreamState>;
  /**
   * Suspected causes.
   */
  "suspectedCauses"?: Array<string>;
  /**
   * Team handles.
   */
  "teamHandles"?: Array<string>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    assigneeUuids: {
      baseName: "assignee_uuids",
      type: "Array<string>",
    },
    codeGenFixStates: {
      baseName: "code_gen_fix_states",
      type: "Array<string>",
    },
    crossOrgUuids: {
      baseName: "cross_org_uuids",
      type: "Array<string>",
    },
    dataSource: {
      baseName: "data_source",
      type: "IssueStreamDataSource",
      required: true,
    },
    indexes: {
      baseName: "indexes",
      type: "Array<string>",
    },
    muted: {
      baseName: "muted",
      type: "boolean",
    },
    persona: {
      baseName: "persona",
      type: "IssueStreamPersona",
    },
    queryString: {
      baseName: "query_string",
      type: "string",
      required: true,
    },
    sort: {
      baseName: "sort",
      type: "IssueStreamSort",
    },
    states: {
      baseName: "states",
      type: "Array<IssueStreamState>",
    },
    suspectedCauses: {
      baseName: "suspected_causes",
      type: "Array<string>",
    },
    teamHandles: {
      baseName: "team_handles",
      type: "Array<string>",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return IssueStreamQuery.attributeTypeMap;
  }

  public constructor() {}
}
