import {ThemeProvider} from '@/components/theme-provider';
import {BrowserRouter, Route, Routes} from 'react-router';
import HomePage from './pages/HomePage/HomePage';
import MainLayout from './layouts/MainLayout/MainLayout';
import AboutMePage from './pages/AboutMePage/AboutMePage';
import ProjectsPage from './pages/ProjectsPage/ProjectsPage';
import ContactMePage from './pages/ContactMePage/ContactMePage';
import {useAppSelector} from './app/hooks';
import {useEffect} from 'react';
import i18n from './i18n';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import DetailProjectPage from './pages/DetailProjectPage/DetailProjectPage';
const App = () => {
  const lang = useAppSelector((state) => state.language.lang);

  useEffect(() => {
    i18n.changeLanguage(lang);
  }, [lang]);
  return (
    <ThemeProvider defaultTheme='dark' storageKey='vite-ui-theme'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<MainLayout />}>
            <Route path='/' element={<HomePage />} />
            <Route path='/about-me' element={<AboutMePage />} />
            <Route path='/projects' element={<ProjectsPage />} />
            <Route path='/projects/:id' element={<DetailProjectPage />} />
            <Route path='/contact-me' element={<ContactMePage />} />
            <Route path='*' element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
