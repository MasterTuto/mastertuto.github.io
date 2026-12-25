import { inject, Pipe, PipeTransform } from '@angular/core';

import { localizedPath } from 'src/app/seo/page-seo';
import { TranslationInitializer } from 'src/app/service/translation.initializer';

/** Turns an app path (`games/sudoku`) into router commands under the current language (`['/', 'en', 'games', 'sudoku']`). */
@Pipe({ name: 'langLink' })
export class LangLinkPipe implements PipeTransform {
  private translationInitializer = inject(TranslationInitializer);

  transform(path: string = ''): string[] {
    const lang = this.translationInitializer.currentLang ?? 'pt';
    return ['/', ...localizedPath(lang, path).split('/').filter(Boolean)];
  }
}
