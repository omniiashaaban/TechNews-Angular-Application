import { Component, Output,EventEmitter } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-form',
  imports: [FormsModule ,ReactiveFormsModule],
  standalone:true,
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  myForm = new FormGroup({
    title: new FormControl(null, [Validators.required, Validators.minLength(5)]),
    desc: new FormControl(null, [Validators.required, Validators.minLength(20), Validators.maxLength(500)])  })

  date:string="";
  img:string="";


@Output() event = new EventEmitter;

  submit() {
    this.date= new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  if(this.myForm.valid){
this.event.emit({ title: this.myForm.get("title")?.value, desc: this.myForm.get("desc")?.value, img: this.img, date:this.date});  
  this.myForm.reset();
  }
  }
  get formTitleInvalid(){
  return this.myForm.get("title")?.errors;
}
get formDescInvalid(){
  return this.myForm.get("desc")?.errors;
}

onImageChange(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const fileName = file.name; 

    this.img = `/Images/${fileName}`; 
      }
}
