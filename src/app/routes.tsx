import { createBrowserRouter } from 'react-router';
import { Root } from './pages/Root';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Community } from './pages/Community';
import { Profile } from './pages/Profile';
import { Knowledge } from './pages/Knowledge';
import { Hospitals } from './pages/Hospitals';
import { Contact } from './pages/Contact';
import { About } from './pages/About';
import { SymptomCheckerPage } from './pages/SymptomCheckerPage';
import { EmergencyDetail } from './pages/EmergencyDetail';
import { Disclaimer } from './pages/Disclaimer';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'services', Component: Services },
      { path: 'community', Component: Community },
      { path: 'profile', Component: Profile },
      { path: 'knowledge', Component: Knowledge },
      { path: 'hospitals', Component: Hospitals },
      { path: 'contact', Component: Contact },
      { path: 'about', Component: About },
      { path: 'symptom-checker', Component: SymptomCheckerPage },
      { path: 'emergency/:type', Component: EmergencyDetail },
      { path: 'disclaimer', Component: Disclaimer },
      { path: 'privacy', Component: Disclaimer },
      { path: 'terms', Component: Disclaimer },
      { path: '*', Component: NotFound },
    ],
  },
]);