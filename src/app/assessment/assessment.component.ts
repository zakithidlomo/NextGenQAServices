import { Component, OnInit } from "@angular/core";
import { AssessmentService } from "../core/assessment.service";
import { ErrorHelper } from "../../helpers/error-helper";

type SubjectRow = {
  name: string; // selected from dropdown (or 'Other')
  customName?: string; // used only when name === 'Other'
  mark: number | null; // 0–100
};

@Component({
  selector: "app-assessment",
  templateUrl: "./assessment.component.html",
  styleUrls: ["./assessment.component.css"],
})
export class AssessmentComponent implements OnInit {
  step = 1;
  assessmentId: string | null = null;
  successMessage: string | null = null;

  // ----- Section B -----
  interest = 5;
  mathsComfort = 5;
  peopleFocus = 5;

  // ----- Section C -----
  technicalAffinity = 5;
  communicationComfort = 5;

  // ----- Section A (7)
  subjects: SubjectRow[] = Array.from({ length: 7 }, () => ({
    name: "",
    customName: "",
    mark: null,
  }));

  // SA subject dropdown (HL = Home Language, FAL = First Additional Language)
  SUBJECT_OPTIONS: string[] = [
    // Languages (SA context)
    "English Home Language",
    "English First Additional Language",
    "Afrikaans Home Language",
    "Afrikaans First Additional Language",
    "isiZulu Home Language",
    "isiZulu First Additional Language",
    "isiXhosa Home Language",
    "isiXhosa First Additional Language",
    "Sesotho Home Language",
    "Sesotho First Additional Language",
    "Setswana Home Language",
    "Setswana First Additional Language",
    "Sepedi Home Language",
    "Sepedi First Additional Language",
    "Xitsonga Home Language",
    "Xitsonga First Additional Language",
    "Tshivenda Home Language",
    "Tshivenda First Additional Language",
    "isiNdebele Home Language",
    "isiNdebele First Additional Language",
    "SiSwati Home Language",
    "SiSwati First Additional Language",

    // Core & common
    "Mathematics",
    "Mathematical Literacy",
    "Life Orientation",

    // Sciences / Commerce / Tech / Humanities
    "Physical Sciences",
    "Life Sciences",
    "Geography",
    "History",
    "Accounting",
    "Business Studies",
    "Economics",
    "Information Technology",
    "Computer Applications Technology",

    // Others frequently taken
    "Engineering Graphics & Design",
    "Tourism",
    "Consumer Studies",
    "Visual Arts",
    "Dramatic Arts",
    "Design",
    "Agricultural Sciences",

    // Free text
    "Other",
  ];

  submitting = false;
  submitted = false;
  error: string | null = null;

  constructor(private assessments: AssessmentService) {}

  ngOnInit(): void {
    this.assessments.start().subscribe({
      next: (id) => {
        this.assessmentId = id as any;
      },
      error: (err) => {
        this.error = ErrorHelper.extract(err, "Could not start assessment.");
      },
    });
  }

  // ---------- Validation helpers ----------
  private rowName(i: number): string {
    const row = this.subjects[i];
    return row.name === "Other" ? row.customName ?? "" : row.name;
  }

  private rowMark(i: number): number | null {
    const m = this.subjects[i].mark;
    return m === null || m === undefined ? null : Number(m);
  }

  rowError(i: number): string | null {
    const name = this.rowName(i)?.trim();
    const mark = this.rowMark(i);

    if (!name) return `Subject ${i + 1} is required.`;
    if (mark === null || Number.isNaN(mark))
      return `Enter a mark for Subject ${i + 1}.`;
    if (mark < 0 || mark > 100)
      return `Subject ${i + 1} must be between 0 and 100.`;
    return null;
  }

  subjectsValid(): boolean {
    if (this.subjects.length !== 7) return false;
    return this.subjects.every((_, i) => this.rowError(i) === null);
  }

  // ---------- Wizard nav ----------
  next(): void {
    this.error = null;
    if (this.step === 1 && !this.subjectsValid()) {
      this.error =
        "Please complete all 7 subjects and ensure marks are between 0 and 100%.";
      return;
    }
    if (this.step < 3) this.step++;
  }

  back(): void {
    this.error = null;
    if (this.step > 1) this.step--;
  }

  // ---------- Submit ----------
  submit(): void {
    //if (!this.assessmentId) return;
    this.error = null;
    this.submitting = true;

    const subjectsPayload = this.subjects.map((s) => ({
      name: (s.name === "Other" ? s.customName ?? "" : s.name).trim(),
      mark: Number(s.mark),
    }));

    this.assessments
      .submit({
        assessmentId: this.assessmentId,
        answers: {
          interestScore: this.interest,
          logicScore: this.mathsComfort,
          peopleScore: this.peopleFocus,
          technicalAffinity: this.technicalAffinity,
          communicationComfort: this.communicationComfort,
          subjects: subjectsPayload,
        },
      })
      .subscribe({
        next: () => {
          this.submitting = false;
          this.submitted = true;
          this.successMessage = "Assessment submitted. Go to your student dashboard to view results.";
        },
        error: (err) => {
          this.submitting = false;
          this.error = ErrorHelper.extract(err, "Could not submit assessment.");
        },
      });
  }
}
