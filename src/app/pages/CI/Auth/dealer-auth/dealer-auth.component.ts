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
  sent: boolean = false;

  adding: boolean = false;
  added: boolean = false;

  statusMessage: string = '';

  constructor(public apiCallservice: ApiCallsService) {}

  ngOnInit() {}

  sendAuthorization() {

    if (this.sending || this.adding || this.sent) return;

    this.sending = true;
    this.statusMessage = '';

    let tempObj = {
      dealerName: this.dealerName.trim(),
      placeName: this.placeName.trim(),
      contact: '91' + this.contact,
      method: 'authorize'
    };

    this.apiCallservice.handleData_New_python2(
      tempObj, 'authorize'
    ).subscribe((res: any) => {

        this.sending = false;

        if (res.success) {
          this.sent = true;
          this.statusMessage = 'Authorization request successful.';
        } else {
          this.statusMessage = 'Authorization unsuccessful.';
        }

    

    });
  }

  justAddtoDB() {

    if (this.adding || this.sending || this.added) return;

    this.adding = true;
    this.statusMessage = '';

    let tempObj = {
      dealerName: this.dealerName.trim(),
      placeName: this.placeName.trim(),
      contact: '91' + this.contact,
      method: 'authorize',
      tablename: 'dealer_auth'
    };

    this.apiCallservice.handleData_New_python(
      'commoninformation', 1, tempObj, true
    ).subscribe((res: any) => {


        console.log('Database response:', res);

        this.adding = false;

        if (res.Status === 'Updated') {
          this.added = true;
          this.statusMessage = 'Dealer added successfully.';
        } else {
          this.statusMessage = 'Unable to add dealer.';
        }

    });
  }

  resetStatus() {
    this.sent = false;
    this.added = false;
    this.statusMessage = '';
  }

}