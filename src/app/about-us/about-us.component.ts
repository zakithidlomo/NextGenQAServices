import { Component } from '@angular/core';
import { AuthService } from '../core/auth.service';

interface Pillar {
  title: string;
  text: string;
}

interface JourneyStep {
  label: string;
  title: string;
  text: string;
}


interface Stat {
  label: string;
  value: string;
}

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.css']
})
export class AboutUsComponent {

     constructor(public auth: AuthService) {}

  pillars: Pillar[] = [
    {
      title: 'Grounded in your marks',
      text: 'We start with your actual subject results and use them to filter out programmes that are not realistically accessible.'
    },
    {
      title: 'South African focused',
      text: 'MentorMindAI looks at South African subjects and institutions, helping you think in terms of real local options and entry requirements.'
    },
    {
      title: 'Built for learners & parents',
      text: 'Learners get clarity on their strengths and options, while parents get a shared dashboard to guide supportive conversations.'
    }
  ];

  stats: Stat[] = [
    { label: 'Time to complete', value: '~10 minutes' },
    { label: 'Subjects considered', value: '7 core subjects' },
    { label: 'Focus areas', value: 'Marks + interests' }
  ];

  journey: JourneyStep[] = [
    {
      label: 'Step 1',
      title: 'Capture your marks',
      text: 'You add your latest subject results so we understand your academic foundation.'
    },
    {
      label: 'Step 2',
      title: 'Complete the quick assessment',
      text: 'You answer short questions about problem solving, people-facing work and technical comfort.'
    },
    {
      label: 'Step 3',
      title: 'Review your recommendations',
      text: 'We highlight programmes and fields that align with your marks and preferences.'
    },
    {
      label: 'Step 4',
      title: 'Plan next steps',
      text: 'Use the dashboard with your parent or mentor to shortlist applications, subjects and universities.'
    }
  ];
}
