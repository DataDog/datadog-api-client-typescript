/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeStatus } from "./SecurityAgentSituationalKnowledgeStatus";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a situational knowledge entry to create (a context entry, shown as Situational Context in
 * Datadog).
 */
export class SecurityAgentSituationalKnowledgeCreateAttributes {
  /**
   * The data source the entry is about, for example `cloudtrail`, at most 100 characters. Investigations read
   * every enabled entry whatever this value is. An empty value, or one with leading or trailing whitespace,
   * returns `400`. Omit it when the entry is not about one data source.
   */
  "applicableDatasource"?: string;
  /**
   * The note Bits Security Analyst reads, at most 1000 characters. Content that another entry already has,
   * including one awaiting review in Datadog, returns `409`.
   */
  "content": string;
  /**
   * When the entry expires, stored in UTC. It must be in the future when creating. Omit it to never expire.
   */
  "expirationTime"?: Date;
  /**
   * The status of an entry. Bits Security Analyst reads `enabled` entries only. These operations only ever
   * return `enabled` or `disabled`: entries awaiting review in Datadog never appear in them. An entry past its
   * `expiration_time` keeps its status, and Bits Security Analyst no longer reads it.
   */
  "status": SecurityAgentSituationalKnowledgeStatus;
  /**
   * The tags of the entry, at most 20. Situational tags are free-form labels that keep their case: each is at
   * most 60 characters, not empty, and without leading or trailing whitespace. Unlike procedure tags, they need
   * no `key:value` form.
   */
  "tags"?: Array<string>;
  /**
   * The title of the entry, at most 200 characters. An empty title, or one with leading or trailing whitespace,
   * returns `400`.
   */
  "title"?: string;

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
    applicableDatasource: {
      baseName: "applicable_datasource",
      type: "string",
    },
    content: {
      baseName: "content",
      type: "string",
      required: true,
    },
    expirationTime: {
      baseName: "expiration_time",
      type: "Date",
      format: "date-time",
    },
    status: {
      baseName: "status",
      type: "SecurityAgentSituationalKnowledgeStatus",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
    },
    title: {
      baseName: "title",
      type: "string",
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
    return SecurityAgentSituationalKnowledgeCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
