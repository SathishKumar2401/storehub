import { Service } from '@angular/core';

@Service()
export class Auth {
  isLoggedIn = false;
  constructor() {}
  login(email: string, password: string) {
    const {mail, pass} = {mail:'admin@gmail.com', pass:'Admin@1234'};
    if((mail === email) && (pass===password)) {
      this.isLoggedIn = true;
      return true;
    } else {
      return false;
    }
  }
}
