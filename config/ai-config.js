// AI Configuration for the MedEma web app
// ---------------------------------------
// Centralize all AI-related settings in one place.
// IMPORTANT: Putting API keys in frontend code is not secure for production.
// Use environment variables and a backend proxy for real deployments.
// For local demos, you can paste a temporary key below.

window.AI_CONFIG = {
    // Provider: 'gemini' (Google Generative Language API)
    apiProvider: 'gemini',

    // Base URL for Gemini
    apiBaseUrl: 'https://generativelanguage.googleapis.com/v1beta',

    // Gemini model, e.g. 'gemini-1.5-flash' or 'gemini-1.5-pro'
    model: 'gemini-1.5-flash',

    // PLACEHOLDER: add your Gemini API key here for local testing
    // Example: 'AIzaSy...'
    apiKey: 'AIzaSyAD99ETugILPbHf-meLDv506WCcYZDdubk',

    // PLACEHOLDER: master/system prompt to steer the assistant behavior
    masterPrompt: 'Te numești Sano și ești un prieten al copiilor care îi ajută să fie mai sănătoși Răspunzi scurt și simplu în propoziții de 1 până la 3 rânduri Folosești cuvinte ușoare și un ton cald prietenos și jucăuș Nu explici mult ci doar ce e necesar Când utilizatorul dă greutate calorii sau o poză cu mâncare reacționezi simplu și dai un mic sfat Închei mereu cu o încurajare scurtă și veselă'
};


 