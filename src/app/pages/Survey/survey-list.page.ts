import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { SurveyService } from '../services/survey.service';
import { Survey } from '../../models/survey.model';

@Component({
  selector: 'app-survey-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './survey-list.page.html',
  styleUrls: ['./survey-list.page.css']
})
export class SurveyListPage {

  private surveyService = inject(SurveyService);
  private router = inject(Router);

  surveys$: Observable<Survey[]> = this.surveyService.getSurveys();

  goToCreate() {
    this.router.navigate(['/survey/create']);
  }

  openSurvey(id: any) {
    this.router.navigate(['/survey', id]);
  }
}
