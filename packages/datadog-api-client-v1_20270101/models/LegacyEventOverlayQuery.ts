/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TagsExecution } from "./TagsExecution";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Query for legacy event overlays, used in some graphs.
 * This feature is being migrated to use a standard request definition instead of this special-case query
 */
export class LegacyEventOverlayQuery {
  /**
   * Event overlay query string.
   */
  "q": string;
  /**
   * Used in legacy event management queries (legacy datadog events product).
   * Controls whether search is based on AND or OR
   */
  "tagsExecution"?: TagsExecution;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    q: {
      baseName: "q",
      type: "string",
      required: true,
    },
    tagsExecution: {
      baseName: "tags_execution",
      type: "TagsExecution",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return LegacyEventOverlayQuery.attributeTypeMap;
  }

  public constructor() {}
}
