import { Component, input, signal, output } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface menuItem {
  path: string;
  icon: string;
  label: string;
  children?: { label: string; path: string }[];
}

@Component({
  selector: 'app-list-sidebar',
  imports: [MatListModule, MatIconModule, RouterLink, RouterLinkActive],
  templateUrl: './list-sidebar.html',
  styleUrl: './list-sidebar.css',
})
export class ListSidebar {

  items = signal<menuItem[]>([
    { path: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
    { path: '/producto', icon: 'inventory_2', label: 'Productos' },
    { path: '/apps', icon: 'apps', label: 'App' },
    {
      path: '/paginaweb', icon: 'language', label: 'Páginas Web',
      children: [
        { label: 'Administrador', path: '/paginaweb/administrador' },
        { label: 'Recursos humanos', path: '/recursos-humanos' },
        { label: 'Estudios contables', path: '/estudios-contables' },
        { label: 'Logistica', path: '/logistica' },
      ],
    },
    { path: '/servidores', icon: 'cloud', label: 'Servidores' },
    { path: '/tienda', icon: 'store', label: 'Tienda' },
    { path: '/ayuda', icon: 'help_outline', label: 'Centro de ayuda' },
  ]);

  collapsed = input.required<boolean>();
  toggle = output();

  openItem = signal<string | null>(null);

  toggleItem(label: string) {
    this.openItem.set(this.openItem() === label ? null : label);
  }

}
