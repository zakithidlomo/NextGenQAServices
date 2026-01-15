import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { AuthService } from '../core/auth.service';
import { AssessmentService } from '../core/assessment.service';
import { ErrorHelper } from '../../helpers/error-helper';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.css']
})
export class StudentDashboardComponent implements OnInit {
  loading = false;
  result: any | null = null;
  studentId = '';
  error: string | null = null;

  constructor(
    public auth: AuthService,
    private assessments: AssessmentService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Handle /student and /student/:id (for parents viewing a learner)
    this.route.paramMap
      .pipe(
        switchMap(pm => {
          const idFromUrl = pm.get('id');
          const id = idFromUrl ?? this.auth.userId; // fallback to logged-in student
          this.studentId = id ?? '';

          if (!this.studentId) {
            return of(null);
          }

          this.loading = true;
          return this.assessments.getStudentResults(this.studentId);
        })
      )
      .subscribe({
        next: res => {
          // Filter for qualified programmes and take top 3
          if (res && res.recommendations) {
            res.recommendations = res.recommendations
              .filter((prog: any) => prog.qualificationStatus === 'Qualified')
              .slice(0, 3);
          }
          this.result = res;
          this.loading = false;
          this.error = null;
        },
        error: (err) => {
          this.result = null;
          this.loading = false;
          this.error = ErrorHelper.extract(err, 'Could not load student results.');
        }
      });
  }

  // Optional trackBy if you like
  trackByProgramme(_index: number, item: any) {
    return item.careerResultId ?? item.careerCode ?? _index;
  }
}
