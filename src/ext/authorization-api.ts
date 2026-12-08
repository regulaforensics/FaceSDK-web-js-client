import { AuthorizationApi as GenAuthorizationApi } from '../api/authorization-api';
import { LoginRequest, LoginResponse } from '../models';
import { AxiosRequestConfig, AxiosInstance } from 'axios';
import { Configuration } from '../configuration';

export class AuthorizationApi {
    private superClass: GenAuthorizationApi;
    constructor(configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
        this.superClass = new GenAuthorizationApi(configuration, basePath, axios);
    }
    async login(loginRequest: LoginRequest, options?: AxiosRequestConfig): Promise<LoginResponse> {
        const response = await this.superClass.login(loginRequest, options);
        return response.data;
    }
}
