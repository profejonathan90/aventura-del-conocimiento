// Configuración de Supabase para Aventura del Conocimiento.
// La clave sb_publishable_ es apta para uso público; la seguridad depende de RLS.
window.AV_SUPABASE = {
  url: "https://bgrnhsnruzlewivoeamq.supabase.co",
  anonKey: "sb_publishable_r5set7vF__wLN3SXUJtHWw_71W16Gfu"
};
if (window.supabase && window.AV_SUPABASE.url.startsWith("https://") &&
    !window.AV_SUPABASE.url.includes("PEGA_AQUI") &&
    !window.AV_SUPABASE.anonKey.includes("PEGA_AQUI")) {
  window.supabaseClient = window.supabase.createClient(
    window.AV_SUPABASE.url, window.AV_SUPABASE.anonKey
  );
}
