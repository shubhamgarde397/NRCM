import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AppComponent } from './app.component';
import { routes } from './app.route';
import { RouterModule } from '@angular/router';
import { HttpModule } from '@angular/http';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './pages/login/login.component';
import { NavigationComponent } from './pages/navigation/navigation.component';
import { RegisterComponent } from './pages/register/register.component';
import { MatFormFieldModule } from '@angular/material';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { WelcomePageComponent } from './welcome-page/welcome-page.component';
import { Ng4LoadingSpinnerModule } from 'ng4-loading-spinner';
import { getFullApi } from './common/services/ApiCalls/getFullApi.service';
import { handleFunction } from './common/services/functions/handleFunctions';
import { DrawerComponent } from './drawer/drawer.component';
import { HandleDataService } from './common/services/Data/handle-data.service';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { MainPageComponent } from './pages/main-page/main-page.component';
import { ExcelService } from './common/services/sharedServices/excel.service';
import { HashLocationStrategy, Location, LocationStrategy } from '@angular/common';
import { QRCodeModule } from 'angularx-qrcode';
import {
  MatButtonModule,
  MatInputModule,
  MatRippleModule,
  MatTooltipModule,
  MatSelectModule, 
  MatIconModule,
  MatSidenavModule
} from '@angular/material';
import { PDFComponent } from './pages/pdf/pdf.component';
import { TurnBookLocationDispComponent } from './pages/TurnbookLocation/turn-book-location-disp/turn-book-location-disp.component';
import { HiddenTrucksComponent } from './pages/Hidden/Trucks/hidden-trucks/hidden-trucks.component';
import { WhatsappComponent } from './pages/Whatsapp/whatsapp/whatsapp.component';
import { LinkTruckComponent } from './pages/TPTLogin/link-truck/link-truck.component';
import { TPTNavigationComponent } from './pages/TPTLogin/tptnavigation/tptnavigation.component';
import { TPTWelcomeComponent } from './pages/TPTLogin/tptwelcome/tptwelcome.component';
import { PersonalDetailsComponent } from './pages/TPTLogin/personal-details/personal-details.component';
import { TruckLoadingComponent } from './pages/TPTLogin/truck-loading/truck-loading.component';
import { DuesPageComponent } from './pages/Dues/dues-page/dues-page.component';
import { DuesFromAdvanceDisplayComponent } from './pages/CI/DuesFromAdvance/dues-from-advance-display/dues-from-advance-display.component';
import { AddComponent } from './pages/EnvelopeEntries/add/add.component'
import { DailyAccountAdderComponent } from './pages/CI/DailyAccount/daily-account-adder/daily-account-adder.component';
import { DisplaySequenceComponent } from './pages/CI/Sequence/display-sequence/display-sequence.component';
import { TrackDisplayComponent } from './pages/Track/track-display/track-display.component';
import { RentdisplayComponent } from './pages/CI/Rent/rentdisplay/rentdisplay.component';
import { PODNOTRECComponent } from './pages/CI/PODNotR/podnotrec/podnotrec.component';
import { TpdfComponent } from './pages/pdf/TPDF/tpdf/tpdf.component';
import { DriverContactComponent } from './pages/CI/DriverContact/driver-contact/driver-contact.component';
import { PmtMsgComponent } from './pages/Track/pmt-msg/pmt-msg.component';
import { ProfileComponent } from './pages/CI/Profile/profile/profile.component';
import { QRLoginComponent } from './pages/QRLogin/qrlogin/qrlogin.component';
import { QRGeneratorComponent } from './pages/QRGenerator/qrgenerator/qrgenerator.component';
import { RegisterQRComponent } from './pages/registerQR/register-qr/register-qr.component';
import { CRVComponent } from './pages/CRV/crv/crv.component';
import { PrivacypolicyComponent } from './pages/CI/PrivacyPolicy/privacypolicy/privacypolicy.component';
import { DataDeleteComponent } from './pages/CI/DataDelete/data-delete/data-delete.component';
import { TermsConditionsComponent } from './pages/CI/TAC/terms-conditions/terms-conditions.component';
import { DealerAuthComponent } from './pages/CI/Auth/dealer-auth/dealer-auth.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    NavigationComponent,
    RegisterComponent,
    WelcomePageComponent,
    DrawerComponent,
    PageNotFoundComponent,
    MainPageComponent,
    PDFComponent,
    TurnBookLocationDispComponent,
    HiddenTrucksComponent,
    WhatsappComponent,
    LinkTruckComponent,
    TPTNavigationComponent,
    TPTWelcomeComponent,
    PersonalDetailsComponent,
    TruckLoadingComponent,
    DuesPageComponent,
    DuesFromAdvanceDisplayComponent,
    AddComponent,
    DailyAccountAdderComponent,
    DisplaySequenceComponent,
    TrackDisplayComponent,
    RentdisplayComponent,
    PODNOTRECComponent,
    TpdfComponent,
    DriverContactComponent,
    PmtMsgComponent,
    ProfileComponent,
    QRLoginComponent,
    QRGeneratorComponent,
    RegisterQRComponent,
    CRVComponent,
    PrivacypolicyComponent,
    TermsConditionsComponent,
    DataDeleteComponent,
    DealerAuthComponent
  ],
  imports: [
    QRCodeModule,
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    HttpModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatButtonModule,
    MatInputModule,
    MatRippleModule,
    MatTooltipModule,
    MatSelectModule,
    MatSidenavModule,
    MatIconModule,
    RouterModule.forRoot(routes),
    Ng4LoadingSpinnerModule.forRoot()

  ],
  providers: [getFullApi, handleFunction, HandleDataService, ExcelService, { provide: LocationStrategy, useClass: HashLocationStrategy }],
  bootstrap: [AppComponent]
})
export class AppModule { }
