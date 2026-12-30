import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-accept-invite',
  templateUrl: './accept-invite.component.html',
  styleUrls: ['./accept-invite.component.css']
})
export class AcceptInviteComponent implements OnInit {
  token = '';
  name = new FormControl('', [Validators.required]);
  cpf = new FormControl('', [Validators.required]);
  department = new FormControl('', [Validators.required]);
  phone = new FormControl('', [Validators.required]);
  workplace = new FormControl('', [Validators.required]);
  password = new FormControl('', [Validators.required, Validators.minLength(6)]);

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
    return !!this.token && this.name.valid && this.cpf.valid && this.department.valid
      && this.phone.valid && this.workplace.valid && this.password.valid;
  }

  submit(): void {
    if (!this.valid) { return; }
    this.authService.acceptInvite({
      token: this.token,
      name: this.name.value,
      cpf: this.cpf.value,
      department: this.department.value,
      phone: this.phone.value,
      workplace: this.workplace.value,
      password: this.password.value
    }).subscribe(() => {
      this.toast.success('Account created. Log in to get started.');
      this.router.navigate(['login']);
    }, () => {
      this.toast.error('This invite is invalid or expired. Ask an admin for a new one.');
    });
  }
}
