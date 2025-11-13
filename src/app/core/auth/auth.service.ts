import { Injectable } from '@angular/core';
import {Subject} from "rxjs";

@Injectable()
export class AuthService {

  constructor() { }

  isLogged$: Subject<boolean> = new Subject<boolean>();

  private islogged = false;

  logIn(): void {
    this.islogged = true;
    this.isLogged$.next(this.islogged);
  }

  logOut(): void {
    this.islogged = false;
    this.isLogged$.next(this.islogged);

  }

  getToken() {
    return 'test';
  }

  isLoggedIn(): boolean {
    return this.islogged;
  }

}
