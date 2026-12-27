# Every page answers, says what it is, and links only to pages that exist.

PAGES = {
  "/": "A switchboard for group calls",
  "/demo": "Walk up and talk",
  "/install": "Install",
  "/architecture": "How it works",
  "/api": "Control API",
  "/tokens": "Tokens",
  "/client": "Browser client",
  "/bonfire": "Bonfire",
  "/ops": "Running in production",
  "/security": "Security model"
}

# Paths of the page's internal links, without anchors; assets have an extension.
def internal_links(html)
  paths = html.split("href=\"/").slice(1).map { |rest| "/" + rest.split("\"")[0].split("#")[0] }
  paths.filter { |path| !path.includes?(".") }
end

describe("Pages") do
  before_each() do
    as_guest()
  end

  test("answer with their heading") do
    for path in PAGES.keys
      response = get(path)
      assert_eq(res_status(response), 200)
      assert_contains(res_body(response), "<h1>#{PAGES[path]}</h1>")
    end
  end

  test("have a description and a canonical address") do
    for path in PAGES.keys
      html = res_body(get(path))
      assert_contains(html, "<meta name=\"description\" content=\"")
      assert_contains(html, "<link rel=\"canonical\" href=\"https://sfu.solisoft.net#{path}\">")
    end
  end

  test("link only to pages that exist") do
    for path in PAGES.keys
      links = internal_links(res_body(get(path)))
      assert(links.length > 0, "no links found on #{path}")
      assert_eq(links.filter(&{ |target|
        !PAGES.keys.includes?(target)
      }), [])
    end
  end

  test("load nothing from another host") do
    for path in PAGES.keys
      html = res_body(get(path))
      assert(!html.includes?("src=\"http"), "external script or image on #{path}")
      assert(!html.includes?("fonts.googleapis"), "external font on #{path}")
    end
  end
end

describe("Contents") do
  test("marks the page you are on") do
    html = res_body(get("/tokens"))
    assert_contains(html, "<a href=\"/tokens\" aria-current=\"page\">Tokens</a>")
  end
end

describe("Health check") do
  test("GET /health answers ok") do
    response = get("/health")
    assert_eq(res_status(response), 200)
    assert_contains(res_body(response), "ok")
  end
end

describe("Unknown address") do
  test("answers 404") do
    assert_eq(res_status(get("/nowhere")), 404)
  end
end
