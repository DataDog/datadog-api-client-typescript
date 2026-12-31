/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CreateMaintenanceRequestData } from "./CreateMaintenanceRequestData";
import { MaintenanceRequestMeta } from "./MaintenanceRequestMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request object for creating a maintenance.
 */
export class CreateMaintenanceRequest {
  /**
   * The data object for creating a maintenance.
   */
  "data"?: CreateMaintenanceRequestData;
  /**
   * The supported metadata for a maintenance request.
   */
  "meta"?: MaintenanceRequestMeta;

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
      type: "CreateMaintenanceRequestData",
    },
    meta: {
      baseName: "meta",
      type: "MaintenanceRequestMeta",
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
    return CreateMaintenanceRequest.attributeTypeMap;
  }

  public constructor() {}
}
