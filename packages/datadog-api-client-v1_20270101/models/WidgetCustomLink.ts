/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ContextMenuLink } from "./ContextMenuLink";
import { UserDefinedLink } from "./UserDefinedLink";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Custom links help you connect a data value to a URL, like a Datadog page or your AWS console.
 */

export type WidgetCustomLink =
  | ContextMenuLink
  | UserDefinedLink
  | UnparsedObject;
