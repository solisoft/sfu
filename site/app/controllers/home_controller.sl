# Landing page and health check.

class HomeController < Controller
    static {
        this.layout = "application"
    }

    # GET /
    def index
        @title = "soli-sfu, group calls that stay in the group"
        @page  = "home"
        @description = "A small WebRTC SFU in Rust: one binary, one UDP port, and audio and video that only reach the people in your conversation."
    end

    # GET /health
    def health
        render_json({ "status": "ok" })
    end
end
