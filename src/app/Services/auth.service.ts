import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../core/interfaces/user';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private _HttpClient: HttpClient) { }


  private userSubject = new BehaviorSubject<User | undefined>(undefined);
  public user$ = this.userSubject.asObservable();

  signUp(data:any):Observable<any>{
    return  this._HttpClient.post('http://localhost:3000/register', data)
  }

  login(data:any):Observable<any>{
  return this._HttpClient.post('http://localhost:3000/login', data);
  }



  setUser(user: User) {
    this.userSubject.next(user);
    localStorage.setItem('user', JSON.stringify(user));
  }

  getUser() : User | undefined{
    const stored = localStorage.getItem('user');
    if (stored && !this.userSubject.value) {
      this.userSubject.next(JSON.parse(stored));
    }
    return this.userSubject.value;
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.userSubject.next(undefined);
  }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'token': `${token}`
    });
  }

  addAdmin(adminData: any) {
    return this._HttpClient.post('http://localhost:3000/admin/addadmin', adminData, {headers: this.getHeaders()});
  }

  getUsers() : Observable<any> {
    return this._HttpClient.get('http://localhost:3000/users',{headers : this.getHeaders()});
  }

}
