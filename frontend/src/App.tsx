import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from '@/pages/auth/LandingPage';
import { AliasSetupPage } from '@/pages/auth/AliasSetupPage';
import { InboxPage } from '@/pages/InboxPage';
import { ChatPage } from '@/pages/ChatPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { SettingsPage } from '@/pages/SettingsPage';
import { CallPage } from '@/pages/CallPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/auth" replace />} />
        <Route path="/auth" element={<LandingPage />} />
        <Route path="/auth/alias" element={<AliasSetupPage />} />
        <Route path="/inbox" element={<InboxPage />} />
        <Route path="/chat/:conversationId" element={<ChatPage />} />
        <Route path="/profile/:alias" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/call" element={<CallPage />} />
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
