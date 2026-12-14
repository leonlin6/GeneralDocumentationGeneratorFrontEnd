const backendUrl = process.env.NEXT_PUBLIC_BACKEND_API_BASE_URL;

if (!backendUrl) {
  console.error("Set NEXT_PUBLIC_BACKEND_API_BASE_URL to the HTTPS URL of the backend Worker.");
  process.exit(1);
}

try {
  const url = new URL(backendUrl);
  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("Expected an HTTPS origin without a path, query or fragment.");
  }
} catch (error) {
  console.error(`Invalid NEXT_PUBLIC_BACKEND_API_BASE_URL: ${error.message}`);
  process.exit(1);
}
