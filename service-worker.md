                                    Service Worker

1. Server Worker is a piece of JS code, which runs on a separate thread which is different from the main thread, used to create offline experience. 

2. It intercepts network requests and takes appropriate action based on whether the network is available. 

3. It updates assets residing on the server and it runs on https. It acts as proxy  so it can do man in the middle attack, so it runs on https. 

4. They also allow acces to push notifications and background sync APIs

5. Service worker dontot have have acces to DOM and web storage

6. Service Worker is event driven.
