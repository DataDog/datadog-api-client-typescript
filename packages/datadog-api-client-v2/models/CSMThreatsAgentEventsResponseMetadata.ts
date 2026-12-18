/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CSMThreatsAgentEventsResponsePage } from "./CSMThreatsAgentEventsResponsePage";
import { CSMThreatsAgentEventsResponseStatus } from "./CSMThreatsAgentEventsResponseStatus";
import { CSMThreatsAgentEventsWarning } from "./CSMThreatsAgentEventsWarning";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The metadata associated with a request.
 */
export class CSMThreatsAgentEventsResponseMetadata {
  /**
   * Time elapsed in milliseconds.
   */
  "elapsed"?: Int64;
  /**
   * Paging attributes.
   */
  "page"?: CSMThreatsAgentEventsResponsePage;
  /**
   * The identifier of the request.
   */
  "requestId"?: string;
  /**
   * The status of the response.
   */
  "status"?: CSMThreatsAgentEventsResponseStatus;
  /**
   * A list of warnings (non-fatal errors) encountered. Partial results might be returned if
   * warnings are present in the response.
   */
  "warnings"?: Array<CSMThreatsAgentEventsWarning>;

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
    elapsed: {
      baseName: "elapsed",
      type: "number",
      format: "int64",
    },
    page: {
      baseName: "page",
      type: "CSMThreatsAgentEventsResponsePage",
    },
    requestId: {
      baseName: "request_id",
      type: "string",
    },
    status: {
      baseName: "status",
      type: "CSMThreatsAgentEventsResponseStatus",
    },
    warnings: {
      baseName: "warnings",
      type: "Array<CSMThreatsAgentEventsWarning>",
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
    return CSMThreatsAgentEventsResponseMetadata.attributeTypeMap;
  }

  public constructor() {}
}
