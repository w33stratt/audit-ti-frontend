import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { 
  faHouse, 
  faGear,
  faCalendar,
  faFile,
  faBriefcase,
  faMagnifyingGlass,
  faClipboard,
  faClipboardUser,
  faClipboardCheck,
  faUserFriends,
  faTicket,
  faImages,
  faClone,
  faUserCheck,
  faBarsStaggered,
  faLayerGroup,
  faRightFromBracket,
  faBookOpen,
  faCircleInfo
} from '@fortawesome/free-solid-svg-icons';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { LocalServiceConst } from '../../const/local-service.const';
import { Store } from '@ngrx/store';
import { AppStateDTO } from 'src/app/core/dtos/app-state.dto';
import { Subject, takeUntil, tap } from 'rxjs';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { KeycloakService } from 'keycloak-angular';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit, OnDestroy {

  @Input() isExtendSideBarActive: boolean = true;

  @Output() toggleExtendSideBar: EventEmitter<void> = new EventEmitter();

  faHouse = faHouse;
  faGear = faGear;
  faCalendar = faCalendar;
  faFile = faFile;
  faBriefcase = faBriefcase;
  faMagnifyingGlass = faMagnifyingGlass;
  faClipboard = faClipboard;
  faClipboardUser = faClipboardUser;
  faClipboardCheck = faClipboardCheck;
  faUserFriends = faUserFriends;
  faTicket = faTicket;
  faImages = faImages;
  faClone = faClone;
  faUserCheck = faUserCheck;
  faBarsStaggered = faBarsStaggered;
  faLayerGroup = faLayerGroup;
  faRightFromBracket = faRightFromBracket;
  faBookOpen = faBookOpen;
  faCircleInfo = faCircleInfo;

  private readonly unsubscribe$: Subject<void> = new Subject();

  role: string = '';
  isMenuActive: boolean = true;

  constructor(
    private readonly store: Store<AppStateDTO>,
    private readonly localStorageService: LocalStorageService,
    private readonly keycloakService: KeycloakService,
  ) { }

  ngOnInit(): void {
    this.getRoleFromLocalStorage();

    this.store
      .select('user')
      .pipe(
        tap((val: { role: string }) => {
          if (!this.role) {
            this.role = val.role.toUpperCase();
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  getRoleFromLocalStorage(): void {
    const roleResult: any = { ...this.localStorageService.getData(LocalServiceConst.ROLE) };
    this.role = roleResult?.result.toUpperCase();
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  toggleSidebar(): void {
    this.toggleExtendSideBar.emit();
    if (this.isMenuActive) {
      this.isMenuActive = false;
    } else {
      setTimeout(() => {
        this.isMenuActive = true;
      }, 100)
    }
  }

  clearStorage(): void {
    localStorage.clear();
  }

  @Confirmable({
    title: 'Logout Confirmation',
    html: 'Are you sure you want to logout?',
    icon: 'question',
  })
  logout(): void {
    this.clearStorage();
    this.keycloakService.logout().then(() => this.keycloakService.clearToken());
  }
}
