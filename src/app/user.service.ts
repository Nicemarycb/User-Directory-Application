import { Injectable } from '@angular/core';
import { User } from './models/user.modal';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: User[] = [];
  private nextId = 1;

  constructor() {
  
    const savedUsers = localStorage.getItem('users');
    if (savedUsers) {
      this.users = JSON.parse(savedUsers);
      if (this.users.length > 0) {
        this.nextId = Math.max(...this.users.map(u => u.id)) + 1;
      }
    }
  }

  getAllUsers(): User[] {
    return [...this.users];
  }

  addUser(user: Omit<User, 'id'>): void {
    const newUser: User = {
      id: this.nextId++,
      ...user
    };
    this.users.push(newUser);
    this.saveToLocalStorage();
  }

  searchUsersByName(searchTerm: string): User[] {
    if (!searchTerm.trim()) {
      return this.getAllUsers();
    }
    const term = searchTerm.toLowerCase();
    return this.users.filter(user => 
      user.name.toLowerCase().includes(term)
    );
  }

  private saveToLocalStorage(): void {
    localStorage.setItem('users', JSON.stringify(this.users));
  }

  clearAllUsers(): void {
    this.users = [];
    this.nextId = 1;
    localStorage.removeItem('users');
  }
}