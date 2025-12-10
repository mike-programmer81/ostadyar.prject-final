import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SurveyService } from '../services/survey.service';
import { Survey } from '../../models/survey.model';

@Component({
  selector: 'app-create-survey',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './survey-create.page.html',
  styleUrls: ['./survey-create.page.css']
})
export class SurveyCreatePage {


  title = '';
  description = '';
 options: string[] = [''];
private router = inject(Router);
 private surveyService = inject(SurveyService);
trackByIndex(index: number): number {
  return index;
}

addOption() {
  this.options = [...this.options, ''];
}

removeOption(i: number) {
  this.options = this.options.filter((_, index) => index !== i);

  if (this.options.length === 0) {
    this.options = [''];
  }
}


  onSubmit() {
    const cleanOptions = this.options
      .map(o => o.trim())
      .filter(o => o.length > 0);

    if (!this.title.trim() || cleanOptions.length === 0) {
      alert('عنوان و حداقل یک گزینه لازم است');
      return;
    }

    const newSurvey: Omit<Survey, 'id'> = {
      title: this.title.trim(),
      description: this.description.trim(),
      options: cleanOptions,
      votes: Array(cleanOptions.length).fill(0)
    };

    this.surveyService.createSurvey(newSurvey);
    alert('نظرسنجی با موفقیت ایجاد شد');
    this.router.navigate(['/survey']);
  }
}
