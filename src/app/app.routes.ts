import { Routes } from '@angular/router';
import { WebsiteLayout } from './website/website-layout/website-layout';

export const routes: Routes = [
    {
        path: '',
        component: WebsiteLayout,
        children: [
            {
                path: '',
                loadChildren: () =>
                    import('./website/website-module').then(m => m.WebsiteModule)
            }
        ]

    }
];
