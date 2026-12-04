// Vercel Speed Insights initialization
// This script loads and initializes Vercel Speed Insights for tracking web vitals

(function() {
  'use strict';
  
  // Initialize the queue for Speed Insights
  if (window.si) return;
  
  window.si = function() {
    window.siq = window.siq || [];
    window.siq.push(arguments);
  };
  
  // Create and inject the Speed Insights script
  var script = document.createElement('script');
  script.src = '/_vercel/speed-insights/script.js';
  script.defer = true;
  
  // Add SDK metadata
  script.dataset.sdkn = '@vercel/speed-insights';
  script.dataset.sdkv = '2.0.0';
  
  // Error handling
  script.onerror = function() {
    console.log('[Vercel Speed Insights] Failed to load script. Please check if any content blockers are enabled and try again.');
  };
  
  // Inject the script into the document head
  document.head.appendChild(script);
})();
