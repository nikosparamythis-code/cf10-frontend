import { Component } from '@angular/core';
import { Step3PersonTableInput } from '../step3-person-table-input/step3-person-table-input';
import { Person } from '../../shared/interfaces/person';

@Component({
  imports: [Step3PersonTableInput],
  selector: 'app-step3-person-table-input-show',
  styleUrl: './step3-person-table-input-show.css',
  templateUrl: './step3-person-table-input-show.html',
})
export class Step3PersonTableInputShow {
  person: Person | undefined = {
    firstname: 'John',
    lastname: 'Doe',
    email: 'example@email.com',
  };

  diplayPerson: boolean = false;

  togglePersonDisplay() {
    this.diplayPerson = !this.diplayPerson;
  }
}
