import { Component, OnInit } from '@angular/core';
import { 
  faBell,
  faCog,
  faRightFromBracket,
  faXmark
} from '@fortawesome/free-solid-svg-icons';
import { KeycloakService } from 'keycloak-angular';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { SoeDTO } from 'src/app/core/dtos/soe.dto';
import { LocalServiceConst } from '../../const/local-service.const';
import { LocalStorageService } from 'src/app/core/services/local-storage.service';
import { Subject, takeUntil, tap } from 'rxjs';
import { NotificationService } from 'src/app/core/services/notification.service';
import { NotificationDTO } from 'src/app/core/dtos/notification.dto';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-headerbar',
  templateUrl: './headerbar.component.html',
  styleUrls: ['./headerbar.component.css']
})
export class HeaderbarComponent implements OnInit {
  faBell = faBell;
  faCog = faCog;
  faRightFromBracket = faRightFromBracket;
  faXmark = faXmark;

  private readonly unsubscribe$: Subject<void> = new Subject();

  isLoading: boolean = false;
  isLogoutActive: boolean = false;
  isNotificationActive: boolean = false;
  isUserDescriptionActive: boolean = false;
  isNotificationAllActive: boolean = false;
  userInfo: SoeDTO = <SoeDTO>{};
  isListUserRolesActive: boolean = false;
  listUserRoles: string[] = [];
  role: string = '';
  notificationData: Array<NotificationDTO> = [];
  notificationDataActive: Array<NotificationDTO> = [];
  notificationDataAll: Array<NotificationDTO> = [];
  notificationDataLength: number = 0;

  constructor(
    private readonly keycloakService: KeycloakService,
    private readonly localStorageService: LocalStorageService,
    private readonly notificationService: NotificationService,
  ) { }

  ngOnInit(): void {
    this.initData();
  }

  initData(): void {
    this.getUserInfoFromLocalStorage();
    this.getRoleFromLocalStorage();
    this.getRoleKeycloak();
    this.getNotificationData();
  }

  getUserInfoFromLocalStorage(): void {
    const userInfoResult: any = { ...this.localStorageService.getData(LocalServiceConst.USER_INFO) };
    this.userInfo = JSON.parse(userInfoResult?.result);
  }
  
  getRoleFromLocalStorage(): void {
    const roleResult: any = { ...this.localStorageService.getData(LocalServiceConst.ROLE) };
    this.role = roleResult?.result.toUpperCase();
  }

  getRoleKeycloak(): void {
    const keycloackRoles = this.keycloakService.getUserRoles();
    const activeRole = ['leader', 'administrator', 'member', 'auditee', 'supervisor', 'dt'];
    // FILTERING ROLE
    this.listUserRoles = keycloackRoles.filter(v => activeRole.includes(v)).map(v => v.toUpperCase())
  }

  getNotificationData(): void {
    this.notificationService
      .getNotificationData(this.userInfo.personalNumber)
      .pipe(
        tap({
          next: (val) => {
            this.notificationDataActive = val.data.filter((item: NotificationDTO) => item.content.isViewed === false);
            this.notificationDataAll = val.data;

            this.notificationData = this.notificationDataActive;

            this.notificationDataLength = this.notificationData.filter((item: NotificationDTO) => item.content.isViewed === false).length;
          },
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  clearStorage(): void {
    localStorage.clear();
  }

  toggleLogout(): void {
    this.isLogoutActive = !this.isLogoutActive;
    this.isNotificationActive = false;
    this.isUserDescriptionActive = false;
  }

  toggleListUserRoles(): void {
    this.isListUserRolesActive = !this.isListUserRolesActive;
    this.isLogoutActive = false;
  }

  onRoleSelected(role: string): void {
    this.role = role;
    this.isListUserRolesActive = false;
    this.localStorageService.saveData(LocalServiceConst.ROLE, role);
    location.reload();
    location.replace('/dashboard');
  }

  logout(): void {
    this.isLogoutActive = false;
    this.doLogout();
  }

  @Confirmable({
    title: 'Logout Confirmation',
    html: 'Are you sure you want to logout?',
    icon: 'question',
  })
  doLogout(): void {
    this.clearStorage();
    this.keycloakService.logout().then(() => this.keycloakService.clearToken());
  }

  toggleNotification(): void {
    this.isNotificationActive = !this.isNotificationActive;
    this.isUserDescriptionActive = false;
    this.isLogoutActive = false;

    if (!this.isNotificationActive) {
      this.notificationData = this.notificationDataActive;
      this.isNotificationAllActive = false;
    } else {
      if (this.notificationDataAll.length === this.notificationDataActive.length) this.isNotificationAllActive = true;
    }
  }

  toggleUserDescription(): void {
    this.isUserDescriptionActive = !this.isUserDescriptionActive;
    this.isNotificationActive = false;
    this.isLogoutActive = false;
  }

  showNotificationAll(): void {
    this.isNotificationAllActive = true;
    this.notificationData = this.notificationDataAll;
  }

  onClickNotificatioItem(): void {
    this.isLoading = true;
  }

  onCheckCurrentRoute(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
    }, 250)
    this.toggleNotification();
  }

  onCheckEmptyData(): void {
    this.isLoading = false;
  }
}
