import { Component , OnInit} from '@angular/core';

@Component({
  selector: 'app-demo-two',
  templateUrl: './demo-two.component.html',
  styleUrls: ['./demo-two.component.css']
})
export class DemoTwoComponent implements OnInit{

  isLoading = true;
  userName = 'Student';

  // Lifecycle hook that runs when the component loads.
  ngOnInit() {
    // After 3 seconds, isLoading becomes false, 
       // so Angular switches to the content template.
    setTimeout(() => this.isLoading = false, 3000);

    this.select('courses'); // Show Info card by default
  }


  //  --------------------Example - 2 ------------------------ 
  title = '';
  body = '';

  select(type: 'courses' | 'projects' | 'jobs') {
    switch (type) {
      case 'courses':
        this.title = 'HTML, C#.NET, Angular';
        this.body = '📚Welcome to the Courses!';
        break;
      case 'projects':
        this.title = '⚖️ Nayabharath ';
        this.body = '⚖️🏛️Welcome to Nayabharath Project!';
        break;
      case 'jobs':
        this.title = 'Careers Portal';
        this.body = '💼🏢 Welcome to Career Portal!';
        break;
    }
  }

 
}



  

