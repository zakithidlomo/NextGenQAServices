import { Component, OnInit } from '@angular/core';
import { CareersService } from '../core/careers.service';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  careers: any[] = [];
  loading = false;

  benefitA = {
    title: 'Find out your best Career fit within minutes!',
    text: 'Our test offers in-depth and personalised insights, enabling you to strategise your life and career more effectively.'
  };
  benefitB = {
    title: 'Uncover your exact Career archetype by completing our test.',
    text: '92% of participants have successfully implemented changes to better their personal and work environments following our recommendations.'
  };

  steps = [
    { title: 'Prepare yourself', text: 'Be in a relaxed setting. Have your latest marks handy.' },
    { title: 'Complete the test', text: 'Answer quick questions and add your subjects and results.' },
    { title: 'Receive your insights', text: 'Get an instant report with programmes you can pursue.' }
  ];

  constructor(public auth: AuthService, private careersService: CareersService) {}

  ngOnInit(): void {
    this.loading = true;
    this.careersService.getCareers().subscribe({
      next: data => { this.careers = data ?? []; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
