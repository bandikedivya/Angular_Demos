import { Component } from '@angular/core';

@Component({
  selector: 'app-demo-one',
  templateUrl: './demo-one.component.html',
  styleUrls: ['./demo-one.component.css']
})
export class DemoOneComponent {

// Variable will be declared here.


  DateofReg = "21-05-2025"

  inputtype = "text";

  inputType = 'email';
  inputValue = 'customer@example.com'; 

  
  type2 = "checkbox";
  IsChecked = true;
  Isdisabled = true;

  type3 = "radio";

 
  PortalUrl = "https://misardacademy.com/courses/courses-main/javascript-training";


   dynamicId = 'unique-id-123';

   imagepath = "assets/angularimg.png";


   altmgs = "AngularLogo";

   videoUrl = 'assets/video.mp4'; 

  

}
