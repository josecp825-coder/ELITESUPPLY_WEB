/**
 * ═══════════════════════════════════════════════
 * ELITESUPPLY — Módulo Firebase
 * Proyecto: elitesupply-7e442
 * Servicios: Firestore, Analytics
 * ═══════════════════════════════════════════════
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";
import { getAnalytics }
  from "https://www.gstatic.com/firebasejs/11.5.0/firebase-analytics.js";

// ── Configuración del Proyecto EliteSupply ──
const firebaseConfig = {
  apiKey:            "AIzaSyBXmaRaQnZkc4YiO5TMFhSsYN5D7cAh_Bw",
  authDomain:        "elitesupply-7e442.firebaseapp.com",
  projectId:         "elitesupply-7e442",
  storageBucket:     "elitesupply-7e442.firebasestorage.app",
  messagingSenderId: "557251962945",
  appId:             "1:557251962945:web:12a14c7a0292aad87ffec0",
  measurementId:     "G-KNKF4MHNGL"
};

// ── Inicializar Firebase ──
const app       = initializeApp(firebaseConfig);
const db        = getFirestore(app);
const analytics = getAnalytics(app);

console.log('🔥 Firebase EliteSupply conectado correctamente');

// ══════════════════════════════════════════
// COTIZACIONES — Guardar en Firestore
// Cuando el cliente usa el carrito y solicita cotización,
// guardamos un registro en la colección "cotizaciones"
// ══════════════════════════════════════════
window.guardarCotizacion = async function (items, total) {
  try {
    const docRef = await addDoc(collection(db, 'cotizaciones'), {
      items,
      total,
      fecha:  serverTimestamp(),
      estado: 'pendiente',
      origen: 'web'
    });
    console.log('📋 Cotización guardada con ID:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('❌ Error guardando cotización:', error);
    return null;
  }
};

// ══════════════════════════════════════════
// CLIENTES RNC — Verificar / Registrar en Firestore
// Cuando un cliente ingresa su RNC en el portal B2B,
// lo buscamos en la colección "clientes_rnc"
// ══════════════════════════════════════════
window.verificarRNCFirebase = async function (rnc) {
  try {
    const { query, where } = await import(
      "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js"
    );
    const q = query(
      collection(db, 'clientes_rnc'),
      where('rnc', '==', rnc)
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      const cliente = snap.docs[0].data();
      console.log('✅ Cliente RNC encontrado:', cliente.nombre);
      return { encontrado: true, cliente };
    } else {
      console.log('ℹ️ RNC no registrado aún:', rnc);
      return { encontrado: false };
    }
  } catch (error) {
    console.error('❌ Error verificando RNC:', error);
    return { encontrado: false };
  }
};

// ══════════════════════════════════════════
// PRODUCTOS — Cargar desde Firestore (futuro)
// Cuando tengas productos cargados en Firestore
// los puedes traer con esta función
// ══════════════════════════════════════════
window.cargarProductosFirebase = async function () {
  try {
    const snap = await getDocs(collection(db, 'productos'));
    const productos = [];
    snap.forEach(doc => productos.push({ id: doc.id, ...doc.data() }));
    console.log(`📦 ${productos.length} productos cargados desde Firestore`);
    return productos;
  } catch (error) {
    console.error('❌ Error cargando productos:', error);
    return [];
  }
};

export { app, db, analytics };
