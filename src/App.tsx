import React, { useEffect } from "react";
import { refreshFcmToken, getFirebaseInstallationId } from "./firebase";

function App() {
  useEffect(() => {
    const handleFcm = async () => {
      await refreshFcmToken();
    };

    handleFcm();
    getFirebaseInstallationId();
  }, []);

  return <div>🔥 FCM test app — new token each reload</div>;
}

export default App;
