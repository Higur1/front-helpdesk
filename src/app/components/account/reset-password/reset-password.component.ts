import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {
  token = '';
  password = new FormControl('', [Validators.required, Validators.minLength(6)]);
  confirmation = new FormControl('', [Validators.required]);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private toast: ToastrService
  ) { }

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParamMap.get('token') || '';
  }

  get valid(): boolean {
    return !!this.token && this.password.valid && this.password.value === this.confirmation.value;
  }

  submit(): void {
    if (!this.valid) { return; }
    this.authService.resetPassword(this.token, this.password.value).subscribe(() => {
      this.toast.success('Password updated. Log in with the new password.');
      this.router.navigate(['login']);
    }, () => {
      this.toast.error('This link is invalid or expired. Request a new one.');
    });
  }
}
