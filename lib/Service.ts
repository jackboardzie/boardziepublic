import axios, { AxiosResponse, AxiosError, AxiosRequestConfig } from 'axios';
const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL;


class ApiService {
  private static getAuthToken(): string | null {
    return localStorage.getItem('authToken');
  }

  private static getHeaders(): Record<string, string> {
    const token = this.getAuthToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `${token}`;
    }

    return headers;
  }

  public static async get<T>(endpoint: string, params?: { limit: number; page: number; searchName: string; swLng: number; swLat: number; neLng: number; neLat: number; }): Promise<any> {
    try {
      const response: AxiosResponse<T> = await axios.get(`${BASE_URL}${endpoint}`, {
        headers: this.getHeaders(),
        withCredentials: true,
        timeout: 30000,
        params
      });
      return response.data;
    } catch (error: any) {
      return this.handleError(error);
    }
  }

  public static async post<T>(endpoint: string, data?: Record<string, unknown> | FormData, headers = {}): Promise<any> {
    try {
      console.log("the headers are ", { ...headers, ...this.getHeaders() })
      const response: AxiosResponse<T> = await axios.post(`${BASE_URL}${endpoint}`, data, {
        headers: { ...this.getHeaders(), ...headers },
        withCredentials: true,
      });
      return response.data;
    } catch (error: any) {
      return this.handleError(error);
    }
  }

  public static async put<T>(endpoint: string, data: Record<string, unknown>, headers = {}): Promise<any> {
    try {
      console.log("the headers are ", { ...headers, ...this.getHeaders() })
      const response: AxiosResponse<T> = await axios.put(`${BASE_URL}${endpoint}`, data, {
        headers: { ...this.getHeaders(), ...headers },
        withCredentials: true,
      });
      return response.data;
    } catch (error: any) {

      return this.handleError(error);
    }
  }

  public static async delete<T>(endpoint: string): Promise<any> {
    try {
      const response: AxiosResponse<T> = await axios.delete(`${BASE_URL}${endpoint}`, {
        headers: this.getHeaders(),
        withCredentials: true,
      });
      return response.data;
    } catch (error: any) {
      return this.handleError(error);
    }
  }

  public static async patch<T>(endpoint: string, data: Record<string, unknown>): Promise<any> {
    try {
      const response: AxiosResponse<T> = await axios.patch(`${BASE_URL}${endpoint}`, data, {
        headers: this.getHeaders(),
        withCredentials: true,
      });
      return response.data;
    } catch (error: any) {
      return this.handleError(error);
    }
  }


  private static handleError(error: any): { error: any } {
    if (error.response) {
      return { error: error?.response?.data?.message || error?.response?.data?.error || error.response.statusText };
    } else if (error.request) {
      return { error: 'No response from server' };
    } else {
      return { error: error.message };
    }
  }
}

export default ApiService;
