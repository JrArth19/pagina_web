import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { SessionService } from "../../services/session.service";
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  imports: [FormsModule]
})
export class Login {

  username = '';

  constructor(
    private router: Router,
    private session: SessionService
  ) {}

  ingresar() {
    this.session.setSession(this.username);
    this.router.navigate(['/dashboard']);
  }
}
