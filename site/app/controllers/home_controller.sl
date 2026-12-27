# Landing page and health check.

class HomeController < Controller
  static {
    this.layout = "application"
  }

  # GET /
  def index
    @title = "soli-sfu, a switchboard for group calls"
    @page = "home"
    @description = "A small WebRTC SFU in Rust. It receives each person's audio and video once and forwards it only to the people in their conversation."
  end

  # GET /demo
  def demo
    @title = "Walk up and talk: a demo of soli-sfu"
    @page = "demo"
    @description = "Walk around a small 3D office and watch who soli-sfu forwards each voice to."
  end

  # GET /health
  def health
    render_json({"status": "ok"})
  end
end
