/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { BarChartWidgetDefinition } from "./BarChartWidgetDefinition";
import { ChangeWidgetDefinition } from "./ChangeWidgetDefinition";
import { DistributionWidgetDefinition } from "./DistributionWidgetDefinition";
import { GeomapWidgetDefinition } from "./GeomapWidgetDefinition";
import { HeatgridWidgetDefinition } from "./HeatgridWidgetDefinition";
import { QueryValueWidgetDefinition } from "./QueryValueWidgetDefinition";
import { ScatterPlotWidgetDefinition } from "./ScatterPlotWidgetDefinition";
import { SunburstWidgetDefinition } from "./SunburstWidgetDefinition";
import { TableWidgetDefinition } from "./TableWidgetDefinition";
import { TimeseriesWidgetDefinition } from "./TimeseriesWidgetDefinition";
import { ToplistWidgetDefinition } from "./ToplistWidgetDefinition";
import { TreeMapWidgetDefinition } from "./TreeMapWidgetDefinition";
import { WildcardWidgetDefinition } from "./WildcardWidgetDefinition";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Definition of the widget to split across multiple graphs.
 */

export type SplitGraphWidgetDefinitionSourceWidgetDefinition =
  | BarChartWidgetDefinition
  | ChangeWidgetDefinition
  | DistributionWidgetDefinition
  | GeomapWidgetDefinition
  | HeatgridWidgetDefinition
  | TableWidgetDefinition
  | QueryValueWidgetDefinition
  | ScatterPlotWidgetDefinition
  | SunburstWidgetDefinition
  | TimeseriesWidgetDefinition
  | ToplistWidgetDefinition
  | TreeMapWidgetDefinition
  | WildcardWidgetDefinition
  | UnparsedObject;
