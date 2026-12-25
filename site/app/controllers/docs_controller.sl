# Documentation pages. Content lives in the views; each action names the
# page so the table of contents can mark it and the pager can link around it.

class DocsController < Controller
    static {
        this.layout = "docs"
    }

    # GET /install
    def install
        @title = "Install"
        @page  = "install"
        @description = "Install soli-sfu with the installer script, a release tarball, Docker or from source, and run it for the first time."
    end

    # GET /architecture
    def architecture
        @title = "How it works"
        @page  = "architecture"
        @description = "How soli-sfu works: one thread, one UDP port, ICE-lite, receive slots instead of renegotiation, and forwarding scoped to each conversation."
    end

    # GET /api
    def api
        @title = "Control API"
        @page  = "api"
        @description = "The soli-sfu control API: create sessions, change who a listener hears, read slot bindings and stats."
    end

    # GET /tokens
    def tokens
        @title = "Tokens"
        @page  = "tokens"
        @description = "soli-sfu session tokens: the signed format, minting them from a Soli app or the command line, and dev tokens."
    end

    # GET /client
    def client
        @title = "Browser client"
        @page  = "client"
        @description = "Build the browser side of a soli-sfu call: one peer connection, fixed receive slots, and no renegotiation."
    end

    # GET /bonfire
    def bonfire
        @title = "Bonfire"
        @page  = "bonfire"
        @description = "How soli-sfu plugs into bonfire's 3D office as an optional media path for conversations past the mesh limit."
    end

    # GET /ops
    def ops
        @title = "Running in production"
        @page  = "ops"
        @description = "Run soli-sfu in production: configuration, systemd, soli-proxy in front of the API, capacity and debugging."
    end

    # GET /security
    def security
        @title = "Security model"
        @page  = "security"
        @description = "What soli-sfu enforces, what it leaves to your app, and the limits that protect the media thread."
    end
end
