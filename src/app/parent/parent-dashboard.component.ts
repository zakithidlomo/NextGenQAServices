import { Component, OnInit } from '@angular/core';
import { ParentService } from '../core/parent.service';

type Student = { id: string; fullName: string; email: string; };

@Component({
  selector: 'app-parent-dashboard',
  templateUrl: './parent-dashboard.component.html',
  styleUrls: ['./parent-dashboard.component.css']
})
export class ParentDashboardComponent implements OnInit {
  students: Student[] = [];
  emailToLink = '';
  loading = false;
  linking = false;
  message: { type: 'success' | 'error'; text: string } | null = null;

  constructor(private parents: ParentService) {}

  ngOnInit(): void { this.load(); }

  load() {
    this.loading = true;
    this.parents.getStudents().subscribe({
      next: s => { this.students = s ?? []; this.loading = false; },
      error: (err) => { 
        this.loading = false;
        this.message = { type: 'error', text: err?.error?.message || err?.message || 'Could not load students.' };
      }
    });
  }

  link() {
    if (!this.emailToLink || this.linking) return;
    this.linking = true; this.message = null;

    this.parents.linkStudent(this.emailToLink.trim()).subscribe({
      next: () => {
        this.message = { type: 'success', text: 'Student linked successfully.' };
        this.emailToLink = '';
        this.linking = false;
        this.load();
      },
      error: (err) => {
        this.message = { type: 'error', text: err?.error?.message || err?.message || 'Could not link student.' };
        this.linking = false;
      }
    });
  }
}
