import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../user.service';
import { User } from '../models/user.modal';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  allUsers: User[] = [];
  filteredUsers: User[] = [];
  searchTerm = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.allUsers = this.userService.getAllUsers();
    this.filteredUsers = [...this.allUsers];
  }

  onSearch(): void {
    if (this.searchTerm.trim() === '') {
      this.filteredUsers = [...this.allUsers];
    } else {
      this.filteredUsers = this.userService.searchUsersByName(this.searchTerm);
    }
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.onSearch();
  }

}