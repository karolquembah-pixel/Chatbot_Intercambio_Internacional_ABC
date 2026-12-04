import { useCallback, useEffect, useRef, useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { WelcomeScreen } from './components/Welcome/WelcomeScreen';
import { RouteSelectionScreen } from './components/RouteSelection/RouteSelectionScreen';
import { RouteConfirmationScreen } from './components/RouteSelection/RouteConfirmationScreen';
import { ChatScreen } from './components/Chat/ChatScreen';
import { SessionExpiredView } from './session/SessionExpiredView';
import {
  clearTemporarySession,
  createEmptySession,
  getRouteSignature,
  INACTIVITY_LIMIT_MS,
  loadTemporarySession,
  saveTemporarySession,
} from './session/sessionStore';

export function App() {
  const [initialLoad] = useState(() => loadTemporarySession());
  const [session, setSession] = useState(initialLoad.session);
  const [sessionExpired, setSessionExpired] = useState(initialLoad.expired);
  const inactivityTimerRef = useRef(null);
  const sessionRef = useRef(session);

  useEffect(() => {
    sessionRef.current = session;
    if (!sessionExpired) {
      saveTemporarySession(session);
    }
  }, [session, sessionExpired]);

  const resetInactivityTimer = useCallback(() => {
    if (inactivityTimerRef.current) {
      window.clearTimeout(inactivityTimerRef.current);
    }

    if (sessionRef.current.screen === 'welcome' || sessionExpired) {
      return;
    }

    inactivityTimerRef.current = window.setTimeout(() => {
      clearTemporarySession();
      setSession(createEmptySession());
      setSessionExpired(true);
    }, INACTIVITY_LIMIT_MS);
  }, [sessionExpired]);

  useEffect(() => {
    if (session.screen === 'welcome' || sessionExpired) {
      if (inactivityTimerRef.current) {
        window.clearTimeout(inactivityTimerRef.current);
      }
      return;
    }

    let lastSavedAt = Date.now();
    const handleActivity = () => {
      const now = Date.now();
      resetInactivityTimer();
      if (now - lastSavedAt > 5000) {
        lastSavedAt = now;
        saveTemporarySession({
          ...sessionRef.current,
          lastActivityAt: now,
        });
      }
    };

    resetInactivityTimer();

    const events = ['pointerdown', 'keydown', 'scroll'];
    events.forEach((eventName) => {
      window.addEventListener(eventName, handleActivity, { passive: true });
    });

    return () => {
      if (inactivityTimerRef.current) {
        window.clearTimeout(inactivityTimerRef.current);
      }
      events.forEach((eventName) => {
        window.removeEventListener(eventName, handleActivity);
      });
    };
  }, [session.screen, sessionExpired, resetInactivityTimer]);

  const handleStart = () => {
    setSessionExpired(false);
    setSession((prev) => ({
      ...prev,
      screen: 'routeSelection',
      lastActivityAt: Date.now(),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setSession((prev) => ({
      ...prev,
      screen: 'welcome',
      lastActivityAt: Date.now(),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeRouteData = (nextRouteData) => {
    setSession((prev) => ({
      ...prev,
      routeData: nextRouteData,
      routeConfirmed: false,
      lastActivityAt: Date.now(),
    }));
  };

  const handleContinueToConfirmation = () => {
    setSession((prev) => ({
      ...prev,
      screen: 'routeConfirmation',
      lastActivityAt: Date.now(),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToEdit = () => {
    setSession((prev) => ({
      ...prev,
      screen: 'routeSelection',
      lastActivityAt: Date.now(),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmRoute = () => {
    setSession((prev) => {
      const nextSignature = getRouteSignature(prev.routeData);
      const sameRoute = prev.chatRouteSignature === nextSignature;
      return {
        ...prev,
        routeConfirmed: true,
        screen: 'chat',
        chatRouteSignature: nextSignature,
        chatMessages: sameRoute ? prev.chatMessages : [],
        lastActivityAt: Date.now(),
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateChatMessages = useCallback((updater) => {
    setSession((prev) => {
      const nextMessages =
        typeof updater === 'function' ? updater(prev.chatMessages) : updater;
      return {
        ...prev,
        chatMessages: nextMessages,
        lastActivityAt: Date.now(),
      };
    });
  }, []);

  const handleRestartAfterExpiry = () => {
    clearTemporarySession();
    setSession(createEmptySession());
    setSessionExpired(false);
  };

  return (
    <LanguageProvider>
      {sessionExpired ? (
        <SessionExpiredView onRestart={handleRestartAfterExpiry} />
      ) : session.screen === 'routeSelection' ? (
        <RouteSelectionScreen
          routeData={session.routeData}
          onChangeRouteData={handleChangeRouteData}
          onBackToHome={handleBackToHome}
          onContinue={handleContinueToConfirmation}
        />
      ) : session.screen === 'routeConfirmation' ? (
        <RouteConfirmationScreen
          originCountry={session.routeData.originCountry}
          destinationCountry={session.routeData.destinationCountry}
          onBackToHome={handleBackToHome}
          onBackToEdit={handleBackToEdit}
          onConfirm={handleConfirmRoute}
        />
      ) : session.screen === 'chat' ? (
        <ChatScreen
          routeData={session.routeData}
          messages={session.chatMessages}
          onUpdateMessages={handleUpdateChatMessages}
          onBackToHome={handleBackToHome}
          onEditRoute={handleBackToEdit}
        />
      ) : (
        <WelcomeScreen onStart={handleStart} />
      )}
    </LanguageProvider>
  );
}

export default App;
