import { Service, computed, signal } from '@angular/core';
import { User } from '@core/models/features/auth/user.model';

interface StoredUser extends User {
  password: string;
}

@Service()
export class AuthService {
  private _nextId = 2;
  private _users = signal<StoredUser[]>([
    { id: 1, name: 'Demo', email: 'demo@shoply.app', password: '123456' },
  ]);
  private _currentUser = signal<User | null>(null);

  readonly user = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._currentUser() !== null);

  login(email: string, password: string): boolean {
    const found = this._users().find((u) => u.email === email && u.password === password);
    if (found) {
      this._currentUser.set({ id: found.id, name: found.name, email: found.email });
      return true;
    }
    return false;
  }

  register(name: string, email: string, password: string): boolean {
    if (this._users().find((u) => u.email === email)) {
      return false;
    }
    const newUser: User = { id: this._nextId++, name, email };
    this._users.update((prev) => [...prev, { ...newUser, password }]);
    this._currentUser.set(newUser);
    return true;
  }

  logout(): void {
    this._currentUser.set(null);
  }
}
