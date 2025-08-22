import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Episode } from '@libs/models/episode.model';

@Component({
  selector: 'anime-episode-card',
  imports: [],
  templateUrl: './episode-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EpisodeCardComponent {

  episode = input.required<Episode>();
  episodeImage = input<string>('');

}
