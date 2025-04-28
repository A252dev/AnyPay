import { Component } from '@angular/core';

@Component({
  selector: 'payout-component',
  imports: [],
  templateUrl: './payout.component.html',
  styleUrls: ['../../../../../../public/styles/forms/log_reg.css', './payout.component.css']
})
export class PayoutComponent {

  payerSenderClass: string = "payer";
  payerRecipientClass: string = "payer payer-selected";

  selectRecipient(): void {
    this.payerRecipientClass = "payer payer-selected";
    this.payerSenderClass = "payer";
  }

  selectSender(): void {
    this.payerSenderClass = "payer payer-selected";
    this.payerRecipientClass = "payer";
  }

}
