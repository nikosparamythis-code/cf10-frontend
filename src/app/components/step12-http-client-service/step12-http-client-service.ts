import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { JokeService } from '../../shared/services/joke-service';
import { Observable, tap } from 'rxjs';
import { DadJoke } from '../../shared/interfaces/joke.interface';

@Component({
  imports: [CommonModule, MatButtonModule, MatCardModule],
  selector: 'app-step12-http-client-service',
  styleUrl: './step12-http-client-service.css',
  templateUrl: './step12-http-client-service.html',
})
export class Step12HttpClientService {
  jokeService = inject(JokeService);
  dadJoke?: string;
  chuckNorrisJoke?: string;

  dadJoke$!: Observable<DadJoke>;
  dadJokeSignal = this.jokeService.dadJoke;
  chuckJokeSignal = this.jokeService.chuckJoke;

  refreshDadJoke() {
    // this.jokeService.getDadJoke().subscribe({
    //   next: (data) => {
    //      console.log("DAD1>>",this.dadJoke, data.joke);
    //     // Without anything
    //     // this.dadJoke = data.joke;

    //     console.log("DAD1>>",this.dadJoke, data.joke);
    //   },
    //   error: (error) => {
    //     console.log(error)
    //   }
    // })

    // With Observable
    this.dadJoke$ = this.jokeService.getDadJoke();
    this.dadJoke$ = this.dadJoke$.pipe(
      tap((data) => {
        console.log(data);
      }),
    );

    // with signal
    this.jokeService.getDadJoke().subscribe({
      next: (data) => {
        this.dadJokeSignal.set(data.joke);
      },
    });
  }

  refreshChuckNorrisJoke() {
    this.jokeService.getChuckNorrisJoke().subscribe({
      next: (data) => {
        this.chuckJokeSignal.set(data.value);
        console.log(data);
      },
    });
  }
}
