/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CohortQuery } from "./CohortQuery";
import { CohortRequestRequestType } from "./CohortRequestRequestType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Cohort Request.
 */
export class CohortRequest {
  /**
   * Cohort Query.
   */
  "query": CohortQuery;
  /**
   * Request type discriminator.
   */
  "requestType": CohortRequestRequestType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    query: {
      baseName: "query",
      type: "CohortQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "CohortRequestRequestType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CohortRequest.attributeTypeMap;
  }

  public constructor() {}
}
