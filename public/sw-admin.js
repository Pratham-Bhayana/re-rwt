self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : { title: "Rise With Tech", url: "/admin" };
  event.waitUntil(self.registration.showNotification(data.title || "Rise With Tech", { body: data.body || "", data }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = event.notification.data?.url || "/admin";
  event.waitUntil(self.clients.openWindow(url));
});
