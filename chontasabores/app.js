/**
 * MOTOR INTERACTIVO SHOWCASE — CHONTASABORES S.A.S.
 * Desarrollado por Tambonito Agencia (Alianza Smith + Daniel)
 */

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initJarsSubnav();
  initTextileSubnav();
  initLithoSubnav();
  initCatalogSubnav();
  initWholesaleCalculator();
  initTelemetry();
});

/* ==========================================================================
   1. CONTROLADOR DE TABS DE VITRINA
   ========================================================================== */
function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      
      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }

      // Telemetría de interacción
      logEvent('view_showcase_category', { category: targetId });
    });
  });
}

/* ==========================================================================
   1.0 CONTROLADOR DE SUB-NAVEGACIÓN FRASCOS EN VIDRIO & RENDERS 3D
   ========================================================================== */
function initJarsSubnav() {
  const jarsButtons = document.querySelectorAll('.jars-pill-btn');
  const jarsPanes = document.querySelectorAll('.jars-view-pane');

  jarsButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-jars-target');
      
      jarsButtons.forEach(b => b.classList.remove('active'));
      jarsPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }

      logEvent('view_jars_subview', { view: targetId });
    });
  });
}

/* ==========================================================================
   1.1 CONTROLADOR DE SUB-NAVEGACIÓN TEXTIL FERIAL
   ========================================================================== */
function initTextileSubnav() {
  const textileButtons = document.querySelectorAll('.textile-pill-btn');
  const textilePanes = document.querySelectorAll('.textile-view-pane');

  textileButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-textile-target');
      
      textileButtons.forEach(b => b.classList.remove('active'));
      textilePanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }

      logEvent('view_textile_subview', { view: targetId });
    });
  });
}

/* ==========================================================================
   1.2 CONTROLADOR DE SUB-NAVEGACIÓN LITOGRÁFICA & GRAN FORMATO
   ========================================================================== */
function initLithoSubnav() {
  const lithoButtons = document.querySelectorAll('.litho-pill-btn');
  const lithoPanes = document.querySelectorAll('.litho-view-pane');

  lithoButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-litho-target');
      
      lithoButtons.forEach(b => b.classList.remove('active'));
      lithoPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }

      logEvent('view_litho_subview', { view: targetId });
    });
  });
}

/* ==========================================================================
   1.3 CONTROLADOR DE SUB-NAVEGACIÓN CATÁLOGO B2B & REDISEÑO EDITORIAL
   ========================================================================== */
function initCatalogSubnav() {
  const catalogButtons = document.querySelectorAll('.catalog-pill-btn');
  const catalogPanes = document.querySelectorAll('.catalog-view-pane');

  catalogButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-catalog-target');
      
      catalogButtons.forEach(b => b.classList.remove('active'));
      catalogPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }

      logEvent('view_catalog_subview', { view: targetId });
    });
  });
}

/* ==========================================================================
   2. CALCULADORA DE RENTABILIDAD MAYORISTA (COMPONENTE "WOW")
   ========================================================================== */
const PRODUCTS_DATA = {
  mermelada_250: { name: 'Mermelada Chontaduro 250 ml (Esférico)', b2b: 11500, pvp: 17000 },
  mermelada_125: { name: 'Mermelada Souvenir 125 ml', b2b: 6500, pvp: 10000 },
  salmuera_750:  { name: 'Chontaduro en Salmuera 750 ml', b2b: 18000, pvp: 26000 },
  harina_500:    { name: 'Harina de Chontaduro 500 g Doypack', b2b: 17500, pvp: 25000 },
  chocolate_250: { name: 'Chocolate Amargo 70% 250 g Doypack', b2b: 12000, pvp: 18000 }
};

function initWholesaleCalculator() {
  const calcContainer = document.querySelector('.calc-card');
  if (!calcContainer) return;

  const qtyInputs = calcContainer.querySelectorAll('.qty-input');
  const plusBtns = calcContainer.querySelectorAll('.qty-plus');
  const minusBtns = calcContainer.querySelectorAll('.qty-minus');

  plusBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.parentElement.querySelector('.qty-input');
      const step = parseInt(input.getAttribute('data-step') || 6);
      input.value = parseInt(input.value) + step;
      updateCalculator();
    });
  });

  minusBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.parentElement.querySelector('.qty-input');
      const step = parseInt(input.getAttribute('data-step') || 6);
      const min = parseInt(input.getAttribute('min') || 0);
      const current = parseInt(input.value);
      if (current - step >= min) {
        input.value = current - step;
      } else {
        input.value = min;
      }
      updateCalculator();
    });
  });

  qtyInputs.forEach(input => {
    input.addEventListener('change', () => {
      if (isNaN(input.value) || input.value < 0) input.value = 0;
      updateCalculator();
    });
  });

  updateCalculator();
}

function updateCalculator() {
  let totalB2B = 0;
  let totalPVP = 0;
  let itemsCount = 0;
  const orderDetails = [];

  for (const [key, prod] of Object.entries(PRODUCTS_DATA)) {
    const input = document.getElementById(`qty_${key}`);
    const qty = input ? parseInt(input.value) || 0 : 0;
    
    if (qty > 0) {
      const cost = qty * prod.b2b;
      const revenue = qty * prod.pvp;
      totalB2B += cost;
      totalPVP += revenue;
      itemsCount += qty;
      orderDetails.push(`- ${qty} un. de ${prod.name}`);
    }
  }

  const netProfit = totalPVP - totalB2B;
  const marginPercent = totalPVP > 0 ? Math.round((netProfit / totalPVP) * 100) : 0;

  // Formato COP
  const fmt = (val) => '$ ' + val.toLocaleString('es-CO');

  const elSubtotal = document.getElementById('calc_total_b2b');
  const elRevenue = document.getElementById('calc_total_pvp');
  const elProfit = document.getElementById('calc_profit');
  const elMargin = document.getElementById('calc_margin_pct');
  const elOrderBtn = document.getElementById('calc_whatsapp_btn');

  if (elSubtotal) elSubtotal.textContent = fmt(totalB2B);
  if (elRevenue) elRevenue.textContent = fmt(totalPVP);
  if (elProfit) elProfit.textContent = fmt(netProfit);
  if (elMargin) elMargin.textContent = `${marginPercent}%`;

  // Construir mensaje dinámico de WhatsApp
  if (elOrderBtn) {
    if (itemsCount === 0) {
      elOrderBtn.textContent = 'Selecciona cantidades para cotizar';
      elOrderBtn.style.opacity = '0.6';
      elOrderBtn.style.pointerEvents = 'none';
    } else {
      elOrderBtn.style.opacity = '1';
      elOrderBtn.style.pointerEvents = 'auto';
      elOrderBtn.textContent = `Pedir esta Cotización (${fmt(totalB2B)})`;

      const msg = `Hola ChontaSabores, calculé este pedido mayorista desde el Showcase:%0A%0A` +
        orderDetails.join('%0A') +
        `%0A%0A*Total Inversión Mayorista:* ${fmt(totalB2B)}%0A*Venta Sugerida al Público:* ${fmt(totalPVP)}%0A*Ganancia Estimada de Tienda:* ${fmt(netProfit)} (${marginPercent}%)%0A%0A¿Me confirman disponibilidad y tiempos de despacho?`;
      
      elOrderBtn.href = `https://wa.me/573105441148?text=${msg}`;
    }
  }

  logEvent('calculate_wholesale_roi', { total_b2b: totalB2B, margin_pct: marginPercent, items: itemsCount });
}

/* ==========================================================================
   3. TELEMETRÍA TRANSPARENTE (SIMULADOR DE EVENTOS GTM / CAPI)
   ========================================================================== */
function initTelemetry() {
  window.dataLayer = window.dataLayer || [];
  logEvent('page_view', {
    page_title: 'Landing Showcase ChontaSabores S.A.S.',
    brand: 'ChontaSabores',
    agency: 'Tambonito'
  });
}

function logEvent(eventName, params = {}) {
  const payload = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...params
  };
  window.dataLayer.push(payload);
  console.log(`[Telemetría Tambonito / CAPI] Evento emitido:`, payload);
}
