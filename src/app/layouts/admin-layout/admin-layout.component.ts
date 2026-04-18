import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    .layout { min-height: 100vh; background: rgba(247, 205, 180, 0.46); display: flex; }

    /* ── SIDEBAR ── */
    aside {
      position: fixed; top: 0; left: 0; bottom: 0;
      width: 200px; background: #1a1a1a;
      display: flex; flex-direction: column; z-index: 50;
    }

    .sidebar-brand {
      padding: 1.4rem 1.25rem 1.1rem;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .brand-logo {
      font-family: 'Syne', sans-serif; font-weight: 800;
      font-size: 1.1rem; color: #fff; letter-spacing: -0.03em;
    }
    .brand-logo span { color: #e85d2f; }
    .brand-sub {
      font-size: 0.65rem; color: rgba(255, 255, 255, 0.04);
      font-weight: 500; margin-top: 0.15rem;
      text-transform: uppercase; letter-spacing: 0.1em;
    }

    .sidebar-nav {
      flex: 1; padding: 1rem 0.75rem;
      display: flex; flex-direction: column; gap: 0.2rem;
    }

    .nav-item {
      display: flex; align-items: center; gap: 0.65rem;
      padding: 0.65rem 0.85rem; border-radius: 8px;
      font-size: 0.85rem; font-weight: 400;
      color: rgba(255,255,255,0.4);
      text-decoration: none;
      transition: background 0.15s, color 0.15s;
    }
    .nav-item svg { width: 16px; height: 16px; flex-shrink: 0; opacity: 0.6; }
    .nav-item:hover { background: rgba(255, 255, 255, 0.99); color: rgba(255,255,255,0.75); }
    .nav-item:hover svg { opacity: 0.9; }
    .nav-item.active {
      background: #e85d2f; color: #fff; font-weight: 600;
    }
    .nav-item.active svg { opacity: 1; }

    .sidebar-foot {
      padding: 0.85rem 0.75rem;
      border-top: 1px solid rgba(255,255,255,0.06);
    }
    .user-row {
      display: flex; align-items: center; gap: 0.6rem;
      padding: 0.5rem 0.85rem; margin-bottom: 0.25rem;
    }
    .avatar-xs {
      width: 28px; height: 28px; border-radius: 50%; flex-shrink: 0;
      background: #e85d2f; display: flex; align-items: center; justify-content: center;
      font-family: 'Syne', sans-serif; font-size: 0.7rem; font-weight: 800; color: #fff;
    }
    .u-name { font-size: 0.8rem; font-weight: 500; color: rgb(255, 255, 255); }
    .u-role { font-size: 0.65rem; color: rgb(255, 255, 255); font-weight: 300; }

    .btn-logout {
      display: flex; align-items: center; gap: 0.65rem;
      width: 100%; padding: 0.6rem 0.85rem; border-radius: 8px;
      background: transparent; border: none; cursor: pointer;
      font-size: 0.82rem; color: rgb(207, 35, 35);
      font-family: 'DM Sans', sans-serif;
      transition: background 0.15s, color 0.15s;
    }
    .btn-logout svg { width: 15px; height: 15px; opacity: 0.5; flex-shrink: 0; }
    .btn-logout:hover { background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.65); }

    /* ── MAIN ── */
    .main-wrap { margin-left: 200px; flex: 1; display: flex; flex-direction: column; min-height: 100vh; }

    main { padding: 2rem; flex: 1; }
  `],
  template: `
    <div class="layout">

      <!-- SIDEBAR -->
      <aside>
        <div class="sidebar-brand">
          <div class="brand-logo">Skill<span>Orbit</span></div>
          <div class="brand-sub">Admin Panel</div>
        </div>

        <nav class="sidebar-nav">
          <a routerLink="/admin" routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: true }" class="nav-item">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
            </svg>
            Dashboard
          </a>

          <a routerLink="/admin/users" routerLinkActive="active" class="nav-item">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
            </svg>
            Users
          </a>

          <a routerLink="/admin/jobs" routerLinkActive="active" class="nav-item">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            Jobs
          </a>
        </nav>

        <div class="sidebar-foot">
          <div class="user-row">
            <div class="avatar-xs">{{ auth.user()?.name?.charAt(0)?.toUpperCase() }}</div>
            <div>
              <div class="u-name">{{ auth.user()?.name }}</div>
              <div class="u-role">Administrator</div>
            </div>
          </div>
          <button class="btn-logout" (click)="handleLogout()">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
            Logout
          </button>
        </div>
      </aside>

      <!-- MAIN -->
      <div class="main-wrap">
        <main><router-outlet /></main>
      </div>

    </div>
  `,
})
export class AdminLayoutComponent {
  constructor(public auth: AuthService, private router: Router) {}

  get pageTitle(): string {
    const url = this.router.url;
    if (url === '/admin' || url === '/admin/') return 'Dashboard';
    if (url.includes('/admin/users')) return 'User Management';
    if (url.includes('/admin/jobs'))  return 'Job Management';
    return 'Admin';
  }

  handleLogout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}