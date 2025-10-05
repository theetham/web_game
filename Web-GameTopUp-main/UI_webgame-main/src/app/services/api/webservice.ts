import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Constants } from '../../config/constants';
import { lastValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Webservice {
  constructor(private constants: Constants, private http: HttpClient) {}

  public async register(formData: FormData) {
    const url = this.constants.API_ENDPOINT + '/user/register';
    const response = await lastValueFrom(this.http.post(url, formData));
    return response;
  }

  public async login(data: any) {
    const url = this.constants.API_ENDPOINT + '/user/login';
    return await lastValueFrom(this.http.post(url, data));
  }

  public async getOneProfile(id: number) {
    const url = this.constants.API_ENDPOINT + '/user/profile/' + id;
    const response = await lastValueFrom(this.http.get(url));
    return (response as any).data;
  }

  public async updateProfile(id: number, data: any) {
    const url = this.constants.API_ENDPOINT + '/user/profile/' + id;
    return await lastValueFrom(this.http.put(url, data));
  }
}
