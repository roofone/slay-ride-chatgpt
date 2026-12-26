if (window.parent !== window) {
  const parent = window.parent;
  const onInitialize = (event) => {
    const message = event.data;
    if (event.source !== parent || message?.jsonrpc !== '2.0' || message.id !== 1) return;

    window.removeEventListener('message', onInitialize);
    if (message.error) return;
    parent.postMessage({
      jsonrpc: '2.0',
      method: 'ui/notifications/initialized',
      params: {},
    }, event.origin === 'null' ? '*' : event.origin);
  };

  window.addEventListener('message', onInitialize);
  parent.postMessage({
    jsonrpc: '2.0',
    id: 1,
    method: 'ui/initialize',
    params: {
      appInfo: { name: 'Slay Ride', version: '0.1.0' },
      appCapabilities: { availableDisplayModes: ['fullscreen'] },
      protocolVersion: '2026-01-26',
    },
  }, '*');
}
