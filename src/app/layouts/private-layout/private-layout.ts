import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { Header } from '../../componentes/header/header';
import { ListSidebar } from '../../componentes/list-sidebar/list-sidebar';

@Component({
  selector: 'app-private-layout',
  standalone: true,
  imports: [RouterOutlet, MatSidenavModule, Header, ListSidebar],
  templateUrl: './private-layout.html',
})
export class PrivateLayout {
  collapsed = signal(false);
  width = computed(() => (this.collapsed() ? 60 : 250));
}
