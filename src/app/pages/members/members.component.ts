import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { Member } from '../../core/models';
import { getErrorMessage } from '../../core/error.util';

@Component({
  selector: 'app-members',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './members.component.html',
  styleUrl: './members.component.css',
})
export class MembersComponent implements OnInit {
  private readonly apiService = inject(ApiService);

  members: Member[] = [];
  loading = false;
  saving = false;
  error = '';
  success = '';

  form = this.getEmptyForm();

  ngOnInit() {
    this.loadMembers();
  }

  loadMembers() {
    this.loading = true;
    this.error = '';

    this.apiService.getMembers().subscribe({
      next: (members) => {
        this.members = members;
        this.loading = false;
      },
      error: (error) => {
        this.error = getErrorMessage(error);
        this.loading = false;
      },
    });
  }

  createMember() {
    this.saving = true;
    this.error = '';
    this.success = '';

    this.apiService.createMember(this.form).subscribe({
      next: () => {
        this.success = 'Socio registrado correctamente.';
        this.form = this.getEmptyForm();
        this.saving = false;
        this.loadMembers();
      },
      error: (error) => {
        this.error = getErrorMessage(error);
        this.saving = false;
      },
    });
  }

  statusClass(status: string) {
    if (status === 'activo') return 'success';
    if (status === 'vencido' || status === 'suspendido' || status === 'inactivo') return 'danger';
    return 'warning';
  }

  private getEmptyForm() {
    const today = new Date().toISOString().slice(0, 10);
    const end = new Date();
    end.setMonth(end.getMonth() + 1);

    return {
      fullName: '',
      phone: '',
      email: '',
      membershipStart: today,
      membershipEnd: end.toISOString().slice(0, 10),
    };
  }
}
