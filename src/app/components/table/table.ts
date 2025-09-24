import { Component, Input } from '@angular/core';
import { IStudent } from '../../types/student';


@Component({
  selector: 'app-table',
  imports: [],
  templateUrl: './table.html',
  styleUrl: './table.css'
})
export class Table {
  @Input() studentList: IStudent[];
}
