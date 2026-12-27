# soli-sfu website: a landing page and the documentation.

get("/", "home#index", name: "root")
get("/demo", "home#demo", name: "demo")

get("/install", "docs#install", name: "install")
get("/architecture", "docs#architecture", name: "architecture")
get("/api", "docs#api", name: "api")
get("/tokens", "docs#tokens", name: "tokens")
get("/client", "docs#client", name: "client")
get("/bonfire", "docs#bonfire", name: "bonfire")
get("/ops", "docs#ops", name: "ops")
get("/security", "docs#security", name: "security")

# Health check for soli-proxy
get("/health", "home#health")
