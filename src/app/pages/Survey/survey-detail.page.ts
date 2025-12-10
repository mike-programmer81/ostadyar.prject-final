import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SurveyService } from '../services/survey.service';
import { Survey } from '../../models/survey.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-survey-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './survey-detail.page.html',
  styleUrls: ['./survey-detail.page.css']
})
export class SurveyDetailPage implements OnInit {

  survey?: Survey;
  showResults = true;

  private route = inject(ActivatedRoute);
  private surveyService = inject(SurveyService);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.surveyService.getSurveyById(id).subscribe(s => this.survey = s);
    }
  }

  vote(i: number) {
    if (!this.survey) return;

    const key = `vote_${this.survey.id}`;
    const old = localStorage.getItem(key);

    if (old) this.survey.votes[+old]--;

    this.survey.votes[i]++;
    localStorage.setItem(key, i.toString());
  }

  get totalVotes() {
    return this.survey ? this.survey.votes.reduce((a, b) => a + b, 0) : 0;
  }

  getVotePercent(i: number) {
    if (!this.survey || this.totalVotes === 0) return 0;
    return (this.survey.votes[i] / this.totalVotes) * 100;
  }
}
