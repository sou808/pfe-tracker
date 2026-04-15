import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService, User } from '../../core/services/user.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.scss']
})
export class AdminComponent implements OnInit {

  activeMenu = 'users';
  users: User[] = [];
  loading = false;
  error = '';
  success = '';

  showAddModal    = false;
  showEditModal   = false;
  showDeleteModal = false;
  selectedUser: User | null = null;

  addForm!: FormGroup;
  editForm!: FormGroup;

  sectors = [
    'Aéronautique',
    'Transport & Logistique',
    'Industrie Manufacturing'
  ];

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit() {
    this.initForms();
    this.loadUsers();
  }

  initForms() {
    this.addForm = this.fb.group({
      name:        ['', [Validators.required, Validators.minLength(2)]],
      email:       ['', [Validators.required, Validators.email]],
      password:    ['', [Validators.required, Validators.minLength(6)]],
      companyName: ['', [Validators.required, Validators.minLength(2)]],
      sector:      ['', Validators.required]
    });
    this.editForm = this.fb.group({
      name:         ['', Validators.required],
      emailContact: ['', [Validators.required, Validators.email]],
      password:     ['']
    });
  }

 loadUsers() {
  this.loading = true;
  this.error = '';

  console.log('Token actuel:', localStorage.getItem('auth_token'));

  this.userService.getAll().subscribe({
    next: (data) => {
      console.log('Utilisateurs reçus:', data);
      console.log('Nombre:', data.length);
      this.users = [...data]; // forcer la détection de changement
      this.loading = false;
    },
    error: (err) => {
      console.error('Status:', err.status);
      console.error('Message:', err.message);
      console.error('Body:', err.error);
      this.error = `Erreur ${err.status}: impossible de charger les utilisateurs.`;
      this.loading = false;
    }
  });
}

  get adminCount()   { return this.users.filter(u => u.role === 'ADMIN').length; }
  get userCount()    { return this.users.filter(u => u.role === 'USER').length; }
get companyCount() { return new Set(this.users.map(u => u.companyName).filter(Boolean)).size; }

  getInitials(name: string): string {
    return (name || 'U').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }
  getAvatarColor(role: string) { return role === 'ADMIN' ? '#e0f2e8' : '#e6f1fb'; }
  getTextColor(role: string)   { return role === 'ADMIN' ? '#085041' : '#0c447c'; }

  openAdd() {
    this.addForm.reset({ name:'', email:'', password:'', companyName:'', sector:'' });
    this.showAddModal = true;
    this.error = '';
    this.success = '';
  }

  submitAdd() {
    if (this.addForm.invalid) {
      this.addForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.error = '';
    this.userService.create({
      name:        this.addForm.value.name,
      email:       this.addForm.value.email,
      password:    this.addForm.value.password,
      companyName: this.addForm.value.companyName,
  
    }).subscribe({
      next: () => {
        this.showAddModal = false;
        this.loading = false;
        this.success = 'Utilisateur créé avec succès.';
        this.loadUsers();
      },
      error: (err) => {
        console.error('Erreur création:', err);
        this.error = err.error?.error || err.error?.message || 'Erreur lors de la création.';
        this.loading = false;
      }
    });
  }

  openEdit(user: User) {
    this.selectedUser = user;
    this.editForm.patchValue({
      name: user.name,
      emailContact: user.emailContact,
      password: ''
    });
    this.showEditModal = true;
    this.error = '';
    this.success = '';
  }

  submitEdit() {
    if (!this.selectedUser || this.editForm.invalid) return;
    this.loading = true;
    const payload: any = {
      name: this.editForm.value.name,
      emailContact: this.editForm.value.emailContact
    };
    if (this.editForm.value.password?.trim()) {
      payload.password = this.editForm.value.password;
    }
    this.userService.update(this.selectedUser.id, payload).subscribe({
      next: () => {
        this.showEditModal = false;
        this.loading = false;
        this.success = 'Utilisateur modifié avec succès.';
        this.loadUsers();
      },
      error: (err) => {
        this.error = 'Erreur lors de la modification.';
        this.loading = false;
      }
    });
  }

  openDelete(user: User) {
    this.selectedUser = user;
    this.showDeleteModal = true;
    this.error = '';
  }

  confirmDelete() {
    if (!this.selectedUser) return;
    this.loading = true;
    this.userService.delete(this.selectedUser.id).subscribe({
      next: () => {
        this.showDeleteModal = false;
        this.loading = false;
        this.success = 'Utilisateur supprimé.';
        this.loadUsers();
      },
      error: () => {
        this.error = 'Erreur lors de la suppression.';
        this.loading = false;
      }
    });
  }

  setMenu(m: string) { this.activeMenu = m; this.error = ''; this.success = ''; }
  logout() { this.authService.logout(); }
}