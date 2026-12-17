import { useEffect, useState } from "react";

const isIOS = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) && !("msStream" in window);

// Shows a native install prompt where supported, with Safari instructions on iOS.
export default function InstallButton() {
  const [prompt, setPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);
  const [ios] = useState(isIOS);

  useEffect(() => {
    const onPrompt = (event) => {
      event.preventDefault();
      setPrompt(event);
    };
    const onInstalled = () => {
      setInstalled(true);
      setPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed || (!prompt && !ios)) return null;

  const install = async () => {
    if (ios) {
      window.alert("In Safari, tap the Share button, then 'Add to Home Screen'.");
      return;
    }
    if (!prompt) return;
    prompt.prompt();
    await prompt.userChoice;
    setPrompt(null);
  };

  return (
    <button className="btn sm" type="button" onClick={install}>
      Install app
    </button>
  );
}
