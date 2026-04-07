import { Component } from '@angular/core';
import { Appointment } from '../models/appointment';
import { TitleStrategy } from '@angular/router';
import { OnInit } from '@angular/core';
@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})

export class AppointmentListComponent implements OnInit {



  newAppointmentmentTitle:string="";
  newAppointmentDate:Date = new Date();
  appointments :Appointment[] =[]
  ngOnInit(): void {
   console.log("loaded")
   let saveAppointments=localStorage.getItem("appointments")

   this.appointments=saveAppointments?JSON.parse(saveAppointments):[]
  }
  addAppointment(){
    if(this.newAppointmentmentTitle.trim().length&&this.newAppointmentDate){
      let newAppoint:Appointment={
        id:Date.now(),
        title:this.newAppointmentmentTitle,
        date:this.newAppointmentDate
      }
      this.appointments.push(newAppoint)

      this.newAppointmentmentTitle="";
      this.newAppointmentDate=new Date();
     //  alert(this.appointments.length)
      localStorage.setItem("appointments",JSON.stringify(this.appointments))

    }
  }
  deleteAppointment (index:number){
    this.appointments.splice(index,1)
localStorage.setItem("appointments",JSON.stringify(this.appointments))
  }


}
