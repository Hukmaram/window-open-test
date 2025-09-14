import React from "react";

// Simulate async API calls to build dynamic URL
const buildDynamicUrl = async (): Promise<string> => {
  const base = await new Promise<string>((resolve) =>
    setTimeout(() => resolve("https://example.com/page"), 1500),
  );
  const query = await new Promise<string>((resolve) =>
    setTimeout(() => resolve("?user=123&theme=dark"), 1000),
  );
  return base + query;
};

const App: React.FC = () => {
  const handleOpenNewTab = () => {
    // Open a blank tab immediately (synchronous click event)
    const newTab = window.open("about:blank", "_blank");
    if (!newTab) return;

    // Optional: show loading indicator in the new tab
    newTab.document.write(`
      <html>
        <head><title>Loading...</title></head>
        <body style="display:flex;justify-content:center;align-items:center;height:100vh;font-family:sans-serif;">
          <div>
            <h2>Loading your content...</h2>
          </div>
        </body>
      </html>
    `);

    // Call async APIs to generate final URL
    buildDynamicUrl()
      .then((finalUrl) => {
        // Redirect new tab to the dynamic URL
        newTab.location.href = finalUrl;
      })
      .catch((err) => {
        console.error("Failed to build URL:", err);
        newTab.document.body.innerHTML = `<h2>Failed to load content</h2>`;
      });
  };

  return (
    <div style={{ padding: "50px" }}>
      <h1>Open dynamic content in a new tab</h1>
      <button onClick={handleOpenNewTab}>Open Page</button>
    </div>
  );
};

export default App;
