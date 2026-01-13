import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SessionService {

  private userNameSubject = new BehaviorSubject<string>('');  
  userName$ = this.userNameSubject.asObservable();

  private loginDateSubject = new BehaviorSubject<Date | null>(null);
  loginDate$ = this.loginDateSubject.asObservable();

  setSession(name: string) {
    this.userNameSubject.next(name);
    this.loginDateSubject.next(new Date());
  }
  clearSession() {
  this.userNameSubject.next('');
  this.loginDateSubject.next(null);
}

}