const SUPABASE_URL = 'https://jjzscluiudnpzrpfmfje.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpqenNjbHVpdWRucHpycGZtZmplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5OTU5MDYsImV4cCI6MjA5NTU3MTkwNn0.Gibxci4jo9k5a9khF-kF4SxEPCq57umNr4FUvZBLzh0';

async function supabaseRequest(endpoint, options = {}) {
  const url = `${SUPABASE_URL}/rest/v1/${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation',
      'Accept': 'application/json',
      ...options.headers
    },
    ...options
  });
  if (!response.ok) {
    const error = await response.text();
    console.error('Supabase error:', response.status, error);
    throw new Error(error);
  }
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

const DEMO_PAGE = { slug: 'demo', guest_name: 'Sara', sender_name: 'Joe', personal_note: 'Thought you should have a say in this one.', is_preview: true, status: 'pending', viewed_at: 'demo',
  venues: [['Candlelit dinner','Dinner'],['Rooftop drinks','Rooftop'],['Coffee and a walk','Coffee']].map(v => ({ name: v[0], tag: v[1], address: 'New York, NY', rating: 4.7, reviews: '500+' })),
  time_slots: [{ day: 'Friday', date: 'January 8', time: '7:00 PM' }, { day: 'Saturday', date: 'January 9', time: '8:00 PM' }, { day: 'Sunday', date: 'January 10', time: '3:00 PM' }] };

async function getDatePage(slug) {
  if (slug === 'demo') {
    const done = sessionStorage.getItem('demoDone');
    return done ? { ...DEMO_PAGE, status: 'confirmed', selected_venue: JSON.parse(localStorage.getItem('venue')), selected_slot: JSON.parse(localStorage.getItem('slot')) } : DEMO_PAGE;
  }
  const data = await supabaseRequest(`date_pages?slug=eq.${encodeURIComponent(slug)}&select=*&deleted_at=is.null`);
  return data && data.length > 0 ? data[0] : null;
}

async function createDatePage(pageData) {
  if (window.currentVibe) pageData = { ...pageData, venues: pageData.venues.map(v => ({ ...v, vibe: window.currentVibe })) };
  const data = await supabaseRequest('date_pages', {
    method: 'POST',
    body: JSON.stringify(pageData)
  });
  return data && data.length > 0 ? data[0] : null;
}

async function updateDatePage(slug, updates) {
  const data = await supabaseRequest(`date_pages?slug=eq.${slug}`, {
    method: 'PATCH',
    body: JSON.stringify(updates)
  });
  return data;
}
