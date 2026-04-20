//check if service worker is supported by our browser
if (navigator.serviceWorker) {
  //Register the service worker
  navigator.serviceWorker
    .register("./service-worker.js")
    .then((registration) => {
      console.log("Service Worker registered with scope:", registration.scope);
    })
    .catch((error) => {
      console.error("Service Worker registration failed:", error);
    });
}




//register returns a promise which resolves to a registration object.
// This object has a scope property which indicates the scope of the service worker.
// The scope is the set of URLs that the service worker will control.
// By default scope is set to the directory where the service worker file is located and all its subdirectories. 
// Scope can also be set at folder level. 