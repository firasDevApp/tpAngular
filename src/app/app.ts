import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Test } from './components/test/test';
import { Home } from "./components/home/home";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Test, Home],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tpAngular');
}
