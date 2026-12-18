import {
  BaseAPIRequestFactory,
  RequiredError,
} from "../../datadog-api-client-common/baseapi";
import {
  Configuration,
  applySecurityAuthentication,
} from "../../datadog-api-client-common/configuration";
import {
  RequestContext,
  HttpMethod,
  ResponseContext,
} from "../../datadog-api-client-common/http/http";

import { logger } from "../../../logger";
import { ObjectSerializer } from "../models/ObjectSerializer";
import { ApiException } from "../../datadog-api-client-common/exception";
import { Int64Input } from "../../datadog-api-client-common/util";

import { APIErrorResponse } from "../models/APIErrorResponse";
import { CreateWorkflowRequest } from "../models/CreateWorkflowRequest";
import { CreateWorkflowResponse } from "../models/CreateWorkflowResponse";
import { GetWorkflowResponse } from "../models/GetWorkflowResponse";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";
import { ListWorkflowsResponse } from "../models/ListWorkflowsResponse";
import { UpdateWorkflowRequest } from "../models/UpdateWorkflowRequest";
import { UpdateWorkflowResponse } from "../models/UpdateWorkflowResponse";
import { WorkflowInstanceCreateRequest } from "../models/WorkflowInstanceCreateRequest";
import { WorkflowInstanceCreateResponse } from "../models/WorkflowInstanceCreateResponse";
import { WorkflowListInstancesResponse } from "../models/WorkflowListInstancesResponse";
import { WorkflowListItem } from "../models/WorkflowListItem";
import { WorklflowCancelInstanceResponse } from "../models/WorklflowCancelInstanceResponse";
import { WorklflowGetInstanceResponse } from "../models/WorklflowGetInstanceResponse";

export class WorkflowAutomationApiRequestFactory extends BaseAPIRequestFactory {
  public async cancelWorkflowInstance(
    workflowId: string,
    instanceId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'workflowId' is not null or undefined
    if (workflowId === null || workflowId === undefined) {
      throw new RequiredError("workflowId", "cancelWorkflowInstance");
    }

    // verify required parameter 'instanceId' is not null or undefined
    if (instanceId === null || instanceId === undefined) {
      throw new RequiredError("instanceId", "cancelWorkflowInstance");
    }

    // Path Params
    const localVarPath =
      "/api/v2/workflows/{workflow_id}/instances/{instance_id}/cancel"
        .replace("{workflow_id}", encodeURIComponent(String(workflowId)))
        .replace("{instance_id}", encodeURIComponent(String(instanceId)));

    // Make Request Context
    const requestContext = _config
      .getServer("v2.WorkflowAutomationApi.cancelWorkflowInstance")
      .makeRequestContext(localVarPath, HttpMethod.PUT);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createWorkflow(
    body: CreateWorkflowRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createWorkflow");
    }

    // Path Params
    const localVarPath = "/api/v2/workflows";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.WorkflowAutomationApi.createWorkflow")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "CreateWorkflowRequest", ""),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createWorkflowInstance(
    workflowId: string,
    body: WorkflowInstanceCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'workflowId' is not null or undefined
    if (workflowId === null || workflowId === undefined) {
      throw new RequiredError("workflowId", "createWorkflowInstance");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createWorkflowInstance");
    }

    // Path Params
    const localVarPath = "/api/v2/workflows/{workflow_id}/instances".replace(
      "{workflow_id}",
      encodeURIComponent(String(workflowId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.WorkflowAutomationApi.createWorkflowInstance")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "WorkflowInstanceCreateRequest", ""),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteWorkflow(
    workflowId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'workflowId' is not null or undefined
    if (workflowId === null || workflowId === undefined) {
      throw new RequiredError("workflowId", "deleteWorkflow");
    }

    // Path Params
    const localVarPath = "/api/v2/workflows/{workflow_id}".replace(
      "{workflow_id}",
      encodeURIComponent(String(workflowId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.WorkflowAutomationApi.deleteWorkflow")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getWorkflow(
    workflowId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'workflowId' is not null or undefined
    if (workflowId === null || workflowId === undefined) {
      throw new RequiredError("workflowId", "getWorkflow");
    }

    // Path Params
    const localVarPath = "/api/v2/workflows/{workflow_id}".replace(
      "{workflow_id}",
      encodeURIComponent(String(workflowId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.WorkflowAutomationApi.getWorkflow")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getWorkflowInstance(
    workflowId: string,
    instanceId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'workflowId' is not null or undefined
    if (workflowId === null || workflowId === undefined) {
      throw new RequiredError("workflowId", "getWorkflowInstance");
    }

    // verify required parameter 'instanceId' is not null or undefined
    if (instanceId === null || instanceId === undefined) {
      throw new RequiredError("instanceId", "getWorkflowInstance");
    }

    // Path Params
    const localVarPath =
      "/api/v2/workflows/{workflow_id}/instances/{instance_id}"
        .replace("{workflow_id}", encodeURIComponent(String(workflowId)))
        .replace("{instance_id}", encodeURIComponent(String(instanceId)));

    // Make Request Context
    const requestContext = _config
      .getServer("v2.WorkflowAutomationApi.getWorkflowInstance")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listWorkflowInstances(
    workflowId: string,
    pageSize?: Int64Input,
    pageNumber?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'workflowId' is not null or undefined
    if (workflowId === null || workflowId === undefined) {
      throw new RequiredError("workflowId", "listWorkflowInstances");
    }

    // Path Params
    const localVarPath = "/api/v2/workflows/{workflow_id}/instances".replace(
      "{workflow_id}",
      encodeURIComponent(String(workflowId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.WorkflowAutomationApi.listWorkflowInstances")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        ObjectSerializer.serialize(pageSize, "number", "int64"),
        ""
      );
    }
    if (pageNumber !== undefined) {
      requestContext.setQueryParam(
        "page[number]",
        ObjectSerializer.serialize(pageNumber, "number", "int64"),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listWorkflows(
    limit?: Int64Input,
    page?: Int64Input,
    sort?: string,
    filterQuery?: string,
    filterSearch?: string,
    filterTriggerIds?: Array<string>,
    filterIncludeUnpublished?: boolean,
    filterIncludeSpecs?: boolean,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/workflows";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.WorkflowAutomationApi.listWorkflows")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (limit !== undefined) {
      requestContext.setQueryParam(
        "limit",
        ObjectSerializer.serialize(limit, "number", "int64"),
        ""
      );
    }
    if (page !== undefined) {
      requestContext.setQueryParam(
        "page",
        ObjectSerializer.serialize(page, "number", "int64"),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "string", ""),
        ""
      );
    }
    if (filterQuery !== undefined) {
      requestContext.setQueryParam(
        "filter[query]",
        ObjectSerializer.serialize(filterQuery, "string", ""),
        ""
      );
    }
    if (filterSearch !== undefined) {
      requestContext.setQueryParam(
        "filter[search]",
        ObjectSerializer.serialize(filterSearch, "string", ""),
        ""
      );
    }
    if (filterTriggerIds !== undefined) {
      requestContext.setQueryParam(
        "filter[triggerIds]",
        ObjectSerializer.serialize(filterTriggerIds, "Array<string>", ""),
        "multi"
      );
    }
    if (filterIncludeUnpublished !== undefined) {
      requestContext.setQueryParam(
        "filter[includeUnpublished]",
        ObjectSerializer.serialize(filterIncludeUnpublished, "boolean", ""),
        ""
      );
    }
    if (filterIncludeSpecs !== undefined) {
      requestContext.setQueryParam(
        "filter[includeSpecs]",
        ObjectSerializer.serialize(filterIncludeSpecs, "boolean", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateWorkflow(
    workflowId: string,
    body: UpdateWorkflowRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'workflowId' is not null or undefined
    if (workflowId === null || workflowId === undefined) {
      throw new RequiredError("workflowId", "updateWorkflow");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateWorkflow");
    }

    // Path Params
    const localVarPath = "/api/v2/workflows/{workflow_id}".replace(
      "{workflow_id}",
      encodeURIComponent(String(workflowId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.WorkflowAutomationApi.updateWorkflow")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "UpdateWorkflowRequest", ""),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }
}

export class WorkflowAutomationApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to cancelWorkflowInstance
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async cancelWorkflowInstance(
    response: ResponseContext
  ): Promise<WorklflowCancelInstanceResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: WorklflowCancelInstanceResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "WorklflowCancelInstanceResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as WorklflowCancelInstanceResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: WorklflowCancelInstanceResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "WorklflowCancelInstanceResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as WorklflowCancelInstanceResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createWorkflow
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createWorkflow(
    response: ResponseContext
  ): Promise<CreateWorkflowResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: CreateWorkflowResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CreateWorkflowResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CreateWorkflowResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: CreateWorkflowResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CreateWorkflowResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CreateWorkflowResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createWorkflowInstance
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createWorkflowInstance(
    response: ResponseContext
  ): Promise<WorkflowInstanceCreateResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: WorkflowInstanceCreateResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "WorkflowInstanceCreateResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as WorkflowInstanceCreateResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: WorkflowInstanceCreateResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "WorkflowInstanceCreateResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as WorkflowInstanceCreateResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteWorkflow
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteWorkflow(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getWorkflow
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getWorkflow(
    response: ResponseContext
  ): Promise<GetWorkflowResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GetWorkflowResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GetWorkflowResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GetWorkflowResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: GetWorkflowResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GetWorkflowResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GetWorkflowResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getWorkflowInstance
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getWorkflowInstance(
    response: ResponseContext
  ): Promise<WorklflowGetInstanceResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: WorklflowGetInstanceResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "WorklflowGetInstanceResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as WorklflowGetInstanceResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: WorklflowGetInstanceResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "WorklflowGetInstanceResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as WorklflowGetInstanceResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listWorkflowInstances
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listWorkflowInstances(
    response: ResponseContext
  ): Promise<WorkflowListInstancesResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: WorkflowListInstancesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "WorkflowListInstancesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as WorkflowListInstancesResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: WorkflowListInstancesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "WorkflowListInstancesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as WorkflowListInstancesResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listWorkflows
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listWorkflows(
    response: ResponseContext
  ): Promise<ListWorkflowsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ListWorkflowsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListWorkflowsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListWorkflowsResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ListWorkflowsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListWorkflowsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListWorkflowsResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateWorkflow
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateWorkflow(
    response: ResponseContext
  ): Promise<UpdateWorkflowResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: UpdateWorkflowResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "UpdateWorkflowResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as UpdateWorkflowResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: UpdateWorkflowResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "UpdateWorkflowResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as UpdateWorkflowResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface WorkflowAutomationApiCancelWorkflowInstanceRequest {
  /**
   * The ID of the workflow.
   * @type string
   */
  workflowId: string;
  /**
   * The ID of the workflow instance.
   * @type string
   */
  instanceId: string;
}

export interface WorkflowAutomationApiCreateWorkflowRequest {
  /**
   * @type CreateWorkflowRequest
   */
  body: CreateWorkflowRequest;
}

export interface WorkflowAutomationApiCreateWorkflowInstanceRequest {
  /**
   * The ID of the workflow.
   * @type string
   */
  workflowId: string;
  /**
   * @type WorkflowInstanceCreateRequest
   */
  body: WorkflowInstanceCreateRequest;
}

export interface WorkflowAutomationApiDeleteWorkflowRequest {
  /**
   * The ID of the workflow.
   * @type string
   */
  workflowId: string;
}

export interface WorkflowAutomationApiGetWorkflowRequest {
  /**
   * The ID of the workflow.
   * @type string
   */
  workflowId: string;
}

export interface WorkflowAutomationApiGetWorkflowInstanceRequest {
  /**
   * The ID of the workflow.
   * @type string
   */
  workflowId: string;
  /**
   * The ID of the workflow instance.
   * @type string
   */
  instanceId: string;
}

export interface WorkflowAutomationApiListWorkflowInstancesRequest {
  /**
   * The ID of the workflow.
   * @type string
   */
  workflowId: string;
  /**
   * Number of items to return per page. The maximum allowed value is 100.
   * @type Int64Input
   */
  pageSize?: Int64Input;
  /**
   * Specific page number to return.
   * @type Int64Input
   */
  pageNumber?: Int64Input;
}

export interface WorkflowAutomationApiListWorkflowsRequest {
  /**
   * The maximum number of workflows to return per page.
   * @type Int64Input
   */
  limit?: Int64Input;
  /**
   * The page number to return, starting from 0.
   * @type Int64Input
   */
  page?: Int64Input;
  /**
   * The sort order for the returned workflows. Provide a comma-separated list of fields, each optionally prefixed with `-` for descending order. Supported fields are `name`, `createdAt`, `updatedAt`, `creatorName`, `ownerName`, and `lastExecutedAt`.
   * @type string
   */
  sort?: string;
  /**
   * A search query used to filter the returned workflows. The query performs a case-insensitive substring match against each workflow's name, creator name, and handle. If the query contains a colon (for example, `team:infra`), the query is treated as a `key:value` tag filter. To filter by owner, status, or other fields, or to combine conditions, use `filter[search]` instead.
   * @type string
   */
  filterQuery?: string;
  /**
   * A search expression used to filter the returned workflows, using the same syntax as the Workflow Automation search bar. A term without a field, such as `deploy`, matches the workflow name, creator, owner, or handle (same as `text:deploy`). To filter on a field, name it, for example `owner:jane@example.com`, `name:deploy*`, `status:published`, `trigger:monitor`, `tag:env:prod`, `team:infra`, or `createdAt:>2025-01-01`. Adjacent terms are combined with `AND`. Combine terms with `AND`, `OR`, `NOT` (or `-`), and parentheses. `*` and `?` wildcards are supported for text fields. Supported fields are `id`, `name`, `text`, `owner`, `trigger`, `status`, `handle`, `createdAt`, `updatedAt`, `lastExecutedAt`, `hasDraft`, `tag`, `team`, and `service`. Unlike the other filters, workflows of every status are returned unless the expression filters on `status`. Cannot be combined with `filter[query]`, `filter[triggerIds]`, or `filter[includeUnpublished]`. An invalid expression returns a 400 error.
   * @type string
   */
  filterSearch?: string;
  /**
   * Filters the returned workflows by one or more trigger types, such as `monitor`, `schedule`, or `githubWebhook`. To specify the multiple types, repeat this parameter.
   * @type Array<string>
   */
  filterTriggerIds?: Array<string>;
  /**
   * Whether to include unpublished workflows in the response.
   * @type boolean
   */
  filterIncludeUnpublished?: boolean;
  /**
   * Whether to include the full spec of each workflow in the response. When `false` (the default), each workflow's `spec` is returned as `null`.
   * @type boolean
   */
  filterIncludeSpecs?: boolean;
}

export interface WorkflowAutomationApiUpdateWorkflowRequest {
  /**
   * The ID of the workflow.
   * @type string
   */
  workflowId: string;
  /**
   * @type UpdateWorkflowRequest
   */
  body: UpdateWorkflowRequest;
}

export class WorkflowAutomationApi {
  private requestFactory: WorkflowAutomationApiRequestFactory;
  private responseProcessor: WorkflowAutomationApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: WorkflowAutomationApiRequestFactory,
    responseProcessor?: WorkflowAutomationApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new WorkflowAutomationApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor ||
      new WorkflowAutomationApiResponseProcessor(configuration);
  }

  /**
   * Cancels a specific execution of a given workflow. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   * @param param The request object
   */
  public cancelWorkflowInstance(
    param: WorkflowAutomationApiCancelWorkflowInstanceRequest,
    options?: Configuration
  ): Promise<WorklflowCancelInstanceResponse> {
    const requestContextPromise = this.requestFactory.cancelWorkflowInstance(
      param.workflowId,
      param.instanceId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.cancelWorkflowInstance(responseContext);
        });
    });
  }

  /**
   * Create a new workflow, returning the workflow ID. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   * @param param The request object
   */
  public createWorkflow(
    param: WorkflowAutomationApiCreateWorkflowRequest,
    options?: Configuration
  ): Promise<CreateWorkflowResponse> {
    const requestContextPromise = this.requestFactory.createWorkflow(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createWorkflow(responseContext);
        });
    });
  }

  /**
   * Execute the given workflow. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   *
   * The request body must be a JSON object. If the body includes a `meta.payload` object, Datadog maps its fields to the workflow's input parameters. Datadog does not map other fields, but the workflow can access the raw request body as a string through `Source.api.requestBody`. Requests with a body that is not valid JSON are rejected with a `400` error. For examples, see [Pass data in the API request body](https://docs.datadoghq.com/actions/workflows/trigger/#pass-data-in-the-api-request-body).
   * @param param The request object
   */
  public createWorkflowInstance(
    param: WorkflowAutomationApiCreateWorkflowInstanceRequest,
    options?: Configuration
  ): Promise<WorkflowInstanceCreateResponse> {
    const requestContextPromise = this.requestFactory.createWorkflowInstance(
      param.workflowId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createWorkflowInstance(responseContext);
        });
    });
  }

  /**
   * Delete a workflow by ID. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   * @param param The request object
   */
  public deleteWorkflow(
    param: WorkflowAutomationApiDeleteWorkflowRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteWorkflow(
      param.workflowId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteWorkflow(responseContext);
        });
    });
  }

  /**
   * Get a workflow by ID. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   * @param param The request object
   */
  public getWorkflow(
    param: WorkflowAutomationApiGetWorkflowRequest,
    options?: Configuration
  ): Promise<GetWorkflowResponse> {
    const requestContextPromise = this.requestFactory.getWorkflow(
      param.workflowId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getWorkflow(responseContext);
        });
    });
  }

  /**
   * Get a specific execution of a given workflow. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   * @param param The request object
   */
  public getWorkflowInstance(
    param: WorkflowAutomationApiGetWorkflowInstanceRequest,
    options?: Configuration
  ): Promise<WorklflowGetInstanceResponse> {
    const requestContextPromise = this.requestFactory.getWorkflowInstance(
      param.workflowId,
      param.instanceId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getWorkflowInstance(responseContext);
        });
    });
  }

  /**
   * List all instances of a given workflow. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   * @param param The request object
   */
  public listWorkflowInstances(
    param: WorkflowAutomationApiListWorkflowInstancesRequest,
    options?: Configuration
  ): Promise<WorkflowListInstancesResponse> {
    const requestContextPromise = this.requestFactory.listWorkflowInstances(
      param.workflowId,
      param.pageSize,
      param.pageNumber,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listWorkflowInstances(responseContext);
        });
    });
  }

  /**
   * List all workflows in your organization. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   * @param param The request object
   */
  public listWorkflows(
    param: WorkflowAutomationApiListWorkflowsRequest = {},
    options?: Configuration
  ): Promise<ListWorkflowsResponse> {
    const requestContextPromise = this.requestFactory.listWorkflows(
      param.limit,
      param.page,
      param.sort,
      param.filterQuery,
      param.filterSearch,
      param.filterTriggerIds,
      param.filterIncludeUnpublished,
      param.filterIncludeSpecs,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listWorkflows(responseContext);
        });
    });
  }

  /**
   * Provide a paginated version of listWorkflows returning a generator with all the items.
   */
  public async *listWorkflowsWithPagination(
    param: WorkflowAutomationApiListWorkflowsRequest = {},
    options?: Configuration
  ): AsyncGenerator<WorkflowListItem> {
    let pageSize = 50;
    if (param.limit !== undefined) {
      pageSize = Number(param.limit);
    }
    param.limit = pageSize;
    param.page = 0;
    while (true) {
      const requestContext = await this.requestFactory.listWorkflows(
        param.limit,
        param.page,
        param.sort,
        param.filterQuery,
        param.filterSearch,
        param.filterTriggerIds,
        param.filterIncludeUnpublished,
        param.filterIncludeSpecs,
        options
      );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response = await this.responseProcessor.listWorkflows(
        responseContext
      );
      const responseData = response.data;
      if (responseData === undefined) {
        break;
      }
      const results = responseData;
      for (const item of results) {
        yield item;
      }
      if (results.length < pageSize) {
        break;
      }
      param.page = Number(param.page) + 1;
    }
  }

  /**
   * Update a workflow by ID. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   * @param param The request object
   */
  public updateWorkflow(
    param: WorkflowAutomationApiUpdateWorkflowRequest,
    options?: Configuration
  ): Promise<UpdateWorkflowResponse> {
    const requestContextPromise = this.requestFactory.updateWorkflow(
      param.workflowId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateWorkflow(responseContext);
        });
    });
  }
}
