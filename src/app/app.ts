import { Component, OnInit } from '@angular/core';
import { Model } from 'survey-core';
import "survey-core/survey-core.min.css";
import { SurveyModule } from "survey-angular-ui";
import { FunctionFactory } from 'survey-core';

@Component({
  selector: 'app-root',
  imports: [
    SurveyModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  surveyJson = {
    elements: [
      {
        "type": "text",
        "name": "dob",
        "title": "Date of birth",
        "inputType": "date",
        "minValueExpression": "OneHundredYearsBack()",
        "validators": [
          {
            "type": "expression",
            "text": "Date should be greather than 1 january 1900",
            "expression": "{dob} > OneHundredYearsBack()"
          }
        ],
      },
      {
        "type": "text",
        "name": "dischargeDate",
        "title": "Discharge Date",
        "inputType": "date"
      },
      {
        "type": "text",
        "name": "indexDate",
        "title": "Index Date",
        "defaultValueExpression": "new Date(1900, 0, 1)",
        "inputType": "date",
        "defaultValue": "2025-01-15"
      }
    ]
  };

  surveyModel!: Model;

  ngOnInit(): void {
    this.surveyModel = new Model(this.surveyJson);
    this.surveyModel.onComplete.add(this.surveyComplete);
    FunctionFactory.Instance.register('OneHundredYearsBack', OneHundredYearsBack);
  }

  surveyComplete(survey: any): void {
    console.log(survey.data);
  }
}

function OneHundredYearsBack() {
  const date = new Date();
  const newDate = new Date(date.setFullYear(date.getFullYear() - 100));
  return (
    newDate.getUTCFullYear() +
    '-' +
    ('0' + (newDate.getUTCMonth() + 1)).slice(-2) +
    '-' +
    ('0' + newDate.getUTCDate()).slice(-2)
  );
}