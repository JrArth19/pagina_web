import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import {ContactFormModalComponent} from "./contact-form-modal.component";

@Component({
  selector: 'app-administrador',
  imports: [MatIconModule],
  templateUrl: './administrador.html',
})
export class Administrador {

 constructor(private dialog: MatDialog) {}

  openModal() {
    this.dialog.open(ContactFormModalComponent, {
      backdropClass: 'bg-black/40',
      panelClass: 'rounded-2xl',
      autoFocus: false
    });
  }

}
