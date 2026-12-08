importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCyuXQnCvbcE7O1ChHVyF60RzE_gYVghvM",
  authDomain: "painel-admin-fb19e.firebaseapp.com",
  databaseURL: "https://painel-admin-fb19e-default-rtdb.firebaseio.com",
  projectId: "painel-admin-fb19e",
  storageBucket: "painel-admin-fb19e.firebasestorage.app",
  messagingSenderId: "800531062654",
  appId: "1:800531062:web:932850bc9597644cf15d2f"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "Atualização do seu pedido!";
  const options = {
    body: payload.notification?.body || "Seu pedido teve uma atualização.",
    icon: "/sistema-pedidos/icon.png"
  };

  self.registration.showNotification(title, options);
});
