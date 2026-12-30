import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { ToastrService } from 'ngx-toastr';
import { Customer } from 'src/app/models/customer';
import { CustomerService } from 'src/app/services/customer.service';

@Component({
  selector: 'app-customer-list',
  templateUrl: './customer-list.component.html',
  styleUrls: ['./customer-list.component.css']
})
export class CustomerListComponent implements OnInit {
  items: Customer[] = [];
  total = 0;
  page = 0;
  size = 10;
  search = '';
  showInactive = false;
  displayedColumns: string[] = ['name', 'cpf', 'email', 'department', 'actions'];
  private searchTimer: any;

  constructor(private service: CustomerService, private toast: ToastrService) { }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.service.findAll(this.page, this.size, this.search, !this.showInactive).subscribe(response => {
      this.items = response.content;
      this.total = response.totalElements;
    }, () => {
      this.toast.error('Could not load the list. Try again.');
    });
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value.trim();
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => {
      this.search = value;
      this.page = 0;
      this.load();
    }, 350);
  }

  onPage(event: PageEvent): void {
    this.page = event.pageIndex;
    this.size = event.pageSize;
    this.load();
  }

  toggleInactive(): void {
    this.showInactive = !this.showInactive;
    this.page = 0;
    this.load();
  }

  reactivate(item: Customer): void {
    this.service.reactivate(item.id).subscribe(() => {
      this.toast.success('Account reactivated.');
      this.load();
    }, () => {
      this.toast.error('Could not reactivate this account.');
    });
  }
}
