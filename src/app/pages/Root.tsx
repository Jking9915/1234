import { Outlet, useLocation } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EmergencyFloatingButton } from '../components/EmergencyFloatingButton';
import { TopNav } from '../components/TopNav';

export function Root() {
  const location = useLocation();
  
  // 四个核心页面显示顶部导航和浮动按钮，隐藏Header和Footer
  const mainPages = ['/', '/services', '/community', '/profile'];
  const isMainPage = mainPages.includes(location.pathname);
  
  return (
    <div className="min-h-screen flex flex-col">
      {isMainPage ? <TopNav /> : <Header />}
      <main className="flex-1">
        <Outlet />
      </main>
      {!isMainPage && <Footer />}
      <EmergencyFloatingButton />
    </div>
  );
}