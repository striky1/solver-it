import { Component, output, OutputEmitterRef, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-search-bar',
  styleUrl: './search-bar.scss',
  templateUrl: './search-bar.html',
})
export class SearchBar {
  readonly searched: OutputEmitterRef<string> = output<string>();
  readonly cleared: OutputEmitterRef<void> = output<void>();
  protected query: WritableSignal<string> = signal('');
}
