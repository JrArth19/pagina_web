import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-contact-form-modal',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './contact-form-modal.html',
})
export class ContactFormModalComponent {
  constructor(private dialogRef: MatDialogRef<ContactFormModalComponent>) {}

  close() {
    this.dialogRef.close();
  }
}
