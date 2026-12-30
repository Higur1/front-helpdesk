import { Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {
  email = new FormControl('', [Validators.required, Validators.email]);
  sent = false;

  constructor(private authService: AuthService, private toast: ToastrService) { }

  submit(): void {
    if (this.email.invalid) { return; }
    this.authService.forgotPassword(this.email.value).subscribe(() => {
      this.sent = true;
    }, () => {
      this.toast.error('Could not send the recovery email. Try again in a minute.');
    });
  }
}
