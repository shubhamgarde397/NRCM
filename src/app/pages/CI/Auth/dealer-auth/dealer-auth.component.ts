import { Component, OnInit } from '@angular/core';
import { ApiCallsService } from '../../../../common/services/ApiCalls/ApiCalls.service';
@Component({
  selector: 'app-dealer-auth',
  templateUrl: './dealer-auth.component.html',
  styleUrls: ['./dealer-auth.component.css'],
  providers: [ApiCallsService]
})
export class DealerAuthComponent implements OnInit {
dealerName: string = '';
placeName: string = '';
contact: string = '';
sending: boolean = false;
statusMessage: string = '';
  constructor(public apiCallservice: ApiCallsService) { }

  ngOnInit() {
  }

  sendAuthorization() {
    
    let tempObj = {
    dealerName: this.dealerName.trim(),
    placeName: this.placeName.trim(),
    contact: '91' + this.contact,
    method: 'authorize'
  };

    this.apiCallservice.handleData_New_python2
      ( tempObj)
      .subscribe((res:any) => {
        console.log('Authorization response:', res);
      });
}

}
