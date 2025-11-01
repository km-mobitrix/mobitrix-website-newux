import { LoaderService } from '../loader.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, Event, NavigationStart, Router } from '@angular/router';
@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.css']
})
export class LoaderComponent {
  loadingprogress: boolean = false
  progressValue: number = 0;
  stopProgress: boolean;
  progressColor: string;
  // progressTimer: NodeJS.Timeout;
  width: number = 10;
  constructor(
    private loaderService: LoaderService,
     private router: Router,
    //  private cdr: ChangeDetectorRef
     ) {
    this.loaderService.isLoading.subscribe((v) => {
      this.loadingprogress = v;
      // if(this.loadingprogress) {
      //   this.cdr.detectChanges();
      // }
    });

    router.events.subscribe((event: Event) => {
      this.navigationObserver(event);
    });
  }

  ngOnInit() {
  }
  private loading(): void {
    if (this.progressValue >= window.innerHeight || this.stopProgress) {
      // clearInterval(this.progressTimer);
      this.progressValue=0;
    } else {
      this.progressValue++;
    }
    document.getElementById("divbar")!.style.width = this.progressValue + "px"
  }

  private navigationObserver(event: Event): void {

    // if (event instanceof NavigationStart) {
    //   this.progressTimer = setInterval(() => {
    //     this.loading();
    //   }, 100);
    // }
    // if (event instanceof NavigationEnd) {
    //   this.progressValue = window.innerWidth;
    //   this.stopProgress = true;
    // }
  }
}
