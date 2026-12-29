(function () {
  const SUPABASE_URL = 'https://sgwexahvcxvwalsbtapt.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNnd2V4YWh2Y3h2d2Fsc2J0YXB0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0OTcwOTksImV4cCI6MjExNDA3MzA5OX0.Sskbt7UUP_njicxxtSdhkHecEqp-6A9cxpMBgC0G7fg';

  if (!window.supabase || !window.supabase.createClient) {
    console.error('Chưa tải @supabase/supabase-js');
    return;
  }

  window.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
})();
