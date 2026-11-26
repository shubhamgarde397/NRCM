import {
  Component,
  OnInit,
  OnDestroy,
  Inject
} from '@angular/core';

import { DOCUMENT } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';
@Component({
  selector: 'app-data-delete',
  templateUrl: './data-delete.component.html',
  styleUrls: ['./data-delete.component.css']
})
export class DataDeleteComponent implements OnInit,OnDestroy {

  private previousFavicon = '';
  private previousFaviconType = '';
  constructor(
    @Inject(DOCUMENT) private document: Document,
    private titleService: Title,
    private metaService: Meta
  ) {}

 
  ngOnInit(): void {

    this.titleService.setTitle(
      'User Data Deletion | Nitin Roadways'
    );

    this.metaService.updateTag({
      name: 'description',
      content: 'Request deletion of personal information collected by Nitin Roadways and Cargo Movers through our website and WhatsApp Business services.'
    });

    const favicon =
      this.document.querySelector<HTMLLinkElement>(
        'link[rel="icon"]'
      );

    if (favicon) {

      this.previousFavicon = favicon.href;
      this.previousFaviconType = favicon.type;

      favicon.type = 'image/svg+xml';
      favicon.href = 'assets/images/data-deletion.svg';

    }
  }

  ngOnDestroy(): void {

    const favicon =
      this.document.querySelector<HTMLLinkElement>(
        'link[rel="icon"]'
      );

    if (favicon && this.previousFavicon) {

      favicon.href = this.previousFavicon;
      favicon.type = this.previousFaviconType;

    }
  }
}
