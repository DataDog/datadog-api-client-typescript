/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RunWorkflowExecutionInput } from "./RunWorkflowExecutionInput";
import { RunWorkflowWidgetDefinitionType } from "./RunWorkflowWidgetDefinitionType";
import { WidgetTextAlign } from "./WidgetTextAlign";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Run workflow is widget that allows you to run a workflow from a dashboard.
 */
export class RunWorkflowWidgetDefinition {
  /**
   * The description of the widget.
   */
  "description"?: string;
  /**
   * Array of workflow inputs to map to dashboard template variables.
   */
  "inputs"?: Array<RunWorkflowExecutionInput>;
  /**
   * Optional free-form notes associated with the widget.
   */
  "notes"?: string;
  /**
   * Title of the widget.
   */
  "title"?: string;
  /**
   * Widget Text Align.
   */
  "titleAlign"?: WidgetTextAlign;
  /**
   * Size of the title.
   */
  "titleSize"?: string;
  /**
   * Type discriminator.
   */
  "type": RunWorkflowWidgetDefinitionType;
  /**
   * Workflow id.
   */
  "workflowId": string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    description: {
      baseName: "description",
      type: "string",
    },
    inputs: {
      baseName: "inputs",
      type: "Array<RunWorkflowExecutionInput>",
    },
    notes: {
      baseName: "notes",
      type: "string",
    },
    title: {
      baseName: "title",
      type: "string",
    },
    titleAlign: {
      baseName: "title_align",
      type: "WidgetTextAlign",
    },
    titleSize: {
      baseName: "title_size",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "RunWorkflowWidgetDefinitionType",
      required: true,
    },
    workflowId: {
      baseName: "workflow_id",
      type: "string",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return RunWorkflowWidgetDefinition.attributeTypeMap;
  }

  public constructor() {}
}
