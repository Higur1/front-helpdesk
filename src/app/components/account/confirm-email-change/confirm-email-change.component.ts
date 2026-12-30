import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-confirm-email-change',
  templateUrl: './confirm-email-change.component.html',
  styleUrls: ['./confirm-email-change.component.css']
})
export class ConfirmEmailChangeComponent implements OnInit {
  state: 'working' | 'done' | 'failed' = 'working';

  constructor(private route: ActivatedRoute, private authService: AuthService) { }

  ngOnInit(): void {
    const token = this.route.snapshot.queryParamMap.get('token') || '';
    if (!token) {
      this.state = 'failed';
      return;
    }
    this.authService.confirmEmailChange(token).subscribe(() => {
      this.authService.logout();
      this.state = 'done';
    }, () => {
      this.state = 'failed';
    });
  }
}
