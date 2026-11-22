import React from 'react';
import { PassThrough } from 'stream';
import { renderToPipeableStream } from 'react-dom/server';
import App from './App.tsx';
import {
  ROUTE_SEO_CONFIG,
  INDEXABLE_PATHS,
  SITE_URL,
  buildRouteSeoHeadData,
} from './lib/seo.ts';
import { SERVICE_LANDING_PAGES } from './data/landingPagesData.ts';
import { HOMEPAGE_FAQS } from './components/FAQ.tsx';
import { portfolioService } from './lib/portfolioService.ts';
import { introVideoService } from './services/introVideoService.ts';

export function renderRouteHtml(pathname: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const stream = new PassThrough();
    const chunks: Buffer[] = [];

    stream.on('data', (chunk: Buffer | string) => {
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    });
    stream.on('end', () => {
      resolve(Buffer.concat(chunks).toString('utf-8'));
    });
    stream.on('error', reject);

    let didError = false;
    const { pipe } = renderToPipeableStream(<App initialPath={pathname} />, {
      onAllReady() {
        if (!didError) {
          pipe(stream);
        }
      },
      onShellError(err) {
        didError = true;
        reject(err);
      },
      onError(err) {
        // Ignore non-fatal hydration/effect warnings during SSR pass
        console.warn(`[SSR warning for ${pathname}]:`, err);
      },
    });
  });
}

export {
  ROUTE_SEO_CONFIG,
  INDEXABLE_PATHS,
  SITE_URL,
  buildRouteSeoHeadData,
  SERVICE_LANDING_PAGES,
  HOMEPAGE_FAQS,
  portfolioService,
  introVideoService,
};
