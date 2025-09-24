import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { IStudent } from './types/student';
import { JsonPipe } from '@angular/common';
import { Table } from './components/table/table';


@Component({
  selector: 'app-root',
  imports: [FormsModule, JsonPipe, Table],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'form-app';
  listaStudenti: IStudent[]= [];

  formStudent: IStudent = {
    name:'',
    lastname:'',
    email:'',
    age: 0
  }

  saveStudent(){
    console.log(this.formStudent)

    const studentCopy = {...this.formStudent}

    const exist: IStudent | null = this.listaStudenti.find(s => s.email === studentCopy.email);
    if(!exist){
      this.listaStudenti.push(studentCopy)
    }
    
  }

  updateStudent(){
    this.formStudent = {
      name: 'Mario',
      lastname: 'Rossi',
      email:'rossi@gmail.com',
      age: 30
    }
  }

  // onInput(event: Event){
  //   this.title = (event.target as HTMLInputElement).value
  // }
}
