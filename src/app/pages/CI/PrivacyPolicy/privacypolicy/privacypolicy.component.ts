import { Component, OnInit,OnDestroy,Inject  } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-privacypolicy',
  templateUrl: './privacypolicy.component.html',
  styleUrls: ['./privacypolicy.component.css']
})
export class PrivacypolicyComponent implements OnInit {
 private previousFavicon = '';
    constructor(
       @Inject(DOCUMENT) private document: Document,
    private titleService: Title,
    private metaService: Meta
  ) {}

  ngOnInit(): void {

    this.titleService.setTitle(
      'Privacy Policy | Nitin Roadways'
    );

    const favicon = this.document.querySelector<HTMLLinkElement>(
      'link[rel="icon"]'
    );

     if (favicon) {
      this.previousFavicon = favicon.href;
      favicon.href = 'assets/images/policy.png';
    }

    this.metaService.updateTag({
      name: 'description',
      content: 'Privacy Policy of Nitin Roadways and Cargo Movers. Learn how we collect, use and protect your personal information.'
    });

  }

  ngOnDestroy(): void {

    const favicon = this.document.querySelector<HTMLLinkElement>(
      'link[rel="icon"]'
    );

    if (favicon && this.previousFavicon) {
      favicon.href = this.previousFavicon;
    }
  }

}


